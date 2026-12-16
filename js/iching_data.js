/**
 * ============================================================================
 * TỬ VI ĐỜI SỐNG - KHO DỮ LIỆU DỊCH HỌC KINH ĐIỂN CHU DỊCH 64 QUẺ & 384 HÀO
 * Chuẩn Thứ Tự Chu Văn Vương (King Wen Sequence 1..64)
 * 
 * Toàn bộ kinh văn Chu Dịch: Thoán từ, Thoán truyện, Đại tượng truyện, 384 Hào từ,
 * Tiểu tượng truyện, Luận giải thời vị và 4 Trụ Cột Đời Sống Thực Tế.
 * Tích hợp Hào Dụng Cửu (Quẻ 1 Thuần Càn) & Hào Dụng Lục (Quẻ 2 Thuần Khôn).
 *
 * An toàn tuyệt đối:
 * - deepFreeze đệ quy bảo vệ dữ liệu chống giả mạo / can thiệp (Immutability).
 * - Bảng băm Object.create(null) và Prototype Pollution Guards.
 * - Universal Module Definition (UMD) & Dual Support: Browser Window / Node.js CommonJS.
 * - Zero External Dependencies (Không phụ thuộc bất kỳ thư viện bên ngoài nào).
 * ============================================================================
 */

(function (global) {
  'use strict';

  // 1. Kho dữ liệu gốc 64 quẻ Chu Dịch
  const ICHING_DATA = {
  "1": {
    "id": 1,
    "code": "111111",
    "name": "Thuần Càn",
    "alias": "Càn Vi Thiên",
    "chinese": "乾",
    "pinyin": "Qián",
    "short_meaning": "Cương kiện, chính đại, tự cường bất tức, đại hanh thông",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 9.8,
    "score": 9.8,
    "cat_hung": "Đại Cát",
    "thoan_tu": {
      "han": "乾：元，亨，利，貞。",
      "am_han_viet": "Càn: Nguyên, hanh, lợi, trinh.",
      "dich_nghia": "Quẻ Càn tượng trưng cho trời, khởi đầu lớn lao vĩ đại, hanh thông thuận lợi, ích lợi chính đáng và giữ vững sự bền vững chính trực muôn đời.",
      "thoan_truyen": "Thoán viết: Đại tai càn nguyên, vạn vật tư thủy, nãi thống thiên. Vân hành vũ thi, phẩm vật lưu hình. Đại minh chung thủy, lục vị thời thành, thời thừa lục long dĩ ngự thiên. Càn đạo biến hóa, các chính tính mệnh, bảo hợp thái hòa, nãi lợi trinh. Thủ xuất thứ vật, vạn quốc hàm ninh."
    },
    "thuan_tu": "Quẻ Càn tượng trưng cho trời, khởi đầu lớn lao vĩ đại, hanh thông thuận lợi, ích lợi chính đáng và giữ vững sự bền vững chính trực muôn đời.",
    "thuan_truyen": "Thoán viết: Đại tai càn nguyên, vạn vật tư thủy, nãi thống thiên. Vân hành vũ thi, phẩm vật lưu hình. Đại minh chung thủy, lục vị thời thành, thời thừa lục long dĩ ngự thiên. Càn đạo biến hóa, các chính tính mệnh, bảo hợp thái hòa, nãi lợi trinh. Thủ xuất thứ vật, vạn quốc hàm ninh.",
    "dai_tuong": "Tượng viết: Thiên hành kiện, quân tử dĩ tự cường bất tức. (Trời vận hành mạnh mẽ không ngừng nghỉ, người quân tử noi theo đó mà tự lực tự cường, phấn đấu vươn lên không lúc nào ngơi nghỉ).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Thuần Càn đại diện cho sức mạnh thuần dương, khí thế ngút trời, mưu đại sự tất thành. Đây là thời cơ vàng để các bậc đại trí dẫn dắt tổ chức, sáng lập đại nghiệp và mở ra kỷ nguyên mới.",
      "su_nghiep": "Sự nghiệp thăng tiến thần tốc, cơ hội nắm giữ vai trò lãnh đạo cao nhất, được cấp trên tín nhiệm tuyệt đối và cấp dưới đồng lòng ủng hộ. Các dự án lớn triển khai thuận buồm xuôi gió.",
      "tai_chinh": "Dòng tiền lưu thông dồi dào, đầu tư quy mô lớn gặt hái siêu lợi nhuận, ký kết hợp đồng mang tính chiến lược dài hạn. Nên tập trung mở rộng quy mô sản xuất và gia tăng tài sản cốt lõi.",
      "tinh_cam": "Tình duyên môn đăng hộ đối, vợ chồng cùng chung chí hướng lớn lao, gia đạo hòa thuận thịnh vượng. Người độc thân dễ gặp người bạn đời ưu tú, tài năng và phẩm hạnh xuất chúng.",
      "thoi_van": "Sinh lực tràn trề, tinh thần minh mẫn, khí huyết lưu thông sung mãn. Cần chú ý giữ gìn tạng phế và đầu não, tránh làm việc quá sức khi đang ở đỉnh cao phong độ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Thuần Càn đại diện cho sức mạnh thuần dương, khí thế ngút trời, mưu đại sự tất thành. Đây là thời cơ vàng để các bậc đại trí dẫn dắt tổ chức, sáng lập đại nghiệp và mở ra kỷ nguyên mới.",
      "su_nghiep": "Sự nghiệp thăng tiến thần tốc, cơ hội nắm giữ vai trò lãnh đạo cao nhất, được cấp trên tín nhiệm tuyệt đối và cấp dưới đồng lòng ủng hộ. Các dự án lớn triển khai thuận buồm xuôi gió.",
      "tai_chinh": "Dòng tiền lưu thông dồi dào, đầu tư quy mô lớn gặt hái siêu lợi nhuận, ký kết hợp đồng mang tính chiến lược dài hạn. Nên tập trung mở rộng quy mô sản xuất và gia tăng tài sản cốt lõi.",
      "tinh_cam": "Tình duyên môn đăng hộ đối, vợ chồng cùng chung chí hướng lớn lao, gia đạo hòa thuận thịnh vượng. Người độc thân dễ gặp người bạn đời ưu tú, tài năng và phẩm hạnh xuất chúng.",
      "thoi_van": "Sinh lực tràn trề, tinh thần minh mẫn, khí huyết lưu thông sung mãn. Cần chú ý giữ gìn tạng phế và đầu não, tránh làm việc quá sức khi đang ở đỉnh cao phong độ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：潛龍，勿用。",
        "am_han_viet": "Sơ Cửu: Tiềm long, vật dụng.",
        "dich_nghia": "Rồng còn ẩn náu dưới vực sâu, chưa phải lúc hành động, chớ nên khinh suất sử dụng tài năng.",
        "tieu_tuong": "Tượng viết: Tiềm long vật dụng, dương tại hạ dã.",
        "luan_giai": "Hào sơ ở vị trí thấp nhất, dương khí còn ẩn kín. Người có tài đức trong giai đoạn này cần kiên nhẫn tu dưỡng nội lực, tích lũy tri thức, chưa nên nóng vội xuất đầu lộ diện.",
        "loi_khuyen": "Nên giữ tâm thế bình tĩnh ẩn nhẫn, tập trung trau dồi chuyên môn và hoàn thiện năng lực bản thân, chờ thời cơ thuận lợi mới ra tay.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：見龍在田，利見大人。",
        "am_han_viet": "Cửu Nhị: Hiện long tại điền, lợi kiến đại nhân.",
        "dich_nghia": "Rồng đã xuất hiện trên đồng ruộng, tài năng bắt đầu bộc lộ, có lợi khi yết kiến bậc đại nhân tài đức.",
        "tieu_tuong": "Tượng viết: Kiến long tại điền, đức thi phổ dã.",
        "luan_giai": "Đắc vị trung chính ở nội quái, đức độ lan tỏa như mùa xuân ấm áp. Lúc này bước đầu bước vào thực tế, gặp gỡ minh sư hoặc quý nhân nâng đỡ thì sự nghiệp phát triển thuận lợi.",
        "loi_khuyen": "Chủ động mở rộng quan hệ với những người có uy tín và năng lực vượt trội, khiêm tốn học hỏi để tạo bước đệm vững chắc cho tương lai.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：君子終日乾乾，夕惕若，厲無咎。",
        "am_han_viet": "Cửu Tam: Quân tử chung nhật càn càn, tịch dịch nhược, lệ vô cữu.",
        "dich_nghia": "Người quân tử suốt ngày siêng năng tự cường, đến tối vẫn giữ lòng thận trọng lo âu, dù nguy hiểm cũng không mắc lỗi lầm.",
        "tieu_tuong": "Tượng viết: Chung nhật càn càn, hành sự đạo dã.",
        "luan_giai": "Ở vị trí chót nội quái sắp tiến ra ngoại quái, địa vị chưa cao nhưng trách nhiệm nặng nề. Cần giữ vững tinh thần phấn đấu không ngừng nghỉ và luôn cảnh giác đề phòng sai sót.",
        "loi_khuyen": "Làm việc cần cù chăm chỉ suốt ngày đêm, không chủ quan trước thành công bước đầu, rà soát mọi kẽ hở để bảo đảm an toàn tuyệt đối.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：或躍在淵，無咎。",
        "am_han_viet": "Cửu Tứ: Hoặc dược tại uyên, vô cữu.",
        "dich_nghia": "Hoặc nhảy lên không trung, hoặc lặn dưới vực sâu, tùy thời tiến thoái thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoặc dược tại uyên, tiến vô cữu dã.",
        "luan_giai": "Đã bước lên hạ vị của ngoại quái, thời cơ đột phá đã cận kề. Người thức thời biết đo lường sức mình, tiến được thì tiến dũng mãnh, cần lui thì lui an toàn, linh hoạt biến hóa theo hoàn cảnh.",
        "loi_khuyen": "Cân nhắc kỹ lưỡng trước khi quyết định bứt phá, chọn điểm rơi thích hợp, tiến thoái có bài bản để nắm chắc phần thắng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：飛龍在天，利見大人。",
        "am_han_viet": "Cửu Ngũ: Phi long tại thiên, lợi kiến đại nhân.",
        "dich_nghia": "Rồng bay lượn trên trời xanh, đắc thời đắc vị ở ngôi cửu ngũ chí tôn, có lợi khi gặp gỡ bậc đại nhân cùng chí hướng.",
        "tieu_tuong": "Tượng viết: Phi long tại thiên, đại nhân tạo dã.",
        "luan_giai": "Vị trí tối thượng của quẻ Càn, tài năng và vận thế đạt đỉnh cao rực rỡ. Đây là thời kỳ lập công lập nghiệp lớn lao, mưu sự đại thành, muôn người kính phục.",
        "loi_khuyen": "Tận dụng triệt để thiên thời địa lợi để triển khai các đại kế hoạch, chiêu mộ nhân tài, lãnh đạo tập thể vươn tới đỉnh cao vinh quang.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：亢龍有悔。",
        "am_han_viet": "Thượng Cửu: Kháng long hữu hối.",
        "dich_nghia": "Rồng bay quá cao lên tận chót vót, kiêu ngạo quá mức tất phải chịu ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Kháng long hữu hối, cùng chi tai dã.",
        "luan_giai": "Dương khí thịnh cực ắt sinh suy biến, ở vị trí cao nhất không còn nơi tiến tới, nếu không biết thoái nhường mà tiếp tục hiếu thắng sẽ chuốc lấy tai họa.",
        "loi_khuyen": "Biết điểm dừng đúng lúc, thu bớt ánh sáng khiêm nhường nhường bước cho thế hệ kế tiếp, tránh xa lòng tham danh vọng và độc đoán.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：潛龍，勿用。",
        "am_han_viet": "Sơ Cửu: Tiềm long, vật dụng.",
        "dich_nghia": "Rồng còn ẩn náu dưới vực sâu, chưa phải lúc hành động, chớ nên khinh suất sử dụng tài năng.",
        "tieu_tuong": "Tượng viết: Tiềm long vật dụng, dương tại hạ dã.",
        "luan_giai": "Hào sơ ở vị trí thấp nhất, dương khí còn ẩn kín. Người có tài đức trong giai đoạn này cần kiên nhẫn tu dưỡng nội lực, tích lũy tri thức, chưa nên nóng vội xuất đầu lộ diện.",
        "loi_khuyen": "Nên giữ tâm thế bình tĩnh ẩn nhẫn, tập trung trau dồi chuyên môn và hoàn thiện năng lực bản thân, chờ thời cơ thuận lợi mới ra tay.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：見龍在田，利見大人。",
        "am_han_viet": "Cửu Nhị: Hiện long tại điền, lợi kiến đại nhân.",
        "dich_nghia": "Rồng đã xuất hiện trên đồng ruộng, tài năng bắt đầu bộc lộ, có lợi khi yết kiến bậc đại nhân tài đức.",
        "tieu_tuong": "Tượng viết: Kiến long tại điền, đức thi phổ dã.",
        "luan_giai": "Đắc vị trung chính ở nội quái, đức độ lan tỏa như mùa xuân ấm áp. Lúc này bước đầu bước vào thực tế, gặp gỡ minh sư hoặc quý nhân nâng đỡ thì sự nghiệp phát triển thuận lợi.",
        "loi_khuyen": "Chủ động mở rộng quan hệ với những người có uy tín và năng lực vượt trội, khiêm tốn học hỏi để tạo bước đệm vững chắc cho tương lai.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：君子終日乾乾，夕惕若，厲無咎。",
        "am_han_viet": "Cửu Tam: Quân tử chung nhật càn càn, tịch dịch nhược, lệ vô cữu.",
        "dich_nghia": "Người quân tử suốt ngày siêng năng tự cường, đến tối vẫn giữ lòng thận trọng lo âu, dù nguy hiểm cũng không mắc lỗi lầm.",
        "tieu_tuong": "Tượng viết: Chung nhật càn càn, hành sự đạo dã.",
        "luan_giai": "Ở vị trí chót nội quái sắp tiến ra ngoại quái, địa vị chưa cao nhưng trách nhiệm nặng nề. Cần giữ vững tinh thần phấn đấu không ngừng nghỉ và luôn cảnh giác đề phòng sai sót.",
        "loi_khuyen": "Làm việc cần cù chăm chỉ suốt ngày đêm, không chủ quan trước thành công bước đầu, rà soát mọi kẽ hở để bảo đảm an toàn tuyệt đối.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：或躍在淵，無咎。",
        "am_han_viet": "Cửu Tứ: Hoặc dược tại uyên, vô cữu.",
        "dich_nghia": "Hoặc nhảy lên không trung, hoặc lặn dưới vực sâu, tùy thời tiến thoái thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoặc dược tại uyên, tiến vô cữu dã.",
        "luan_giai": "Đã bước lên hạ vị của ngoại quái, thời cơ đột phá đã cận kề. Người thức thời biết đo lường sức mình, tiến được thì tiến dũng mãnh, cần lui thì lui an toàn, linh hoạt biến hóa theo hoàn cảnh.",
        "loi_khuyen": "Cân nhắc kỹ lưỡng trước khi quyết định bứt phá, chọn điểm rơi thích hợp, tiến thoái có bài bản để nắm chắc phần thắng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：飛龍在天，利見大人。",
        "am_han_viet": "Cửu Ngũ: Phi long tại thiên, lợi kiến đại nhân.",
        "dich_nghia": "Rồng bay lượn trên trời xanh, đắc thời đắc vị ở ngôi cửu ngũ chí tôn, có lợi khi gặp gỡ bậc đại nhân cùng chí hướng.",
        "tieu_tuong": "Tượng viết: Phi long tại thiên, đại nhân tạo dã.",
        "luan_giai": "Vị trí tối thượng của quẻ Càn, tài năng và vận thế đạt đỉnh cao rực rỡ. Đây là thời kỳ lập công lập nghiệp lớn lao, mưu sự đại thành, muôn người kính phục.",
        "loi_khuyen": "Tận dụng triệt để thiên thời địa lợi để triển khai các đại kế hoạch, chiêu mộ nhân tài, lãnh đạo tập thể vươn tới đỉnh cao vinh quang.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：亢龍有悔。",
        "am_han_viet": "Thượng Cửu: Kháng long hữu hối.",
        "dich_nghia": "Rồng bay quá cao lên tận chót vót, kiêu ngạo quá mức tất phải chịu ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Kháng long hữu hối, cùng chi tai dã.",
        "luan_giai": "Dương khí thịnh cực ắt sinh suy biến, ở vị trí cao nhất không còn nơi tiến tới, nếu không biết thoái nhường mà tiếp tục hiếu thắng sẽ chuốc lấy tai họa.",
        "loi_khuyen": "Biết điểm dừng đúng lúc, thu bớt ánh sáng khiêm nhường nhường bước cho thế hệ kế tiếp, tránh xa lòng tham danh vọng và độc đoán.",
        "cat_hung": "Hung"
      }
    ],
    "dung_cuu": {
      "han": "用九：見羣龍無首，吉。",
      "am_han_viet": "Dụng Cửu: Kiến quần long vô thủ, cát.",
      "dich_nghia": "Thấy bầy rồng cùng bay lượn mà không có con nào đứng đầu xưng chúa tể, ấy là điềm lành lớn.",
      "tieu_tuong": "Tượng viết: Dụng Cửu, thiên đức bất khả vi thủ dã.",
      "luan_giai": "Bậc tài trí đại nhân cùng hợp sức cộng tác, mềm mỏng khiêm nhường, không ai tranh giành quyền thống soái thì đạo trời trường cửu, đại nghiệp bền vững.",
      "loi_khuyen": "Dù có tài năng xuất chúng cũng nên hạ mình hòa đồng cùng tập thể, phát huy trí tuệ quần chúng, lấy đức dày phục người, không nên tự phụ độc tôn.",
      "cat_hung": "Đại Cát"
    }
  },
  "2": {
    "id": 2,
    "code": "000000",
    "name": "Thuần Khôn",
    "alias": "Khôn Vi Địa",
    "chinese": "坤",
    "pinyin": "Kūn",
    "short_meaning": "Nhu thuận, bao dung, hậu đức tải vật, nâng đỡ muôn loài",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 9.0,
    "score": 9.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "坤：元，亨，利牝馬之貞。君子有攸往，先迷後得主，利。西南得朋，東北喪朋。安貞，吉。",
      "am_han_viet": "Khôn: Nguyên, hanh, lợi tẫn mã chi trinh. Quân tử hữu du vãng, tiên mê hậu đắc chủ, lợi. Tây nam đắc bằng, đông bắc táng bằng. An trinh, cát.",
      "dich_nghia": "Quẻ Khôn tượng trưng cho đất mẹ, hanh thông lớn lao, có lợi cho sự bền vững của loài ngựa cái hiền lành. Người quân tử mưu việc, đi trước thì lạc lối đi sau thì tìm được chủ soái dẫn dắt. Về hướng tây nam thì được bạn bè tương trợ, về hướng đông bắc thì mất bạn bè. An lòng giữ đạo bền vững thì tốt lành.",
      "thoan_truyen": "Thoán viết: Chí tai khôn nguyên, vạn vật tư sinh, nãi thuận thừa thiên. Khôn hậu tải vật, đức hợp vô cương. Hàm hoằng quang đại, phẩm vật hàm hanh. Tẫn mã địa loại, hành địa vô cương, nhu thuận lợi trinh. Quân tử du hành, tiên mê thất đạo, hậu thuận đắc thường. Tây nam đắc bằng, nãi dữ loại hành. Đông bắc táng bằng, nãi chung hữu khánh. An trinh chi cát, ứng địa vô cương."
    },
    "thuan_tu": "Quẻ Khôn tượng trưng cho đất mẹ, hanh thông lớn lao, có lợi cho sự bền vững của loài ngựa cái hiền lành. Người quân tử mưu việc, đi trước thì lạc lối đi sau thì tìm được chủ soái dẫn dắt. Về hướng tây nam thì được bạn bè tương trợ, về hướng đông bắc thì mất bạn bè. An lòng giữ đạo bền vững thì tốt lành.",
    "thuan_truyen": "Thoán viết: Chí tai khôn nguyên, vạn vật tư sinh, nãi thuận thừa thiên. Khôn hậu tải vật, đức hợp vô cương. Hàm hoằng quang đại, phẩm vật hàm hanh. Tẫn mã địa loại, hành địa vô cương, nhu thuận lợi trinh. Quân tử du hành, tiên mê thất đạo, hậu thuận đắc thường. Tây nam đắc bằng, nãi dữ loại hành. Đông bắc táng bằng, nãi chung hữu khánh. An trinh chi cát, ứng địa vô cương.",
    "dai_tuong": "Tượng viết: Địa thế khôn, quân tử dĩ hậu đức tải vật. (Thế đất sâu dày nâng đỡ vạn vật, người quân tử noi theo đó mà bồi đắp đức độ bao dung, che chở và dung dưỡng muôn người).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Thuần Khôn đại diện cho sự nhu thuận, tích lũy âm thầm và sức chứa đựng vô biên. Không nên đóng vai trò tiên phong tranh đoạt, hãy làm hậu phương vững chắc nâng đỡ người khác để gặt hái thành công bền lâu.",
      "su_nghiep": "Phù hợp với các công việc mang tính hỗ trợ, quản lý nội bộ, nghiên cứu chiều sâu và thực thi kế hoạch. Giữ vai trò phó tá đắc lực cho người đứng đầu sẽ được trọng dụng và vinh hiển lâu dài.",
      "tai_chinh": "Chính sách tài chính an toàn, bảo tồn vốn liếng, tích lũy đất đai và tài sản bền vững. Tránh đầu cơ lướt sóng mạo hiểm; nguồn thu nhập từ lao động kiên trì sẽ tích tiểu thành đại vững chắc.",
      "tinh_cam": "Tình cảm đằm thắm, sự nhẫn nại hy sinh và bao dung là chìa khóa gìn giữ mái ấm hạnh phúc. Đôi lứa gắn bó bằng sự thấu hiểu sâu sắc, gia đạo bình yên không sóng gió.",
      "thoi_van": "Sức khỏe ổn định, nên chú ý chăm sóc tỳ vị và hệ tiêu hóa bằng chế độ ăn uống thanh đạm. Tĩnh tâm tu dưỡng, hòa mình vào thiên nhiên để hấp thu dưỡng khí an lành của đất mẹ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Thuần Khôn đại diện cho sự nhu thuận, tích lũy âm thầm và sức chứa đựng vô biên. Không nên đóng vai trò tiên phong tranh đoạt, hãy làm hậu phương vững chắc nâng đỡ người khác để gặt hái thành công bền lâu.",
      "su_nghiep": "Phù hợp với các công việc mang tính hỗ trợ, quản lý nội bộ, nghiên cứu chiều sâu và thực thi kế hoạch. Giữ vai trò phó tá đắc lực cho người đứng đầu sẽ được trọng dụng và vinh hiển lâu dài.",
      "tai_chinh": "Chính sách tài chính an toàn, bảo tồn vốn liếng, tích lũy đất đai và tài sản bền vững. Tránh đầu cơ lướt sóng mạo hiểm; nguồn thu nhập từ lao động kiên trì sẽ tích tiểu thành đại vững chắc.",
      "tinh_cam": "Tình cảm đằm thắm, sự nhẫn nại hy sinh và bao dung là chìa khóa gìn giữ mái ấm hạnh phúc. Đôi lứa gắn bó bằng sự thấu hiểu sâu sắc, gia đạo bình yên không sóng gió.",
      "thoi_van": "Sức khỏe ổn định, nên chú ý chăm sóc tỳ vị và hệ tiêu hóa bằng chế độ ăn uống thanh đạm. Tĩnh tâm tu dưỡng, hòa mình vào thiên nhiên để hấp thu dưỡng khí an lành của đất mẹ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：履霜，堅冰至。",
        "am_han_viet": "Sơ Lục: Lý sương, kiên băng chí.",
        "dich_nghia": "Dẫm lên sương mai thì biết mùa đông băng tuyết lạnh giá sắp tràn về.",
        "tieu_tuong": "Tượng viết: Lý sương kiên băng, âm thủy ngưng dã.",
        "luan_giai": "Khí âm mới chớm ở dưới đáy, việc nhỏ mới manh nha nhưng báo trước xu thế lớn. Người sáng suốt thấy mầm mống nhỏ đã sớm nhận ra biến cố tương lai để phòng bị.",
        "loi_khuyen": "Cảnh giác cao độ trước những dấu hiệu tiêu cực ban đầu, thấy sương rơi phải lo chuẩn bị áo ấm phòng ngừa băng giá ập tới.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：直，方，大，不習無不利。",
        "am_han_viet": "Lục Nhị: Trực, phương, đại, bất tập vô bất lợi.",
        "dich_nghia": "Ngay thẳng, vuông vức, rộng lớn bao dung, không cần học tập trau chuốt mà việc gì cũng không thể không lợi.",
        "tieu_tuong": "Tượng viết: Lục Nhị chi động, trực dĩ phương dã. Bất tập vô bất lợi, địa đạo quang dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, đại diện cho bản tính thuần phác tự nhiên của đất mẹ. Tâm địa ngay thẳng quang minh, chuẩn mực đoan chính thì phúc trạch tự nhiên sâu dày.",
        "loi_khuyen": "Giữ lòng chân thật ngay thẳng, đối nhân xử thế đường hoàng minh bạch, không cần dùng mưu mẹo cầu lợi mà vạn sự đều hanh thông.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：含章可貞。或從王事，無成有終。",
        "am_han_viet": "Lục Tam: Hàm chương khả trinh. Hoặc tòng vương sự, vô thành hữu chung.",
        "dich_nghia": "Ngậm chứa vẻ đẹp tươi sáng mà giữ lòng bền vững. Hoặc theo phụng sự việc vua chúa, không dám xưng công nhưng có kết cục tốt đẹp.",
        "tieu_tuong": "Tượng viết: Hàm chương khả trinh, dĩ thời phát dã. Hoặc tòng vương sự, tri quang đại dã.",
        "luan_giai": "Ở vị trí âm hào cư dương vị, có tài hoa nhưng biết giấu kín dưới đức khiêm nhường. Không tranh công với cấp trên, một lòng tận tụy phụng sự thì đại nghiệp hoàn thành viên mãn.",
        "loi_khuyen": "Không nên khoe khoang thành tích, tận tụy hỗ trợ người lãnh đạo hoàn thành nhiệm vụ chung, phúc đức công lao ắt được ghi nhận xứng đáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：括囊，無咎無譽。",
        "am_han_viet": "Lục Tứ: Quát nang, vô cữu vô dự.",
        "dich_nghia": "Buộc chặt miệng túi lại, không có lỗi lầm gì mà cũng không có lời khen ngợi.",
        "tieu_tuong": "Tượng viết: Quát nang vô cữu, thận bất hại dã.",
        "luan_giai": "Đã bước lên ngoại quái kề cận ngôi vua, tình thế nhạy cảm dễ sinh nghi kỵ. Giữ miệng kín như bưng, thu mình kín đáo thì tránh xa mọi tai họa chốn quan trường.",
        "loi_khuyen": "Cẩn trọng ngôn từ tuyệt đối, không bàn tán chuyện thị phi nơi công sở, giữ bí mật kế hoạch kinh doanh để bảo vệ bản thân và tổ chức.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：黃裳，元吉。",
        "am_han_viet": "Lục Ngũ: Hoàng thường, nguyên cát.",
        "dich_nghia": "Mặc áo xiêm màu vàng của đất trung chính, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Hoàng thường nguyên cát, văn tại trung dã.",
        "luan_giai": "Màu vàng là sắc trung cung thuộc hành Thổ, xiêm y là y phục ở hạ thân. Dù ở địa vị tôn quý vẫn giữ đức tính nhu thuận trung hậu, văn vẻ ẩn chứa bên trong, phúc lộc viên mãn.",
        "loi_khuyen": "Lấy đức độ bao dung và sự khiêm nhường làm tôn chỉ lãnh đạo, chia sẻ quyền lợi cho cấp dưới, tạo dựng niềm tin yêu gắn kết trong toàn thể tổ chức.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：龍戰于野，其血玄黃。",
        "am_han_viet": "Thượng Lục: Long chiến vu dã, kỳ huyết huyền hoàng.",
        "dich_nghia": "Rồng đánh nhau ngoài đồng nội, máu chảy loang lổ sắc đen của trời và sắc vàng của đất.",
        "tieu_tuong": "Tượng viết: Long chiến vu dã, kỳ đạo cùng dã.",
        "luan_giai": "Âm thịnh đến cực điểm dám tranh đoạt với dương, hai bên xông vào quyết chiến làm thương tổn lẫn nhau. Tình thế đối đầu kịch liệt đẩy mâu thuẫn lên đỉnh điểm bi thương.",
        "loi_khuyen": "Tránh mọi xung đột đối đầu trực diện, không nên cố chấp tranh giành thắng thua mà dẫn tới tổn thất khôn lường cho cả đôi bên.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：履霜，堅冰至。",
        "am_han_viet": "Sơ Lục: Lý sương, kiên băng chí.",
        "dich_nghia": "Dẫm lên sương mai thì biết mùa đông băng tuyết lạnh giá sắp tràn về.",
        "tieu_tuong": "Tượng viết: Lý sương kiên băng, âm thủy ngưng dã.",
        "luan_giai": "Khí âm mới chớm ở dưới đáy, việc nhỏ mới manh nha nhưng báo trước xu thế lớn. Người sáng suốt thấy mầm mống nhỏ đã sớm nhận ra biến cố tương lai để phòng bị.",
        "loi_khuyen": "Cảnh giác cao độ trước những dấu hiệu tiêu cực ban đầu, thấy sương rơi phải lo chuẩn bị áo ấm phòng ngừa băng giá ập tới.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：直，方，大，不習無不利。",
        "am_han_viet": "Lục Nhị: Trực, phương, đại, bất tập vô bất lợi.",
        "dich_nghia": "Ngay thẳng, vuông vức, rộng lớn bao dung, không cần học tập trau chuốt mà việc gì cũng không thể không lợi.",
        "tieu_tuong": "Tượng viết: Lục Nhị chi động, trực dĩ phương dã. Bất tập vô bất lợi, địa đạo quang dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, đại diện cho bản tính thuần phác tự nhiên của đất mẹ. Tâm địa ngay thẳng quang minh, chuẩn mực đoan chính thì phúc trạch tự nhiên sâu dày.",
        "loi_khuyen": "Giữ lòng chân thật ngay thẳng, đối nhân xử thế đường hoàng minh bạch, không cần dùng mưu mẹo cầu lợi mà vạn sự đều hanh thông.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：含章可貞。或從王事，無成有終。",
        "am_han_viet": "Lục Tam: Hàm chương khả trinh. Hoặc tòng vương sự, vô thành hữu chung.",
        "dich_nghia": "Ngậm chứa vẻ đẹp tươi sáng mà giữ lòng bền vững. Hoặc theo phụng sự việc vua chúa, không dám xưng công nhưng có kết cục tốt đẹp.",
        "tieu_tuong": "Tượng viết: Hàm chương khả trinh, dĩ thời phát dã. Hoặc tòng vương sự, tri quang đại dã.",
        "luan_giai": "Ở vị trí âm hào cư dương vị, có tài hoa nhưng biết giấu kín dưới đức khiêm nhường. Không tranh công với cấp trên, một lòng tận tụy phụng sự thì đại nghiệp hoàn thành viên mãn.",
        "loi_khuyen": "Không nên khoe khoang thành tích, tận tụy hỗ trợ người lãnh đạo hoàn thành nhiệm vụ chung, phúc đức công lao ắt được ghi nhận xứng đáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：括囊，無咎無譽。",
        "am_han_viet": "Lục Tứ: Quát nang, vô cữu vô dự.",
        "dich_nghia": "Buộc chặt miệng túi lại, không có lỗi lầm gì mà cũng không có lời khen ngợi.",
        "tieu_tuong": "Tượng viết: Quát nang vô cữu, thận bất hại dã.",
        "luan_giai": "Đã bước lên ngoại quái kề cận ngôi vua, tình thế nhạy cảm dễ sinh nghi kỵ. Giữ miệng kín như bưng, thu mình kín đáo thì tránh xa mọi tai họa chốn quan trường.",
        "loi_khuyen": "Cẩn trọng ngôn từ tuyệt đối, không bàn tán chuyện thị phi nơi công sở, giữ bí mật kế hoạch kinh doanh để bảo vệ bản thân và tổ chức.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：黃裳，元吉。",
        "am_han_viet": "Lục Ngũ: Hoàng thường, nguyên cát.",
        "dich_nghia": "Mặc áo xiêm màu vàng của đất trung chính, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Hoàng thường nguyên cát, văn tại trung dã.",
        "luan_giai": "Màu vàng là sắc trung cung thuộc hành Thổ, xiêm y là y phục ở hạ thân. Dù ở địa vị tôn quý vẫn giữ đức tính nhu thuận trung hậu, văn vẻ ẩn chứa bên trong, phúc lộc viên mãn.",
        "loi_khuyen": "Lấy đức độ bao dung và sự khiêm nhường làm tôn chỉ lãnh đạo, chia sẻ quyền lợi cho cấp dưới, tạo dựng niềm tin yêu gắn kết trong toàn thể tổ chức.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：龍戰于野，其血玄黃。",
        "am_han_viet": "Thượng Lục: Long chiến vu dã, kỳ huyết huyền hoàng.",
        "dich_nghia": "Rồng đánh nhau ngoài đồng nội, máu chảy loang lổ sắc đen của trời và sắc vàng của đất.",
        "tieu_tuong": "Tượng viết: Long chiến vu dã, kỳ đạo cùng dã.",
        "luan_giai": "Âm thịnh đến cực điểm dám tranh đoạt với dương, hai bên xông vào quyết chiến làm thương tổn lẫn nhau. Tình thế đối đầu kịch liệt đẩy mâu thuẫn lên đỉnh điểm bi thương.",
        "loi_khuyen": "Tránh mọi xung đột đối đầu trực diện, không nên cố chấp tranh giành thắng thua mà dẫn tới tổn thất khôn lường cho cả đôi bên.",
        "cat_hung": "Đại Hung"
      }
    ],
    "dung_luc": {
      "han": "用六：利永貞。",
      "am_han_viet": "Dụng Lục: Lợi vĩnh trinh.",
      "dich_nghia": "Ích lợi ở chỗ giữ vững sự chính bền mãi mãi không bao giờ đổi dời.",
      "tieu_tuong": "Tượng viết: Dụng Lục dĩ đại chung dã.",
      "luan_giai": "Đạo nhu thuận của đất mẹ bao la, lấy sự thủy chung kiên định làm gốc, chở che muôn loài không chút đòi hỏi, kết thúc có hậu vẻ vang.",
      "loi_khuyen": "Kiên định giữ gìn phẩm hạnh trong sạch, trung thành với lý tưởng ban đầu, lấy đức dày nâng đỡ sự nghiệp thì phúc báo dài lâu.",
      "cat_hung": "Đại Cát"
    }
  },
  "3": {
    "id": 3,
    "code": "100010",
    "name": "Thủy Lôi Truân",
    "alias": "Thủy Lôi Truân",
    "chinese": "屯",
    "pinyin": "Zhūn",
    "short_meaning": "Gian nan khởi đầu, tích lũy nội lực chờ thời cơ bứt phá",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 6.5,
    "score": 6.5,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "屯：元，亨，利，貞。勿用有攸往，利建侯。",
      "am_han_viet": "Truân: Nguyên, hanh, lợi, trinh. Vật dụng hữu du vãng, lợi kiến hầu.",
      "dich_nghia": "Quẻ Truân khởi đầu lớn lao hanh thông, nhưng trước mắt chớ nên vội vã tiến hành việc lớn, có lợi cho việc lập tước hầu củng cố thế lực.",
      "thoan_truyen": "Thoán viết: Truân, cương nhu thủy giao nhi nạn sinh, động hồ hiểm trung, đại hanh trinh. Lôi vũ chi động mãn doanh, thiên tạo thảo muội, nghi kiến hầu nhi bất ninh."
    },
    "thuan_tu": "Quẻ Truân khởi đầu lớn lao hanh thông, nhưng trước mắt chớ nên vội vã tiến hành việc lớn, có lợi cho việc lập tước hầu củng cố thế lực.",
    "thuan_truyen": "Thoán viết: Truân, cương nhu thủy giao nhi nạn sinh, động hồ hiểm trung, đại hanh trinh. Lôi vũ chi động mãn doanh, thiên tạo thảo muội, nghi kiến hầu nhi bất ninh.",
    "dai_tuong": "Tượng viết: Vân lôi truân, quân tử dĩ kinh luân. (Mây mưa sấm sét mù mịt là quẻ Truân, người quân tử noi theo đó mà dốc lòng lo toan sắp đặt kinh luân đại sự).",
    "ung_dung": {
      "tong_quat": "Thời vận lúc vạn sự khởi đầu nan, mầm cây non nớt vừa nhú khỏi lòng đất gặp mưa gió trắc trở. Cần kiên nhẫn tích lũy thực lực, xây dựng cơ cấu tổ chức vững vàng trước khi bứt phá.",
      "su_nghiep": "Công việc mới bắt đầu gặp nhiều trở ngại khách quan, kế hoạch chưa thể triển khai ngay. Nên tập trung củng cố đội ngũ nhân sự, phân chia nhiệm vụ rõ ràng và tìm kiếm sự hỗ trợ của các chuyên gia.",
      "tai_chinh": "Vốn liếng ban đầu còn eo hẹp, chi phí phát sinh nhiều ngoài dự kiến. Cần thắt chặt chi tiêu, ưu tiên bảo toàn dòng tiền và tránh xa các khoản vay mượn rủi ro cao.",
      "tinh_cam": "Tình cảm mới chớm nở dễ nảy sinh bất đồng do chưa thấu hiểu nhau. Đôi bên cần kiên nhẫn đối thoại, không nên gượng ép hay vội vàng định đoạt chuyện tương lai.",
      "thoi_van": "Thời vận bế tắc tạm thời, dễ mệt mỏi căng thẳng do áp lực công việc ban đầu. Cần duy trì chế độ nghỉ ngơi điều độ, bồi dưỡng thể lực để chuẩn bị cho chặng đường dài phía trước."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận lúc vạn sự khởi đầu nan, mầm cây non nớt vừa nhú khỏi lòng đất gặp mưa gió trắc trở. Cần kiên nhẫn tích lũy thực lực, xây dựng cơ cấu tổ chức vững vàng trước khi bứt phá.",
      "su_nghiep": "Công việc mới bắt đầu gặp nhiều trở ngại khách quan, kế hoạch chưa thể triển khai ngay. Nên tập trung củng cố đội ngũ nhân sự, phân chia nhiệm vụ rõ ràng và tìm kiếm sự hỗ trợ của các chuyên gia.",
      "tai_chinh": "Vốn liếng ban đầu còn eo hẹp, chi phí phát sinh nhiều ngoài dự kiến. Cần thắt chặt chi tiêu, ưu tiên bảo toàn dòng tiền và tránh xa các khoản vay mượn rủi ro cao.",
      "tinh_cam": "Tình cảm mới chớm nở dễ nảy sinh bất đồng do chưa thấu hiểu nhau. Đôi bên cần kiên nhẫn đối thoại, không nên gượng ép hay vội vàng định đoạt chuyện tương lai.",
      "thoi_van": "Thời vận bế tắc tạm thời, dễ mệt mỏi căng thẳng do áp lực công việc ban đầu. Cần duy trì chế độ nghỉ ngơi điều độ, bồi dưỡng thể lực để chuẩn bị cho chặng đường dài phía trước."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：盤桓，利居貞，利建侯。",
        "am_han_viet": "Sơ Cửu: Bàn hoàn, lợi cư trinh, lợi kiến hầu.",
        "dich_nghia": "Dùng dằng dậm chân tại chỗ chưa tiến, có lợi ở chỗ giữ vững sự chính bền, có lợi cho việc cắt cử lập tước hầu phong tướng.",
        "tieu_tuong": "Tượng viết: Tuy bàn hoàn, chí hành chính dã. Dĩ quý hạ tiện, đại đắc dân dã.",
        "luan_giai": "Hào dương cương ở dưới đáy quẻ Truân, có tài nhưng gặp lúc gian nan nên chưa vội tiến. Hạ mình cầu hiền, quy tụ lòng dân thì đặt nền móng vững chắc cho nghiệp lớn.",
        "loi_khuyen": "Khi hoàn cảnh chưa cho phép hành động, hãy tạm dừng bước để xây dựng nền móng, củng cố liên minh và chuẩn bị lực lượng chu đáo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：屯如邅如，乘馬班如，匪寇婚媾。女子貞不字，十年乃字。",
        "am_han_viet": "Lục Nhị: Truân như chiên như, thừa mã ban như, phỉ khấu hôn cấu. Nữ tử trinh bất tự, thập niên nãi tự.",
        "dich_nghia": "Khó khăn dùng dằng, cưỡi ngựa quanh quẩn không tiến, chẳng phải giặc cướp mà là người đến cầu hôn. Người con gái giữ tiết hạnh không chịu lấy chồng, mười năm sau mới gả.",
        "tieu_tuong": "Tượng viết: Lục Nhị chi nan, thừa cương dã. Thập niên nãi tự, phản thường dã.",
        "luan_giai": "Đắc trung nhưng ở thế khó xử trước sự theo đuổi dồn dập. Giữ vững lòng kiên trinh không nao núng trước cám dỗ nhất thời, kiên nhẫn chờ đúng mối duyên lành đích thực.",
        "loi_khuyen": "Giữ vững nguyên tắc và phẩm giá của mình, từ chối những lời đề nghị hợp tác thiếu minh bạch, kiên tâm chờ thời cơ chín muồi.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：即鹿無虞，惟入于林中，君子幾，不如舍，往吝。",
        "am_han_viet": "Lục Tam: Tức lộc vô ngu, duy nhập vu lâm trung, quân tử cơ, bất như xá, vãng lận.",
        "dich_nghia": "Đuổi theo hươu mà không có người coi rừng dẫn đường, chỉ lạc sâu vào chốn rừng rậm. Người quân tử biết cơ biến thà từ bỏ mục tiêu, nếu cứ cố đi tiếp ắt mắc lỗi đáng tiếc.",
        "tieu_tuong": "Tượng viết: Tức lộc vô ngu, dĩ tòng cầm dã. Quân tử xá chi, vãng lận cùng dã.",
        "luan_giai": "Tham lam đuổi theo lợi ích trước mắt mà không có sự chuẩn bị và dẫn đường đáng tin cậy. Biết dừng đúng lúc khi nhận thấy cạm bẫy là hành vi của bậc trí giả.",
        "loi_khuyen": "Dừng ngay các kế hoạch thiếu tính khả thi, không mù quáng chạy theo lợi nhuận ảo khi chưa nắm rõ thông tin và thị trường.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：乘馬班如，求婚媾，往吉，無不利。",
        "am_han_viet": "Lục Tứ: Thừa mã ban như, cầu hôn cấu, vãng cát, vô bất lợi.",
        "dich_nghia": "Cưỡi ngựa dùng dằng muốn tiến, đến cầu kết duyên hôn nhân, tiến bước thì tốt lành, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Cầu nhi vãng, minh dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, hướng về hào Sơ Cửu tài đức ở dưới để cầu hiền tương trợ. Khiêm tốn tìm kiếm đồng minh đúng đắn thì hóa giải được thế bế tắc ban đầu.",
        "loi_khuyen": "Chủ động tìm kiếm cộng sự tài giỏi và đối tác tin cậy để hợp tác, sự chân thành tương trợ sẽ giúp vượt qua mọi trở ngại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：屯其膏，小貞吉，大貞凶。",
        "am_han_viet": "Cửu Ngũ: Truân kỳ cao, tiểu trinh cát, đại trinh hung.",
        "dich_nghia": "Ơn huệ ban phát bị ứ đọng chưa thông khắp nơi, làm việc nhỏ chính bền thì tốt, mưu việc lớn chính bền lại gặp hung.",
        "tieu_tuong": "Tượng viết: Truân kỳ cao, thi vị quang dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Truân nhưng bị vây quanh bởi chướng ngại hiểm nguy của quẻ Khảm. Chưa thể thi ân bố đức rộng khắp, chỉ nên làm từng bước việc nhỏ thiết thực.",
        "loi_khuyen": "Tập trung giải quyết các bài toán cục bộ, chớ vội triển khai những chiến dịch quy mô lớn khi nguồn lực phân bổ chưa thông suốt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：乘馬班如，泣血漣如。",
        "am_han_viet": "Thượng Lục: Thừa mã ban như, khấp huyết liên như.",
        "dich_nghia": "Cưỡi ngựa dùng dằng quanh quẩn, nước mắt máu tuôn rơi lã chã khôn nguôi.",
        "tieu_tuong": "Tượng viết: Khấp huyết liên như, hà khả trường dã.",
        "luan_giai": "Ở vào bước đường cùng cực của quẻ Truân, thế cùng lực kiệt, không nơi nương tựa, đau xót nghẹn ngào. Tình thế hiểm trở đã đến hồi chấm dứt để chuyển sang cục diện mới.",
        "loi_khuyen": "Chấp nhận buông bỏ những kỳ vọng không thực tế, giữ tâm tĩnh lặng để bảo toàn sinh mệnh, chờ đợi chu kỳ bế tắc qua đi.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：盤桓，利居貞，利建侯。",
        "am_han_viet": "Sơ Cửu: Bàn hoàn, lợi cư trinh, lợi kiến hầu.",
        "dich_nghia": "Dùng dằng dậm chân tại chỗ chưa tiến, có lợi ở chỗ giữ vững sự chính bền, có lợi cho việc cắt cử lập tước hầu phong tướng.",
        "tieu_tuong": "Tượng viết: Tuy bàn hoàn, chí hành chính dã. Dĩ quý hạ tiện, đại đắc dân dã.",
        "luan_giai": "Hào dương cương ở dưới đáy quẻ Truân, có tài nhưng gặp lúc gian nan nên chưa vội tiến. Hạ mình cầu hiền, quy tụ lòng dân thì đặt nền móng vững chắc cho nghiệp lớn.",
        "loi_khuyen": "Khi hoàn cảnh chưa cho phép hành động, hãy tạm dừng bước để xây dựng nền móng, củng cố liên minh và chuẩn bị lực lượng chu đáo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：屯如邅如，乘馬班如，匪寇婚媾。女子貞不字，十年乃字。",
        "am_han_viet": "Lục Nhị: Truân như chiên như, thừa mã ban như, phỉ khấu hôn cấu. Nữ tử trinh bất tự, thập niên nãi tự.",
        "dich_nghia": "Khó khăn dùng dằng, cưỡi ngựa quanh quẩn không tiến, chẳng phải giặc cướp mà là người đến cầu hôn. Người con gái giữ tiết hạnh không chịu lấy chồng, mười năm sau mới gả.",
        "tieu_tuong": "Tượng viết: Lục Nhị chi nan, thừa cương dã. Thập niên nãi tự, phản thường dã.",
        "luan_giai": "Đắc trung nhưng ở thế khó xử trước sự theo đuổi dồn dập. Giữ vững lòng kiên trinh không nao núng trước cám dỗ nhất thời, kiên nhẫn chờ đúng mối duyên lành đích thực.",
        "loi_khuyen": "Giữ vững nguyên tắc và phẩm giá của mình, từ chối những lời đề nghị hợp tác thiếu minh bạch, kiên tâm chờ thời cơ chín muồi.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：即鹿無虞，惟入于林中，君子幾，不如舍，往吝。",
        "am_han_viet": "Lục Tam: Tức lộc vô ngu, duy nhập vu lâm trung, quân tử cơ, bất như xá, vãng lận.",
        "dich_nghia": "Đuổi theo hươu mà không có người coi rừng dẫn đường, chỉ lạc sâu vào chốn rừng rậm. Người quân tử biết cơ biến thà từ bỏ mục tiêu, nếu cứ cố đi tiếp ắt mắc lỗi đáng tiếc.",
        "tieu_tuong": "Tượng viết: Tức lộc vô ngu, dĩ tòng cầm dã. Quân tử xá chi, vãng lận cùng dã.",
        "luan_giai": "Tham lam đuổi theo lợi ích trước mắt mà không có sự chuẩn bị và dẫn đường đáng tin cậy. Biết dừng đúng lúc khi nhận thấy cạm bẫy là hành vi của bậc trí giả.",
        "loi_khuyen": "Dừng ngay các kế hoạch thiếu tính khả thi, không mù quáng chạy theo lợi nhuận ảo khi chưa nắm rõ thông tin và thị trường.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：乘馬班如，求婚媾，往吉，無不利。",
        "am_han_viet": "Lục Tứ: Thừa mã ban như, cầu hôn cấu, vãng cát, vô bất lợi.",
        "dich_nghia": "Cưỡi ngựa dùng dằng muốn tiến, đến cầu kết duyên hôn nhân, tiến bước thì tốt lành, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Cầu nhi vãng, minh dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, hướng về hào Sơ Cửu tài đức ở dưới để cầu hiền tương trợ. Khiêm tốn tìm kiếm đồng minh đúng đắn thì hóa giải được thế bế tắc ban đầu.",
        "loi_khuyen": "Chủ động tìm kiếm cộng sự tài giỏi và đối tác tin cậy để hợp tác, sự chân thành tương trợ sẽ giúp vượt qua mọi trở ngại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：屯其膏，小貞吉，大貞凶。",
        "am_han_viet": "Cửu Ngũ: Truân kỳ cao, tiểu trinh cát, đại trinh hung.",
        "dich_nghia": "Ơn huệ ban phát bị ứ đọng chưa thông khắp nơi, làm việc nhỏ chính bền thì tốt, mưu việc lớn chính bền lại gặp hung.",
        "tieu_tuong": "Tượng viết: Truân kỳ cao, thi vị quang dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Truân nhưng bị vây quanh bởi chướng ngại hiểm nguy của quẻ Khảm. Chưa thể thi ân bố đức rộng khắp, chỉ nên làm từng bước việc nhỏ thiết thực.",
        "loi_khuyen": "Tập trung giải quyết các bài toán cục bộ, chớ vội triển khai những chiến dịch quy mô lớn khi nguồn lực phân bổ chưa thông suốt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：乘馬班如，泣血漣如。",
        "am_han_viet": "Thượng Lục: Thừa mã ban như, khấp huyết liên như.",
        "dich_nghia": "Cưỡi ngựa dùng dằng quanh quẩn, nước mắt máu tuôn rơi lã chã khôn nguôi.",
        "tieu_tuong": "Tượng viết: Khấp huyết liên như, hà khả trường dã.",
        "luan_giai": "Ở vào bước đường cùng cực của quẻ Truân, thế cùng lực kiệt, không nơi nương tựa, đau xót nghẹn ngào. Tình thế hiểm trở đã đến hồi chấm dứt để chuyển sang cục diện mới.",
        "loi_khuyen": "Chấp nhận buông bỏ những kỳ vọng không thực tế, giữ tâm tĩnh lặng để bảo toàn sinh mệnh, chờ đợi chu kỳ bế tắc qua đi.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "4": {
    "id": 4,
    "code": "010001",
    "name": "Sơn Thủy Mông",
    "alias": "Sơn Thủy Mông",
    "chinese": "蒙",
    "pinyin": "Méng",
    "short_meaning": "Khai sáng mông muội, học hỏi cầu thị, cần minh sư dẫn dắt",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 6.0,
    "score": 6.0,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "蒙：亨。匪我求童蒙，童蒙求我。初筮告，再三瀆，瀆則不告。利貞。",
      "am_han_viet": "Mông: Hanh. Phỉ ngã cầu đồng mông, đồng mông cầu ngã. Sơ phệ cáo, tái tam độc, độc tắc bất cáo. Lợi trinh.",
      "dich_nghia": "Quẻ Mông hanh thông. Không phải ta cầu kẻ mông muội non nớt, mà kẻ non nớt phải đến cầu học ở ta. Bói quẻ lần đầu thì bảo cho, hỏi hai ba lần là nhờn nhờn thì chẳng bảo nữa. Giữ đạo bền vững thì có lợi.",
      "thoan_truyen": "Thoán viết: Mông, sơn hạ hữu hiểm, hiểm nhi chỉ, mông. Mông hanh, dĩ hanh hành thời trung dã. Phỉ ngã cầu đồng mông, đồng mông cầu ngã, chí ứng dã. Sơ phệ cáo, dĩ cương trung dã. Tái tam độc, độc tắc bất cáo, độc mông dã. Dục đức dĩ thanh, thánh công dã."
    },
    "thuan_tu": "Quẻ Mông hanh thông. Không phải ta cầu kẻ mông muội non nớt, mà kẻ non nớt phải đến cầu học ở ta. Bói quẻ lần đầu thì bảo cho, hỏi hai ba lần là nhờn nhờn thì chẳng bảo nữa. Giữ đạo bền vững thì có lợi.",
    "thuan_truyen": "Thoán viết: Mông, sơn hạ hữu hiểm, hiểm nhi chỉ, mông. Mông hanh, dĩ hanh hành thời trung dã. Phỉ ngã cầu đồng mông, đồng mông cầu ngã, chí ứng dã. Sơ phệ cáo, dĩ cương trung dã. Tái tam độc, độc tắc bất cáo, độc mông dã. Dục đức dĩ thanh, thánh công dã.",
    "dai_tuong": "Tượng viết: Sơn hạ xuất tuyền, mông, quân tử dĩ quả hành dục đức. (Dưới chân núi có dòng suối chảy ra là quẻ Mông, người quân tử noi theo đó mà quyết đoán trong hành động và bồi dưỡng phẩm đức sâu dày).",
    "ung_dung": {
      "tong_quat": "Thời kỳ tri thức còn non nớt mông muội, như dòng suối mới chảy ra dưới chân núi cần được khai thông dẫn lối. Cần giữ thái độ khiêm nhường học hỏi, tìm kiếm người thầy sáng suốt dẫn đường.",
      "su_nghiep": "Chưa có đủ kinh nghiệm chuyên môn để tự mình quyết định các đại sự. Nên tham gia các khóa đào tạo nâng cao kỹ năng, lắng nghe sự chỉ dẫn của các bậc tiền bối đi trước.",
      "tai_chinh": "Hiểu biết về thị trường và luật pháp kinh tế còn hạn chế. Tuyệt đối không đầu tư theo phong trào hoặc nghe theo lời đồn thổi; cần nhờ chuyên gia tài chính uy tín tư vấn.",
      "tinh_cam": "Tình cảm bồng bột non nớt, dễ nảy sinh ngộ nhận hoặc kỳ vọng hão huyền. Cần thời gian tìm hiểu kỹ lưỡng về tính cách và hoàn cảnh gia đình của đối phương.",
      "thoi_van": "Tâm trí hoang mang do tiếp nhận quá nhiều luồng thông tin trái chiều. Nên giữ tâm an tĩnh, đọc sách rèn luyện trí tuệ và duy trì lối sống điều độ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ tri thức còn non nớt mông muội, như dòng suối mới chảy ra dưới chân núi cần được khai thông dẫn lối. Cần giữ thái độ khiêm nhường học hỏi, tìm kiếm người thầy sáng suốt dẫn đường.",
      "su_nghiep": "Chưa có đủ kinh nghiệm chuyên môn để tự mình quyết định các đại sự. Nên tham gia các khóa đào tạo nâng cao kỹ năng, lắng nghe sự chỉ dẫn của các bậc tiền bối đi trước.",
      "tai_chinh": "Hiểu biết về thị trường và luật pháp kinh tế còn hạn chế. Tuyệt đối không đầu tư theo phong trào hoặc nghe theo lời đồn thổi; cần nhờ chuyên gia tài chính uy tín tư vấn.",
      "tinh_cam": "Tình cảm bồng bột non nớt, dễ nảy sinh ngộ nhận hoặc kỳ vọng hão huyền. Cần thời gian tìm hiểu kỹ lưỡng về tính cách và hoàn cảnh gia đình của đối phương.",
      "thoi_van": "Tâm trí hoang mang do tiếp nhận quá nhiều luồng thông tin trái chiều. Nên giữ tâm an tĩnh, đọc sách rèn luyện trí tuệ và duy trì lối sống điều độ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：發蒙，利用刑人，用說桎梏，以往吝。",
        "am_han_viet": "Sơ Lục: Phát mông, lợi dụng hình nhân, dụng thoát trất cốc, dĩ vãng lận.",
        "dich_nghia": "Mở mang mông muội ban đầu, có lợi ở chỗ dùng hình phạt răn đe để mở khóa xiềng xích lỗi lầm, nếu cứ buông thả mù quáng mà tiến ắt gặp điều ân hận.",
        "tieu_tuong": "Tượng viết: Lợi dụng hình nhân, dĩ chính pháp dã.",
        "luan_giai": "Giai đoạn giáo hóa sơ khai cần đưa vào khuôn khổ kỷ luật nghiêm minh để sửa chữa các thói hư tật xấu, giúp tinh thần tự do phát triển đúng hướng.",
        "loi_khuyen": "Thiết lập kỷ luật tự giác nghiêm túc ngay từ đầu, uốn nắn những sai sót nhỏ để tránh hình thành thói quen xấu về sau.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包蒙吉，納婦吉，子克家。",
        "am_han_viet": "Cửu Nhị: Bao mông cát, nạp phụ cát, tử khắc gia.",
        "dich_nghia": "Bao dung kẻ mông muội thì tốt lành, rước nàng dâu về nhà thì tốt lành, con cái gánh vác được việc gia đình.",
        "tieu_tuong": "Tượng viết: Tử khắc gia, cương nhu tiếp dã.",
        "luan_giai": "Hào dương đắc trung ở nội quái, đóng vai trò người thầy nhân từ sáng suốt bao dung sự non nớt của học trò, dẫn dắt thế hệ trẻ thành tài gánh vác việc lớn.",
        "loi_khuyen": "Mở rộng lòng bao dung với những sai sót của cấp dưới hoặc người mới vào nghề, kiên nhẫn hướng dẫn để đào tạo người kế cận tài năng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：勿用取女，見金夫，不有躬，無攸利。",
        "am_han_viet": "Lục Tam: Vật dụng thủ nữ, kiến kim phu, bất hữu cung, vô du lợi.",
        "dich_nghia": "Chớ nên lấy người đàn bà thấy người đàn ông lắm tiền vàng liền quên mất tiết hạnh bản thân, lấy nàng chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Vật dụng thủ nữ, hành bất thuận dã.",
        "luan_giai": "Kẻ mông muội ham mê vật chất bề ngoài mà đánh mất nhân phẩm tự trọng. Chạy theo danh lợi hào nhoáng một cách mù quáng chỉ chuốc lấy bại vong.",
        "loi_khuyen": "Tránh xa những mối quan hệ tính toán vụ lợi, không đánh đổi đạo đức và danh dự để lấy những lợi ích vật chất trước mắt.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：困蒙，吝。",
        "am_han_viet": "Lục Tứ: Khốn mông, lận.",
        "dich_nghia": "Bị giam hãm trong sự mông muội bế tắc, đáng tiếc xót xa thay.",
        "tieu_tuong": "Tượng viết: Khốn mông chi lận, độc viễn thực dã.",
        "luan_giai": "Ở xa các hào dương cương minh triết, bị bao bọc bởi các hào âm nhu u tối nên càng thêm u mê tăm tối, cố chấp không chịu mở lòng tiếp thu cái mới.",
        "loi_khuyen": "Chủ động phá vỡ vỏ bọc tự ti hoặc cố chấp của bản thân, dũng cảm tìm kiếm các nguồn tri thức mới để khai sáng tư duy.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：童蒙，吉。",
        "am_han_viet": "Lục Ngũ: Đồng mông, cát.",
        "dich_nghia": "Trẻ thơ giữ tâm hồn trong sáng mông muội, khiêm tốn cầu học thì tốt lành.",
        "tieu_tuong": "Tượng viết: Đồng mông chi cát, thuận dĩ tốn dã.",
        "luan_giai": "Ở ngôi chí tôn nhưng giữ tâm thế nhu thuận như trẻ nhỏ, thật lòng kính trọng và cầu hiền tài dẫn dắt. Lòng thành tín học hỏi đem lại phúc trạch vô lượng.",
        "loi_khuyen": "Giữ tâm thế khiêm nhường như chiếc ly rỗng để đón nhận tri thức, lắng nghe lời góp ý chân thành của những người có kinh nghiệm.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：擊蒙，不利為寇，利禦寇。",
        "am_han_viet": "Thượng Cửu: Kích mông, bất lợi vi khấu, lợi ngự khấu.",
        "dich_nghia": "Đánh đuổi sự mông muội, không có lợi nếu hành động hung bạo như giặc cướp, có lợi cho việc phòng thủ ngăn ngừa giặc cướp xâm hại.",
        "tieu_tuong": "Tượng viết: Lợi dụng ngự khấu, thượng hạ thuận dã.",
        "luan_giai": "Dùng biện pháp cứng rắn dứt khoát để trừ khử sự ngu muội, nhưng phải giữ mực thước công lý, dùng kỷ luật để bảo vệ lẽ phải chứ không phải để hà khắc bạo ngược.",
        "loi_khuyen": "Kiên quyết chấm dứt những sai phạm và nhận thức lệch lạc, áp dụng các biện pháp kỷ cương hợp lý để thiết lập lại trật tự nghiêm minh.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：發蒙，利用刑人，用說桎梏，以往吝。",
        "am_han_viet": "Sơ Lục: Phát mông, lợi dụng hình nhân, dụng thoát trất cốc, dĩ vãng lận.",
        "dich_nghia": "Mở mang mông muội ban đầu, có lợi ở chỗ dùng hình phạt răn đe để mở khóa xiềng xích lỗi lầm, nếu cứ buông thả mù quáng mà tiến ắt gặp điều ân hận.",
        "tieu_tuong": "Tượng viết: Lợi dụng hình nhân, dĩ chính pháp dã.",
        "luan_giai": "Giai đoạn giáo hóa sơ khai cần đưa vào khuôn khổ kỷ luật nghiêm minh để sửa chữa các thói hư tật xấu, giúp tinh thần tự do phát triển đúng hướng.",
        "loi_khuyen": "Thiết lập kỷ luật tự giác nghiêm túc ngay từ đầu, uốn nắn những sai sót nhỏ để tránh hình thành thói quen xấu về sau.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包蒙吉，納婦吉，子克家。",
        "am_han_viet": "Cửu Nhị: Bao mông cát, nạp phụ cát, tử khắc gia.",
        "dich_nghia": "Bao dung kẻ mông muội thì tốt lành, rước nàng dâu về nhà thì tốt lành, con cái gánh vác được việc gia đình.",
        "tieu_tuong": "Tượng viết: Tử khắc gia, cương nhu tiếp dã.",
        "luan_giai": "Hào dương đắc trung ở nội quái, đóng vai trò người thầy nhân từ sáng suốt bao dung sự non nớt của học trò, dẫn dắt thế hệ trẻ thành tài gánh vác việc lớn.",
        "loi_khuyen": "Mở rộng lòng bao dung với những sai sót của cấp dưới hoặc người mới vào nghề, kiên nhẫn hướng dẫn để đào tạo người kế cận tài năng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：勿用取女，見金夫，不有躬，無攸利。",
        "am_han_viet": "Lục Tam: Vật dụng thủ nữ, kiến kim phu, bất hữu cung, vô du lợi.",
        "dich_nghia": "Chớ nên lấy người đàn bà thấy người đàn ông lắm tiền vàng liền quên mất tiết hạnh bản thân, lấy nàng chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Vật dụng thủ nữ, hành bất thuận dã.",
        "luan_giai": "Kẻ mông muội ham mê vật chất bề ngoài mà đánh mất nhân phẩm tự trọng. Chạy theo danh lợi hào nhoáng một cách mù quáng chỉ chuốc lấy bại vong.",
        "loi_khuyen": "Tránh xa những mối quan hệ tính toán vụ lợi, không đánh đổi đạo đức và danh dự để lấy những lợi ích vật chất trước mắt.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：困蒙，吝。",
        "am_han_viet": "Lục Tứ: Khốn mông, lận.",
        "dich_nghia": "Bị giam hãm trong sự mông muội bế tắc, đáng tiếc xót xa thay.",
        "tieu_tuong": "Tượng viết: Khốn mông chi lận, độc viễn thực dã.",
        "luan_giai": "Ở xa các hào dương cương minh triết, bị bao bọc bởi các hào âm nhu u tối nên càng thêm u mê tăm tối, cố chấp không chịu mở lòng tiếp thu cái mới.",
        "loi_khuyen": "Chủ động phá vỡ vỏ bọc tự ti hoặc cố chấp của bản thân, dũng cảm tìm kiếm các nguồn tri thức mới để khai sáng tư duy.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：童蒙，吉。",
        "am_han_viet": "Lục Ngũ: Đồng mông, cát.",
        "dich_nghia": "Trẻ thơ giữ tâm hồn trong sáng mông muội, khiêm tốn cầu học thì tốt lành.",
        "tieu_tuong": "Tượng viết: Đồng mông chi cát, thuận dĩ tốn dã.",
        "luan_giai": "Ở ngôi chí tôn nhưng giữ tâm thế nhu thuận như trẻ nhỏ, thật lòng kính trọng và cầu hiền tài dẫn dắt. Lòng thành tín học hỏi đem lại phúc trạch vô lượng.",
        "loi_khuyen": "Giữ tâm thế khiêm nhường như chiếc ly rỗng để đón nhận tri thức, lắng nghe lời góp ý chân thành của những người có kinh nghiệm.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：擊蒙，不利為寇，利禦寇。",
        "am_han_viet": "Thượng Cửu: Kích mông, bất lợi vi khấu, lợi ngự khấu.",
        "dich_nghia": "Đánh đuổi sự mông muội, không có lợi nếu hành động hung bạo như giặc cướp, có lợi cho việc phòng thủ ngăn ngừa giặc cướp xâm hại.",
        "tieu_tuong": "Tượng viết: Lợi dụng ngự khấu, thượng hạ thuận dã.",
        "luan_giai": "Dùng biện pháp cứng rắn dứt khoát để trừ khử sự ngu muội, nhưng phải giữ mực thước công lý, dùng kỷ luật để bảo vệ lẽ phải chứ không phải để hà khắc bạo ngược.",
        "loi_khuyen": "Kiên quyết chấm dứt những sai phạm và nhận thức lệch lạc, áp dụng các biện pháp kỷ cương hợp lý để thiết lập lại trật tự nghiêm minh.",
        "cat_hung": "Cát"
      }
    ]
  },
  "5": {
    "id": 5,
    "code": "111010",
    "name": "Thủy Thiên Nhu",
    "alias": "Thủy Thiên Nhu",
    "chinese": "需",
    "pinyin": "Xū",
    "short_meaning": "Kiên nhẫn chờ thời, dưỡng sức đợi thời cơ chín muồi",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.2,
    "score": 8.2,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "需：有孚，光亨，貞吉。利涉大川。",
      "am_han_viet": "Nhu: Hữu phu, quang hanh, trinh cát. Lợi thiệp đại xuyên.",
      "dich_nghia": "Quẻ Nhu có lòng thành tín, sáng sủa hanh thông, giữ đạo chính bền thì tốt lành. Có lợi cho việc lội qua sông lớn.",
      "thoan_truyen": "Thoán viết: Nhu, tu dã, hiểm tại tiền dã. Cương kiện nhi bất hãm, kỳ nghĩa bất khốn cùng hĩ. Nhu hữu phu, quang hanh, trinh cát, thuận hồ thiên vị, dĩ chính trung dã. Lợi thiệp đại xuyên, vãng hữu công dã."
    },
    "thuan_tu": "Quẻ Nhu có lòng thành tín, sáng sủa hanh thông, giữ đạo chính bền thì tốt lành. Có lợi cho việc lội qua sông lớn.",
    "thuan_truyen": "Thoán viết: Nhu, tu dã, hiểm tại tiền dã. Cương kiện nhi bất hãm, kỳ nghĩa bất khốn cùng hĩ. Nhu hữu phu, quang hanh, trinh cát, thuận hồ thiên vị, dĩ chính trung dã. Lợi thiệp đại xuyên, vãng hữu công dã.",
    "dai_tuong": "Tượng viết: Vân thượng vu thiên, nhu, quân tử dĩ ẩm thực yến lạc. (Mây bay lên tận trời là quẻ Nhu, người quân tử noi theo đó mà ăn uống yến tiệc vui vẻ để dưỡng chí chờ thời).",
    "ung_dung": {
      "tong_quat": "Thời cơ phía trước có hiểm trở của nước, nhưng dưới chân có sức mạnh cương kiện của trời. Cần biết kiên nhẫn chờ đợi thời cơ chín muồi, ăn uống vui vẻ dưỡng sức chứ không nôn nóng manh động.",
      "su_nghiep": "Dự án đang trong giai đoạn phê duyệt hoặc chờ nguồn vốn giải ngân. Tạm thời không nên thúc ép tiến độ quá mức; hãy hoàn thiện hồ sơ và chuẩn bị phương án dự phòng chu đáo.",
      "tai_chinh": "Dòng tiền thu về có sự chậm trễ nhất định nhưng an toàn. Tránh rút vốn vội vã hoặc chuyển hướng đầu tư đột ngột; kiên định với danh mục hiện tại sẽ mang lại thành quả xứng đáng.",
      "tinh_cam": "Đôi bên cần thêm thời gian để thử thách lòng chân thành và độ chín chắn. Sự kiên nhẫn lắng nghe và chia sẻ sẽ xây dựng nền tảng hôn nhân bền vững dài lâu.",
      "thoi_van": "Thời vận thư thái an nhàn, là dịp tốt để bồi dưỡng thể chất, tham gia các hoạt động giải trí lành mạnh và nâng cao chất lượng cuộc sống tinh thần."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời cơ phía trước có hiểm trở của nước, nhưng dưới chân có sức mạnh cương kiện của trời. Cần biết kiên nhẫn chờ đợi thời cơ chín muồi, ăn uống vui vẻ dưỡng sức chứ không nôn nóng manh động.",
      "su_nghiep": "Dự án đang trong giai đoạn phê duyệt hoặc chờ nguồn vốn giải ngân. Tạm thời không nên thúc ép tiến độ quá mức; hãy hoàn thiện hồ sơ và chuẩn bị phương án dự phòng chu đáo.",
      "tai_chinh": "Dòng tiền thu về có sự chậm trễ nhất định nhưng an toàn. Tránh rút vốn vội vã hoặc chuyển hướng đầu tư đột ngột; kiên định với danh mục hiện tại sẽ mang lại thành quả xứng đáng.",
      "tinh_cam": "Đôi bên cần thêm thời gian để thử thách lòng chân thành và độ chín chắn. Sự kiên nhẫn lắng nghe và chia sẻ sẽ xây dựng nền tảng hôn nhân bền vững dài lâu.",
      "thoi_van": "Thời vận thư thái an nhàn, là dịp tốt để bồi dưỡng thể chất, tham gia các hoạt động giải trí lành mạnh và nâng cao chất lượng cuộc sống tinh thần."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：需于郊，利用恆，無咎。",
        "am_han_viet": "Sơ Cửu: Nhu vu giao, lợi dụng hằng, vô cữu.",
        "dich_nghia": "Chờ đợi ở ngoài cánh đồng xa hiểm nạn, có lợi ở chỗ giữ lòng bền bỉ lâu dài, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Nhu vu giao, bất phạm nan hành dã. Lợi dụng hằng vô cữu, vị thất thường dã.",
        "luan_giai": "Ở xa nơi hiểm nguy, giữ vững nếp sống bình thản thường nhật, không vội vàng lao vào chỗ tranh chấp thì bảo toàn được sự an lạc.",
        "loi_khuyen": "Giữ khoảng cách an toàn với các điểm nóng xung đột, kiên nhẫn thực hiện công việc thường nhật một cách đều đặn và chuẩn mực.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：需于沙，小有言，終吉。",
        "am_han_viet": "Cửu Nhị: Nhu vu sa, tiểu hữu ngôn, chung cát.",
        "dich_nghia": "Chờ đợi ở bãi cát gần bờ sông, có chút lời qua tiếng lại điều tiếng nhỏ, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Nhu vu sa, diễn tại trung dã. Tuy tiểu hữu ngôn, dĩ cát chung dã.",
        "luan_giai": "Đã tiến gần đến mép nước hiểm trở, gặp chút dị nghị gièm pha nhưng đắc trung đức khoan dung, bình tĩnh ứng xử thì cuối cùng tai qua nạn khỏi.",
        "loi_khuyen": "Bỏ ngoài tai những lời đàm tiếu thị phi không căn cứ, tập trung hoàn thành mục tiêu cốt lõi với thái độ nhã nhặn hòa nhã.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：需于泥，致寇至。",
        "am_han_viet": "Cửu Tam: Nhu vu nê, trí khấu chí.",
        "dich_nghia": "Chờ đợi ở chỗ bùn lầy lún chân, chuốc giặc cướp kéo đến tấn công.",
        "tieu_tuong": "Tượng viết: Nhu vu nê, tai tại ngoại dã. Tự ngã trí khấu, kính thận bất bại dã.",
        "luan_giai": "Đứng ở vị trí chót nội quái quá sát vực hiểm, hành động bất cẩn để lộ sơ hở khiến kẻ xấu dòm ngó. Cần hết sức thận trọng đề phòng rủi ro.",
        "loi_khuyen": "Nhanh chóng rút khỏi những vị thế bất lợi và địa bàn phức tạp, bảo mật tuyệt đối các thông tin tài chính và hợp đồng nhạy cảm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：需于血，出自穴。",
        "am_han_viet": "Lục Tứ: Nhu vu huyết, xuất tự huyệt.",
        "dich_nghia": "Chờ đợi ở chốn đầu rơi máu chảy hiểm nguy cùng cực, nhưng biết thuận theo thời mà thoát ra khỏi hang sâu.",
        "tieu_tuong": "Tượng viết: Nhu vu huyết, thuận dĩ thính dã.",
        "luan_giai": "Rơi vào hiểm cảnh tổn thương, nhưng nhờ bản tính âm nhu biết phục tùng thuận thảo, không chống đối mù quáng nên thoát khỏi miệng cọp an toàn.",
        "loi_khuyen": "Trong tình thế hiểm nghèo, cần giữ thái độ mềm dẻo tránh đối đầu trực diện, tuân thủ chỉ đạo của cấp trên để tìm đường rút lui an toàn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：需于酒食，貞吉。",
        "am_han_viet": "Cửu Ngũ: Nhu vu tửu thực, trinh cát.",
        "dich_nghia": "Chờ đợi bên bàn tiệc rượu ngon món quý thịnh soạn, giữ đạo chính bền thì tốt lành lớn.",
        "tieu_tuong": "Tượng viết: Tửu thực trinh cát, dĩ trung chính dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Nhu, đắc trung đắc chính, thời cơ chín muồi, hưởng thụ thành quả tốt đẹp trong sự bình an và uy nghi của bậc lãnh tụ.",
        "loi_khuyen": "Tự tin tận hưởng thành quả xứng đáng sau thời gian dài kiên trì, chia sẻ niềm vui và lợi ích cùng các cộng sự thân tín.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：入于穴，有不速之客三人來，敬之終吉。",
        "am_han_viet": "Thượng Lục: Nhập vu huyệt, hữu bất tốc chi khách tam nhân lai, kính chi chung cát.",
        "dich_nghia": "Rơi vào trong hang sâu, bỗng có ba người khách không mời mà tự đến, biết cung kính tiếp đãi họ thì rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Bất tốc chi khách lai, kính chi chung cát. Tuy bất đương vị, vị đại thất dã.",
        "luan_giai": "Thời kỳ chờ đợi kết thúc, tình thế biến đổi bất ngờ với sự xuất hiện của những đối tác ngoài dự kiến. Cởi mở đón nhận và tôn trọng đối phương sẽ biến nguy thành phúc.",
        "loi_khuyen": "Chào đón những cơ hội và nhân vật mới mẻ xuất hiện bất ngờ bằng thái độ chân thành, quý nhân phù trợ sẽ giúp tháo gỡ bế tắc.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：需于郊，利用恆，無咎。",
        "am_han_viet": "Sơ Cửu: Nhu vu giao, lợi dụng hằng, vô cữu.",
        "dich_nghia": "Chờ đợi ở ngoài cánh đồng xa hiểm nạn, có lợi ở chỗ giữ lòng bền bỉ lâu dài, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Nhu vu giao, bất phạm nan hành dã. Lợi dụng hằng vô cữu, vị thất thường dã.",
        "luan_giai": "Ở xa nơi hiểm nguy, giữ vững nếp sống bình thản thường nhật, không vội vàng lao vào chỗ tranh chấp thì bảo toàn được sự an lạc.",
        "loi_khuyen": "Giữ khoảng cách an toàn với các điểm nóng xung đột, kiên nhẫn thực hiện công việc thường nhật một cách đều đặn và chuẩn mực.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：需于沙，小有言，終吉。",
        "am_han_viet": "Cửu Nhị: Nhu vu sa, tiểu hữu ngôn, chung cát.",
        "dich_nghia": "Chờ đợi ở bãi cát gần bờ sông, có chút lời qua tiếng lại điều tiếng nhỏ, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Nhu vu sa, diễn tại trung dã. Tuy tiểu hữu ngôn, dĩ cát chung dã.",
        "luan_giai": "Đã tiến gần đến mép nước hiểm trở, gặp chút dị nghị gièm pha nhưng đắc trung đức khoan dung, bình tĩnh ứng xử thì cuối cùng tai qua nạn khỏi.",
        "loi_khuyen": "Bỏ ngoài tai những lời đàm tiếu thị phi không căn cứ, tập trung hoàn thành mục tiêu cốt lõi với thái độ nhã nhặn hòa nhã.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：需于泥，致寇至。",
        "am_han_viet": "Cửu Tam: Nhu vu nê, trí khấu chí.",
        "dich_nghia": "Chờ đợi ở chỗ bùn lầy lún chân, chuốc giặc cướp kéo đến tấn công.",
        "tieu_tuong": "Tượng viết: Nhu vu nê, tai tại ngoại dã. Tự ngã trí khấu, kính thận bất bại dã.",
        "luan_giai": "Đứng ở vị trí chót nội quái quá sát vực hiểm, hành động bất cẩn để lộ sơ hở khiến kẻ xấu dòm ngó. Cần hết sức thận trọng đề phòng rủi ro.",
        "loi_khuyen": "Nhanh chóng rút khỏi những vị thế bất lợi và địa bàn phức tạp, bảo mật tuyệt đối các thông tin tài chính và hợp đồng nhạy cảm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：需于血，出自穴。",
        "am_han_viet": "Lục Tứ: Nhu vu huyết, xuất tự huyệt.",
        "dich_nghia": "Chờ đợi ở chốn đầu rơi máu chảy hiểm nguy cùng cực, nhưng biết thuận theo thời mà thoát ra khỏi hang sâu.",
        "tieu_tuong": "Tượng viết: Nhu vu huyết, thuận dĩ thính dã.",
        "luan_giai": "Rơi vào hiểm cảnh tổn thương, nhưng nhờ bản tính âm nhu biết phục tùng thuận thảo, không chống đối mù quáng nên thoát khỏi miệng cọp an toàn.",
        "loi_khuyen": "Trong tình thế hiểm nghèo, cần giữ thái độ mềm dẻo tránh đối đầu trực diện, tuân thủ chỉ đạo của cấp trên để tìm đường rút lui an toàn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：需于酒食，貞吉。",
        "am_han_viet": "Cửu Ngũ: Nhu vu tửu thực, trinh cát.",
        "dich_nghia": "Chờ đợi bên bàn tiệc rượu ngon món quý thịnh soạn, giữ đạo chính bền thì tốt lành lớn.",
        "tieu_tuong": "Tượng viết: Tửu thực trinh cát, dĩ trung chính dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Nhu, đắc trung đắc chính, thời cơ chín muồi, hưởng thụ thành quả tốt đẹp trong sự bình an và uy nghi của bậc lãnh tụ.",
        "loi_khuyen": "Tự tin tận hưởng thành quả xứng đáng sau thời gian dài kiên trì, chia sẻ niềm vui và lợi ích cùng các cộng sự thân tín.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：入于穴，有不速之客三人來，敬之終吉。",
        "am_han_viet": "Thượng Lục: Nhập vu huyệt, hữu bất tốc chi khách tam nhân lai, kính chi chung cát.",
        "dich_nghia": "Rơi vào trong hang sâu, bỗng có ba người khách không mời mà tự đến, biết cung kính tiếp đãi họ thì rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Bất tốc chi khách lai, kính chi chung cát. Tuy bất đương vị, vị đại thất dã.",
        "luan_giai": "Thời kỳ chờ đợi kết thúc, tình thế biến đổi bất ngờ với sự xuất hiện của những đối tác ngoài dự kiến. Cởi mở đón nhận và tôn trọng đối phương sẽ biến nguy thành phúc.",
        "loi_khuyen": "Chào đón những cơ hội và nhân vật mới mẻ xuất hiện bất ngờ bằng thái độ chân thành, quý nhân phù trợ sẽ giúp tháo gỡ bế tắc.",
        "cat_hung": "Cát"
      }
    ]
  },
  "6": {
    "id": 6,
    "code": "010111",
    "name": "Thiên Thủy Tụng",
    "alias": "Thiên Thủy Tụng",
    "chinese": "訟",
    "pinyin": "Sòng",
    "short_meaning": "Tranh chấp kiện tụng, bất hòa bất đồng, nên dĩ hòa vi quý",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 3.5,
    "score": 3.5,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "訟：有孚，窒惕，中吉，終凶。利見大人，不利涉大川。",
      "am_han_viet": "Tụng: Hữu phu, trất dịch, trung cát, chung hung. Lợi kiến đại nhân, bất lợi thiệp đại xuyên.",
      "dich_nghia": "Quẻ Tụng có lòng chí thành mà bị ngăn trở nghẽn tắc sinh lo sợ, dừng lại ở giữa chừng thì tốt, theo đuổi kiện tụng đến cùng thì hung hiểm. Có lợi khi yết kiến bậc đại nhân công minh, không có lợi cho việc lội qua sông lớn.",
      "thoan_truyen": "Thoán viết: Tụng, thượng cương hạ hiểm, hiểm nhi kiện, tụng. Tụng hữu phu trất dịch trung cát, cương lai nhi đắc trung dã. Chung hung, tụng bất khả thành dã. Lợi kiến đại nhân, thượng trung chính dã. Bất lợi thiệp đại xuyên, nhập vu uyên dã."
    },
    "thuan_tu": "Quẻ Tụng có lòng chí thành mà bị ngăn trở nghẽn tắc sinh lo sợ, dừng lại ở giữa chừng thì tốt, theo đuổi kiện tụng đến cùng thì hung hiểm. Có lợi khi yết kiến bậc đại nhân công minh, không có lợi cho việc lội qua sông lớn.",
    "thuan_truyen": "Thoán viết: Tụng, thượng cương hạ hiểm, hiểm nhi kiện, tụng. Tụng hữu phu trất dịch trung cát, cương lai nhi đắc trung dã. Chung hung, tụng bất khả thành dã. Lợi kiến đại nhân, thượng trung chính dã. Bất lợi thiệp đại xuyên, nhập vu uyên dã.",
    "dai_tuong": "Tượng viết: Thiên dữ thủy vi hành, tụng, quân tử dĩ tác sự mưu thủy. (Trời đi lên mà nước chảy xuống dưới trái chiều nhau là quẻ Tụng, người quân tử noi theo đó mà khi làm việc phải lo toan tính toán kỹ lưỡng ngay từ lúc bắt đầu).",
    "ung_dung": {
      "tong_quat": "Thời vận tranh chấp, mâu thuẫn bất hòa bùng nổ do đôi bên có mục tiêu và hướng đi trái ngược nhau. Tuyệt đối không nên hiếu thắng đẩy sự việc ra tòa án hay đối đầu kịch liệt; nên tìm trung gian hòa giải.",
      "su_nghiep": "Nội bộ công ty dễ nảy sinh chia rẽ, bất đồng quan điểm giữa các cổ đông hoặc phòng ban. Cần minh bạch hóa các quy trình làm việc, tôn trọng hợp đồng và lấy thỏa hiệp làm trọng.",
      "tai_chinh": "Nguy cơ vướng vào tranh chấp tài sản, công nợ khó đòi hoặc khiếu nại thương mại. Nên giải quyết thông qua thương lượng hòa giải, chấp nhận chịu thiệt một phần để tránh tổn thất án phí nặng nề.",
      "tinh_cam": "Vợ chồng hoặc người yêu nảy sinh tranh cãi gay gắt do cái tôi quá lớn. Cần hạ bớt sự tự ái, lắng nghe thấu đáo để tìm tiếng nói chung thay vì cố chứng minh mình đúng.",
      "thoi_van": "Tâm lý ức chế, bức xúc do ấm ức tranh chấp dẫn đến mất ngủ suy nhược thần kinh. Nên buông bỏ hận thù, tịnh tâm thiền định để phục hồi thể chất và tinh thần."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận tranh chấp, mâu thuẫn bất hòa bùng nổ do đôi bên có mục tiêu và hướng đi trái ngược nhau. Tuyệt đối không nên hiếu thắng đẩy sự việc ra tòa án hay đối đầu kịch liệt; nên tìm trung gian hòa giải.",
      "su_nghiep": "Nội bộ công ty dễ nảy sinh chia rẽ, bất đồng quan điểm giữa các cổ đông hoặc phòng ban. Cần minh bạch hóa các quy trình làm việc, tôn trọng hợp đồng và lấy thỏa hiệp làm trọng.",
      "tai_chinh": "Nguy cơ vướng vào tranh chấp tài sản, công nợ khó đòi hoặc khiếu nại thương mại. Nên giải quyết thông qua thương lượng hòa giải, chấp nhận chịu thiệt một phần để tránh tổn thất án phí nặng nề.",
      "tinh_cam": "Vợ chồng hoặc người yêu nảy sinh tranh cãi gay gắt do cái tôi quá lớn. Cần hạ bớt sự tự ái, lắng nghe thấu đáo để tìm tiếng nói chung thay vì cố chứng minh mình đúng.",
      "thoi_van": "Tâm lý ức chế, bức xúc do ấm ức tranh chấp dẫn đến mất ngủ suy nhược thần kinh. Nên buông bỏ hận thù, tịnh tâm thiền định để phục hồi thể chất và tinh thần."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：不永所事，小有言，終吉。",
        "am_han_viet": "Sơ Lục: Bất vĩnh sở sự, tiểu hữu ngôn, chung cát.",
        "dich_nghia": "Không kéo dài sự việc tranh cãi, dù có chút điều qua tiếng lại nhỏ nhặt, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Bất vĩnh sở sự, tụng bất khả trường dã. Tuy tiểu hữu ngôn, kỳ biện minh dã.",
        "luan_giai": "Ở đầu mối tranh chấp, biết kìm hãm cái tôi không để mâu thuẫn leo thang. Chấp nhận chịu thiệt đôi chút để dập tắt ngọn lửa tranh tụng ngay từ trong trứng nước.",
        "loi_khuyen": "Chủ động nhượng bộ giải quyết êm thấm các bất đồng nhỏ, không để sự việc kéo dài làm tổn hao thời gian và năng lượng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：不克訟，歸而逋，其邑人三百戶無眚。",
        "am_han_viet": "Cửu Nhị: Bất khắc tụng, quy nhi bô, kỳ ấp nhân tam bách hộ vô sảnh.",
        "dich_nghia": "Tranh kiện không thắng nổi, quay về lẩn tránh ẩn dật, người trong ấp ba trăm hộ không phải chịu tai ương vạ lây.",
        "tieu_tuong": "Tượng viết: Bất khắc tụng, quy bô thoán dã. Tự hạ tụng thượng, hoạn chí quy dã.",
        "luan_giai": "Thế lực yếu hơn đối phương mà cố tình tranh tụng chỉ chuốc lấy thất bại. Biết sức mình rút lui ẩn náu kịp thời là cách tốt nhất để bảo toàn lực lượng và tránh họa cho người thân.",
        "loi_khuyen": "Dừng ngay các cuộc đối đầu không cân sức, rút lui bảo toàn vốn liếng và uy tín, tránh làm liên lụy đến gia đình và cộng sự.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：食舊德，貞厲，終吉。或從王事，無成。",
        "am_han_viet": "Lục Tam: Thực cựu đức, trinh lệ, chung cát. Hoặc tòng vương sự, vô thành.",
        "dich_nghia": "Ăn lộc phúc đức cũ của tổ tiên để lại, giữ đạo chính bền dẫu gặp nguy hiểm nhưng rốt cuộc tốt lành. Hoặc theo phụng sự việc vua chúa, không màng thành quả vinh hoa riêng tư.",
        "tieu_tuong": "Tượng viết: Thực cựu đức, tòng thượng cát dã.",
        "luan_giai": "An phận thủ thường, dựa vào nền tảng đạo đức và phúc ấm truyền thống để sống, không tranh công đoạt lợi với đời thì tránh xa vòng xoáy kiện tụng thị phi.",
        "loi_khuyen": "Giữ vững bổn phận và thành quả hiện có, không tham lam danh vọng hão huyền, tận tụy cống hiến cho tập thể mà không đòi hỏi đãi ngộ riêng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：不克訟，復即命渝，安貞吉。",
        "am_han_viet": "Cửu Tứ: Bất khắc tụng, phục tức mệnh du, an trinh cát.",
        "dich_nghia": "Tranh kiện không thắng nổi, quay trở về phục tùng mệnh trời sửa đổi tâm tính, an lòng giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Phục tức mệnh du, an trinh bất thất dã.",
        "luan_giai": "Cương cường nhưng ở ngôi âm, nhận ra lẽ phải trái và quy luật tất yếu. Kịp thời thức tỉnh, từ bỏ ý định kiện tụng, đổi giận làm vui, hòa hợp với xung quanh.",
        "loi_khuyen": "Dũng cảm thừa nhận sai sót, chủ động rút đơn khiếu nại, hòa giải chân thành với đối tác để cùng nhau kiến tạo tương lai mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：訟，元吉。",
        "am_han_viet": "Cửu Ngũ: Tụng, nguyên cát.",
        "dich_nghia": "Đứng ra phân xử việc tranh tụng, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Tụng nguyên cát, dĩ trung chính dã.",
        "luan_giai": "Ở ngôi vị chí tôn trung chính của quẻ Tụng, đóng vai trò quan tòa công minh chính trực, phân xử công bằng thấu tình đạt lý, đem lại sự an hòa cho muôn dân.",
        "loi_khuyen": "Hành xử công tâm vô tư, dựa trên chứng cứ và lẽ phải để giải quyết tranh chấp, giữ vững chữ tín và uy tín của người đứng đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：或錫之鞶帶，終朝三褫之。",
        "am_han_viet": "Thượng Cửu: Hoặc tích chi bàn đái, chung triêu tam sỉ chi.",
        "dich_nghia": "Có kẻ nhờ kiện tụng thắng mà được ban thưởng đai da quan chức, nhưng trong một buổi sáng bị tước đoạt tới ba lần.",
        "tieu_tuong": "Tượng viết: Dĩ tụng thụ phục, diệc bất túc kính dã.",
        "luan_giai": "Hiếu thắng tranh kiện đến cùng, dù có thắng lợi giành được danh lợi nhất thời cũng mang tiếng xấu muôn đời, vinh quang mong manh chẳng bền, chuốc lấy nhục nhã.",
        "loi_khuyen": "Tuyệt đối không dùng thủ đoạn kiện tụng để trục lợi hoặc hạ bệ người khác; thắng lợi bất chính sẽ nhanh chóng biến thành tai họa sỉ nhục.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：不永所事，小有言，終吉。",
        "am_han_viet": "Sơ Lục: Bất vĩnh sở sự, tiểu hữu ngôn, chung cát.",
        "dich_nghia": "Không kéo dài sự việc tranh cãi, dù có chút điều qua tiếng lại nhỏ nhặt, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Bất vĩnh sở sự, tụng bất khả trường dã. Tuy tiểu hữu ngôn, kỳ biện minh dã.",
        "luan_giai": "Ở đầu mối tranh chấp, biết kìm hãm cái tôi không để mâu thuẫn leo thang. Chấp nhận chịu thiệt đôi chút để dập tắt ngọn lửa tranh tụng ngay từ trong trứng nước.",
        "loi_khuyen": "Chủ động nhượng bộ giải quyết êm thấm các bất đồng nhỏ, không để sự việc kéo dài làm tổn hao thời gian và năng lượng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：不克訟，歸而逋，其邑人三百戶無眚。",
        "am_han_viet": "Cửu Nhị: Bất khắc tụng, quy nhi bô, kỳ ấp nhân tam bách hộ vô sảnh.",
        "dich_nghia": "Tranh kiện không thắng nổi, quay về lẩn tránh ẩn dật, người trong ấp ba trăm hộ không phải chịu tai ương vạ lây.",
        "tieu_tuong": "Tượng viết: Bất khắc tụng, quy bô thoán dã. Tự hạ tụng thượng, hoạn chí quy dã.",
        "luan_giai": "Thế lực yếu hơn đối phương mà cố tình tranh tụng chỉ chuốc lấy thất bại. Biết sức mình rút lui ẩn náu kịp thời là cách tốt nhất để bảo toàn lực lượng và tránh họa cho người thân.",
        "loi_khuyen": "Dừng ngay các cuộc đối đầu không cân sức, rút lui bảo toàn vốn liếng và uy tín, tránh làm liên lụy đến gia đình và cộng sự.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：食舊德，貞厲，終吉。或從王事，無成。",
        "am_han_viet": "Lục Tam: Thực cựu đức, trinh lệ, chung cát. Hoặc tòng vương sự, vô thành.",
        "dich_nghia": "Ăn lộc phúc đức cũ của tổ tiên để lại, giữ đạo chính bền dẫu gặp nguy hiểm nhưng rốt cuộc tốt lành. Hoặc theo phụng sự việc vua chúa, không màng thành quả vinh hoa riêng tư.",
        "tieu_tuong": "Tượng viết: Thực cựu đức, tòng thượng cát dã.",
        "luan_giai": "An phận thủ thường, dựa vào nền tảng đạo đức và phúc ấm truyền thống để sống, không tranh công đoạt lợi với đời thì tránh xa vòng xoáy kiện tụng thị phi.",
        "loi_khuyen": "Giữ vững bổn phận và thành quả hiện có, không tham lam danh vọng hão huyền, tận tụy cống hiến cho tập thể mà không đòi hỏi đãi ngộ riêng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：不克訟，復即命渝，安貞吉。",
        "am_han_viet": "Cửu Tứ: Bất khắc tụng, phục tức mệnh du, an trinh cát.",
        "dich_nghia": "Tranh kiện không thắng nổi, quay trở về phục tùng mệnh trời sửa đổi tâm tính, an lòng giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Phục tức mệnh du, an trinh bất thất dã.",
        "luan_giai": "Cương cường nhưng ở ngôi âm, nhận ra lẽ phải trái và quy luật tất yếu. Kịp thời thức tỉnh, từ bỏ ý định kiện tụng, đổi giận làm vui, hòa hợp với xung quanh.",
        "loi_khuyen": "Dũng cảm thừa nhận sai sót, chủ động rút đơn khiếu nại, hòa giải chân thành với đối tác để cùng nhau kiến tạo tương lai mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：訟，元吉。",
        "am_han_viet": "Cửu Ngũ: Tụng, nguyên cát.",
        "dich_nghia": "Đứng ra phân xử việc tranh tụng, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Tụng nguyên cát, dĩ trung chính dã.",
        "luan_giai": "Ở ngôi vị chí tôn trung chính của quẻ Tụng, đóng vai trò quan tòa công minh chính trực, phân xử công bằng thấu tình đạt lý, đem lại sự an hòa cho muôn dân.",
        "loi_khuyen": "Hành xử công tâm vô tư, dựa trên chứng cứ và lẽ phải để giải quyết tranh chấp, giữ vững chữ tín và uy tín của người đứng đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：或錫之鞶帶，終朝三褫之。",
        "am_han_viet": "Thượng Cửu: Hoặc tích chi bàn đái, chung triêu tam sỉ chi.",
        "dich_nghia": "Có kẻ nhờ kiện tụng thắng mà được ban thưởng đai da quan chức, nhưng trong một buổi sáng bị tước đoạt tới ba lần.",
        "tieu_tuong": "Tượng viết: Dĩ tụng thụ phục, diệc bất túc kính dã.",
        "luan_giai": "Hiếu thắng tranh kiện đến cùng, dù có thắng lợi giành được danh lợi nhất thời cũng mang tiếng xấu muôn đời, vinh quang mong manh chẳng bền, chuốc lấy nhục nhã.",
        "loi_khuyen": "Tuyệt đối không dùng thủ đoạn kiện tụng để trục lợi hoặc hạ bệ người khác; thắng lợi bất chính sẽ nhanh chóng biến thành tai họa sỉ nhục.",
        "cat_hung": "Hung"
      }
    ]
  },
  "7": {
    "id": 7,
    "code": "010000",
    "name": "Địa Thủy Sư",
    "alias": "Địa Thủy Sư",
    "chinese": "師",
    "pinyin": "Shī",
    "short_meaning": "Kỷ luật quân đội, lãnh đạo chính nghĩa, thống nhất ý chí",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.0,
    "score": 8.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "師：貞，丈人吉，無咎。",
      "am_han_viet": "Sư: Trinh, trượng nhân cát, vô cữu.",
      "dich_nghia": "Quẻ Sư giữ đạo chính bền, bậc lão thành từng trải cầm quân thì tốt lành, không có lỗi lầm.",
      "thoan_truyen": "Thoán viết: Sư, chúng dã. Trinh, chính dã. Năng dĩ chúng chính, khả dĩ vương hĩ. Cương trung nhi ứng, hành hiểm nhi thuận, thử dĩ độc thiên hạ nhi dân tòng chi, cát hựu hà cữu hĩ."
    },
    "thuan_tu": "Quẻ Sư giữ đạo chính bền, bậc lão thành từng trải cầm quân thì tốt lành, không có lỗi lầm.",
    "thuan_truyen": "Thoán viết: Sư, chúng dã. Trinh, chính dã. Năng dĩ chúng chính, khả dĩ vương hĩ. Cương trung nhi ứng, hành hiểm nhi thuận, thử dĩ độc thiên hạ nhi dân tòng chi, cát hựu hà cữu hĩ.",
    "dai_tuong": "Tượng viết: Địa trung hữu thủy, sư, quân tử dĩ dung dân súc chúng. (Trong lòng đất có chứa nguồn nước là quẻ Sư, người quân tử noi theo đó mà bao dung nuôi dưỡng muôn dân và tập hợp che chở quần chúng).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Sư tượng trưng cho việc tập hợp lực lượng, thiết lập kỷ luật thép và tiến hành chiến dịch lớn vì mục đích chính nghĩa. Cần trao quyền cho người chỉ huy tài đức để thống nhất ý chí toàn quân.",
      "su_nghiep": "Doanh nghiệp bước vào giai đoạn mở rộng thị trường hoặc tái cấu trúc quy mô lớn. Cần siết chặt kỷ luật tổ chức, phân công trách nhiệm rõ ràng và khen thưởng xử phạt nghiêm minh.",
      "tai_chinh": "Chiến lược huy động và sử dụng vốn tập trung, tránh phân tán nguồn lực vào các dự án phụ. Chi tiêu quân sự cần có kế hoạch dự phòng rủi ro chặt chẽ để duy trì sức chiến đấu lâu dài.",
      "tinh_cam": "Tình cảm cần sự tôn trọng nguyên tắc và cam kết nghiêm túc từ cả hai phía. Tránh sự nuông chiều tùy tiện; xây dựng gia phong nền nếp gia đình là gốc rễ của hạnh phúc bền lâu.",
      "thoi_van": "Cơ thể cần rèn luyện thể lực theo chế độ kỷ luật quân ngũ, ăn ngủ đúng giờ và tăng cường vận động. Tinh thần thép sẽ giúp vượt qua mọi áp lực thử thách khắc nghiệt."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Sư tượng trưng cho việc tập hợp lực lượng, thiết lập kỷ luật thép và tiến hành chiến dịch lớn vì mục đích chính nghĩa. Cần trao quyền cho người chỉ huy tài đức để thống nhất ý chí toàn quân.",
      "su_nghiep": "Doanh nghiệp bước vào giai đoạn mở rộng thị trường hoặc tái cấu trúc quy mô lớn. Cần siết chặt kỷ luật tổ chức, phân công trách nhiệm rõ ràng và khen thưởng xử phạt nghiêm minh.",
      "tai_chinh": "Chiến lược huy động và sử dụng vốn tập trung, tránh phân tán nguồn lực vào các dự án phụ. Chi tiêu quân sự cần có kế hoạch dự phòng rủi ro chặt chẽ để duy trì sức chiến đấu lâu dài.",
      "tinh_cam": "Tình cảm cần sự tôn trọng nguyên tắc và cam kết nghiêm túc từ cả hai phía. Tránh sự nuông chiều tùy tiện; xây dựng gia phong nền nếp gia đình là gốc rễ của hạnh phúc bền lâu.",
      "thoi_van": "Cơ thể cần rèn luyện thể lực theo chế độ kỷ luật quân ngũ, ăn ngủ đúng giờ và tăng cường vận động. Tinh thần thép sẽ giúp vượt qua mọi áp lực thử thách khắc nghiệt."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：師出以律，否臧凶。",
        "am_han_viet": "Sơ Lục: Sư xuất dĩ luật, phỉ tang hung.",
        "dich_nghia": "Quân đội xuất chinh phải lấy kỷ luật nghiêm minh làm đầu, nếu không giữ kỷ luật dẫu có lòng tốt cũng gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Sư xuất dĩ luật, thất luật hung dã.",
        "luan_giai": "Bắt đầu chiến dịch mà kỷ cương lỏng lẻo tất dẫn tới đại bại. Kỷ luật là sinh mệnh của tập thể, là điều kiện tiên quyết bảo đảm thắng lợi.",
        "loi_khuyen": "Ban hành quy chế và tiêu chuẩn vận hành rõ ràng trước khi triển khai công việc, tuyệt đối không nhân nhượng cho các hành vi vô kỷ luật.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：在師中，吉，無咎，王三錫命。",
        "am_han_viet": "Cửu Nhị: Tại sư trung, cát, vô cữu, vương tam tích mệnh.",
        "dich_nghia": "Ở giữa ba quân nắm giữ quyền chỉ huy, tốt lành, không có lỗi, được nhà vua ba lần ban thưởng ân mệnh trao trọng trách.",
        "tieu_tuong": "Tượng viết: Tại sư trung cát, thừa thiên sủng dã. Vương tam tích mệnh, hoài vạn bang dã.",
        "luan_giai": "Vị tướng tài ba duy nhất ở nội quái đắc trung đắc ứng, được tướng sĩ hết lòng phục tùng và quân vương tin cậy tuyệt đối, lập nên chiến công hiển hách.",
        "loi_khuyen": "Tự tin gánh vác trách nhiệm chỉ huy, đồng cam cộng khổ cùng cấp dưới, tận tâm cống hiến vì mục tiêu chung của tổ chức.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：師或輿尸，凶。",
        "am_han_viet": "Lục Tam: Sư hoặc dư thi, hung.",
        "dich_nghia": "Quân đội chở xác chết về nước, đại bại hung hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Sư hoặc dư thi, đại vô công dã.",
        "luan_giai": "Tài mọn chí lớn, bất tài vô tướng lại tranh quyền chỉ huy, hành động hấp tấp dẫn đến tổn thất xương máu của ba quân tướng sĩ.",
        "loi_khuyen": "Biết rõ giới hạn năng lực của bản thân, không tranh giành quyền lãnh đạo khi chưa đủ tài đức, tránh gây tai họa cho tập thể.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：師左次，無咎。",
        "am_han_viet": "Lục Tứ: Sư tả thứ, vô cữu.",
        "dich_nghia": "Quân đội tạm thời rút lui về phía sau đóng quân giữ thế thủ, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tả thứ vô cữu, vị thất thường dã.",
        "luan_giai": "Thấy thế giặc mạnh biết tạm thời lui binh bảo toàn lực lượng, chờ đợi thời cơ thuận lợi phản công. Rút lui có trật tự là biểu hiện của mưu lược quân sự sáng suốt.",
        "loi_khuyen": "Chủ động tạm hoãn kế hoạch khi gặp trở ngại bất lợi, bảo toàn nguồn lực và tái cơ cấu đội ngũ để chuẩn bị cho đợt bứt phá tiếp theo.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：田有禽，利執言，無咎。長子帥師，弟子輿尸，貞凶。",
        "am_han_viet": "Lục Ngũ: Điền hữu cầm, lợi chấp ngôn, vô cữu. Trưởng tử suất sư, đệ tử dư thi, trinh hung.",
        "dich_nghia": "Ruộng có muông thú phá hoại mùa màng, có lợi cho việc bắt giặc bảo vệ dân, không có lỗi. Giao cho người con trưởng tài đức thống lĩnh ba quân thì thắng, nếu để con thứ kém cỏi tham gia chỉ huy ắt chở xác chết về, dẫu danh nghĩa chính đáng cũng hung.",
        "tieu_tuong": "Tượng viết: Trưởng tử suất sư, dĩ trung hành dã. Đệ tử dư thi, sử bất đương dã.",
        "luan_giai": "Quân vương xuất binh vì việc chính nghĩa trừ hại cho dân, nhưng phải dùng đúng tướng tài; nếu để người bất tài xen vào quyền chỉ huy sẽ làm hỏng đại sự.",
        "loi_khuyen": "Trao toàn quyền quyết định chuyên môn cho người có năng lực cao nhất, tránh sự can thiệp của những kẻ thiếu kinh nghiệm vào việc điều hành.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：大君有命，開國承家，小人勿用。",
        "am_han_viet": "Thượng Lục: Đại quân hữu mệnh, khai quốc thừa gia, tiểu nhân vật dụng.",
        "dich_nghia": "Đấng minh quân ban bố sắc lệnh luận công ban thưởng, phong đất lập nước truyền đời phong ấp, đối với kẻ tiểu nhân chỉ thưởng tiền của chứ chớ trao quyền hành.",
        "tieu_tuong": "Tượng viết: Đại quân hữu mệnh, dĩ chính công dã. Tiểu nhân vật dụng, tất loạn bang dã.",
        "luan_giai": "Chiến dịch toàn thắng kết thúc đại nghiệp, thưởng phạt phân minh. Kẻ tiểu nhân có thể có chút công lao nhưng bản tính tham lam, trao quyền bính vào tay họ ắt sinh loạn lạc.",
        "loi_khuyen": "Thưởng phạt công bằng sau khi hoàn thành dự án, nhưng việc bổ nhiệm nhân sự chủ chốt phải dựa trên phẩm đức liêm chính chứ không chỉ dựa vào thành tích nhất thời.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：師出以律，否臧凶。",
        "am_han_viet": "Sơ Lục: Sư xuất dĩ luật, phỉ tang hung.",
        "dich_nghia": "Quân đội xuất chinh phải lấy kỷ luật nghiêm minh làm đầu, nếu không giữ kỷ luật dẫu có lòng tốt cũng gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Sư xuất dĩ luật, thất luật hung dã.",
        "luan_giai": "Bắt đầu chiến dịch mà kỷ cương lỏng lẻo tất dẫn tới đại bại. Kỷ luật là sinh mệnh của tập thể, là điều kiện tiên quyết bảo đảm thắng lợi.",
        "loi_khuyen": "Ban hành quy chế và tiêu chuẩn vận hành rõ ràng trước khi triển khai công việc, tuyệt đối không nhân nhượng cho các hành vi vô kỷ luật.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：在師中，吉，無咎，王三錫命。",
        "am_han_viet": "Cửu Nhị: Tại sư trung, cát, vô cữu, vương tam tích mệnh.",
        "dich_nghia": "Ở giữa ba quân nắm giữ quyền chỉ huy, tốt lành, không có lỗi, được nhà vua ba lần ban thưởng ân mệnh trao trọng trách.",
        "tieu_tuong": "Tượng viết: Tại sư trung cát, thừa thiên sủng dã. Vương tam tích mệnh, hoài vạn bang dã.",
        "luan_giai": "Vị tướng tài ba duy nhất ở nội quái đắc trung đắc ứng, được tướng sĩ hết lòng phục tùng và quân vương tin cậy tuyệt đối, lập nên chiến công hiển hách.",
        "loi_khuyen": "Tự tin gánh vác trách nhiệm chỉ huy, đồng cam cộng khổ cùng cấp dưới, tận tâm cống hiến vì mục tiêu chung của tổ chức.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：師或輿尸，凶。",
        "am_han_viet": "Lục Tam: Sư hoặc dư thi, hung.",
        "dich_nghia": "Quân đội chở xác chết về nước, đại bại hung hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Sư hoặc dư thi, đại vô công dã.",
        "luan_giai": "Tài mọn chí lớn, bất tài vô tướng lại tranh quyền chỉ huy, hành động hấp tấp dẫn đến tổn thất xương máu của ba quân tướng sĩ.",
        "loi_khuyen": "Biết rõ giới hạn năng lực của bản thân, không tranh giành quyền lãnh đạo khi chưa đủ tài đức, tránh gây tai họa cho tập thể.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：師左次，無咎。",
        "am_han_viet": "Lục Tứ: Sư tả thứ, vô cữu.",
        "dich_nghia": "Quân đội tạm thời rút lui về phía sau đóng quân giữ thế thủ, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tả thứ vô cữu, vị thất thường dã.",
        "luan_giai": "Thấy thế giặc mạnh biết tạm thời lui binh bảo toàn lực lượng, chờ đợi thời cơ thuận lợi phản công. Rút lui có trật tự là biểu hiện của mưu lược quân sự sáng suốt.",
        "loi_khuyen": "Chủ động tạm hoãn kế hoạch khi gặp trở ngại bất lợi, bảo toàn nguồn lực và tái cơ cấu đội ngũ để chuẩn bị cho đợt bứt phá tiếp theo.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：田有禽，利執言，無咎。長子帥師，弟子輿尸，貞凶。",
        "am_han_viet": "Lục Ngũ: Điền hữu cầm, lợi chấp ngôn, vô cữu. Trưởng tử suất sư, đệ tử dư thi, trinh hung.",
        "dich_nghia": "Ruộng có muông thú phá hoại mùa màng, có lợi cho việc bắt giặc bảo vệ dân, không có lỗi. Giao cho người con trưởng tài đức thống lĩnh ba quân thì thắng, nếu để con thứ kém cỏi tham gia chỉ huy ắt chở xác chết về, dẫu danh nghĩa chính đáng cũng hung.",
        "tieu_tuong": "Tượng viết: Trưởng tử suất sư, dĩ trung hành dã. Đệ tử dư thi, sử bất đương dã.",
        "luan_giai": "Quân vương xuất binh vì việc chính nghĩa trừ hại cho dân, nhưng phải dùng đúng tướng tài; nếu để người bất tài xen vào quyền chỉ huy sẽ làm hỏng đại sự.",
        "loi_khuyen": "Trao toàn quyền quyết định chuyên môn cho người có năng lực cao nhất, tránh sự can thiệp của những kẻ thiếu kinh nghiệm vào việc điều hành.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：大君有命，開國承家，小人勿用。",
        "am_han_viet": "Thượng Lục: Đại quân hữu mệnh, khai quốc thừa gia, tiểu nhân vật dụng.",
        "dich_nghia": "Đấng minh quân ban bố sắc lệnh luận công ban thưởng, phong đất lập nước truyền đời phong ấp, đối với kẻ tiểu nhân chỉ thưởng tiền của chứ chớ trao quyền hành.",
        "tieu_tuong": "Tượng viết: Đại quân hữu mệnh, dĩ chính công dã. Tiểu nhân vật dụng, tất loạn bang dã.",
        "luan_giai": "Chiến dịch toàn thắng kết thúc đại nghiệp, thưởng phạt phân minh. Kẻ tiểu nhân có thể có chút công lao nhưng bản tính tham lam, trao quyền bính vào tay họ ắt sinh loạn lạc.",
        "loi_khuyen": "Thưởng phạt công bằng sau khi hoàn thành dự án, nhưng việc bổ nhiệm nhân sự chủ chốt phải dựa trên phẩm đức liêm chính chứ không chỉ dựa vào thành tích nhất thời.",
        "cat_hung": "Cát"
      }
    ]
  },
  "8": {
    "id": 8,
    "code": "000010",
    "name": "Thủy Địa Tỷ",
    "alias": "Thủy Địa Tỷ",
    "chinese": "比",
    "pinyin": "Bǐ",
    "short_meaning": "Thân ái gắn kết, tìm người đồng tâm tương trợ, đại cát",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 9.2,
    "score": 9.2,
    "cat_hung": "Đại Cát",
    "thoan_tu": {
      "han": "比：吉。原筮，元永貞，無咎。不寧方來，後夫凶。",
      "am_han_viet": "Tỷ: Cát. Nguyên phệ, nguyên vĩnh trinh, vô cữu. Bất ninh phương lai, hậu phu hung.",
      "dich_nghia": "Quẻ Tỷ tốt lành. Tìm hiểu lại từ đầu xem có đủ đức cả bền vững chính trực thì không có lỗi. Kẻ bất an chưa yên ổn khắp nơi tìm về quy phục nương tựa, kẻ đến sau chậm trễ ắt gặp hung.",
      "thoan_truyen": "Thoán viết: Tỷ, cát dã, tỷ phụ dã, hạ thuận tòng dã. Nguyên phệ, nguyên vĩnh trinh vô cữu, dĩ cương trung dã. Bất ninh phương lai, thượng hạ ứng dã. Hậu phu hung, kỳ đạo cùng dã."
    },
    "thuan_tu": "Quẻ Tỷ tốt lành. Tìm hiểu lại từ đầu xem có đủ đức cả bền vững chính trực thì không có lỗi. Kẻ bất an chưa yên ổn khắp nơi tìm về quy phục nương tựa, kẻ đến sau chậm trễ ắt gặp hung.",
    "thuan_truyen": "Thoán viết: Tỷ, cát dã, tỷ phụ dã, hạ thuận tòng dã. Nguyên phệ, nguyên vĩnh trinh vô cữu, dĩ cương trung dã. Bất ninh phương lai, thượng hạ ứng dã. Hậu phu hung, kỳ đạo cùng dã.",
    "dai_tuong": "Tượng viết: Địa thượng hữu thủy, tỷ, tiên vương dĩ kiến vạn quốc, thân chư hầu. (Trên mặt đất có nước thấm nhuần là quẻ Tỷ, các bậc tiên vương noi theo đó mà kiến lập muôn nước và kết thân ái với các chư hầu).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tỷ tượng trưng cho sự gắn kết mật thiết, tương thân tương ái như nước thấm sâu vào lòng đất. Cần chủ động tìm kiếm liên minh, kết bạn đồng tâm và xây dựng mạng lưới quan hệ bền chặt.",
      "su_nghiep": "Hợp tác kinh doanh đại thành công, tìm được đối tác chiến lược cùng chí hướng và sự hỗ trợ mạnh mẽ từ cộng đồng. Uy tín cá nhân được củng cố vững chắc.",
      "tai_chinh": "Liên doanh liên kết tài chính mang lại lợi nhuận cao, đôi bên cùng có lợi (win-win). Minh bạch sổ sách và phân chia quyền lợi sòng phẳng sẽ giúp duy trì nguồn thu ổn định.",
      "tinh_cam": "Tình duyên thắm thiết mặn nồng, tâm đầu ý hợp như cá với nước. Hôn nhân hòa hợp, gia đình gắn kết keo sơn, người độc thân sớm tìm được ý trung nhân lý tưởng.",
      "thoi_van": "Tâm hồn vui tươi thanh thản, nhân duyên tốt đẹp, đi đâu cũng được quý nhân yêu mến giúp đỡ. Sức khỏe dồi dào, tràn đầy năng lượng tích cực."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tỷ tượng trưng cho sự gắn kết mật thiết, tương thân tương ái như nước thấm sâu vào lòng đất. Cần chủ động tìm kiếm liên minh, kết bạn đồng tâm và xây dựng mạng lưới quan hệ bền chặt.",
      "su_nghiep": "Hợp tác kinh doanh đại thành công, tìm được đối tác chiến lược cùng chí hướng và sự hỗ trợ mạnh mẽ từ cộng đồng. Uy tín cá nhân được củng cố vững chắc.",
      "tai_chinh": "Liên doanh liên kết tài chính mang lại lợi nhuận cao, đôi bên cùng có lợi (win-win). Minh bạch sổ sách và phân chia quyền lợi sòng phẳng sẽ giúp duy trì nguồn thu ổn định.",
      "tinh_cam": "Tình duyên thắm thiết mặn nồng, tâm đầu ý hợp như cá với nước. Hôn nhân hòa hợp, gia đình gắn kết keo sơn, người độc thân sớm tìm được ý trung nhân lý tưởng.",
      "thoi_van": "Tâm hồn vui tươi thanh thản, nhân duyên tốt đẹp, đi đâu cũng được quý nhân yêu mến giúp đỡ. Sức khỏe dồi dào, tràn đầy năng lượng tích cực."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：有孚比之，無咎。有孚盈缶，終來有它吉。",
        "am_han_viet": "Sơ Lục: Hữu phu tỷ chi, vô cữu. Hữu phu doanh phẫu, chung lai hữu tha cát.",
        "dich_nghia": "Lấy lòng thành tín mà kết thân gắn bó thì không có lỗi. Lòng thành tràn đầy như vò sành đầy rượu, rốt cuộc sẽ đón nhận điều tốt lành bất ngờ khác.",
        "tieu_tuong": "Tượng viết: Tỷ chi sơ lục, hữu tha cát dã.",
        "luan_giai": "Kết giao bạn bè từ thuở hàn vi bằng tấm lòng chân thành mộc mạc, không màng vụ lợi. Lòng thành cảm hóa lòng người, đem lại phúc báo lâu dài.",
        "loi_khuyen": "Đối xử với mọi người bằng sự chân thành mộc mạc nhất, xây dựng niềm tin từ những điều giản dị để tạo nền móng tình bạn keo sơn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：比之自內，貞吉。",
        "am_han_viet": "Lục Nhị: Tỷ chi tự nội, trinh cát.",
        "dich_nghia": "Kết thân gắn bó xuất phát tự đáy lòng trung chính bên trong, giữ vững sự bền vững thì tốt lành.",
        "tieu_tuong": "Tượng viết: Tỷ chi tự nội, bất tự thất dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, tâm niệm hướng thiện từ bên trong ứng hợp với minh quân ở trên. Kết giao vì đạo đức và lý tưởng chung chứ không nịnh hót a dua.",
        "loi_khuyen": "Xây dựng các mối quan hệ dựa trên sự đồng điệu về tâm hồn và giá trị sống, không vì vụ lợi bên ngoài mà đánh mất phẩm giá.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：比之匪人。",
        "am_han_viet": "Lục Tam: Tỷ chi phỉ nhân.",
        "dich_nghia": "Kết thân nhầm với kẻ bất hảo không ra người, chuốc lấy tổn hại.",
        "tieu_tuong": "Tượng viết: Tỷ chi phỉ nhân, bất diệc thương hồ.",
        "luan_giai": "Bất trung bất chính, kết giao với phường tiểu nhân xảo quyệt chỉ chuốc lấy tai họa lừa lọc và hủy hoại danh tiếng bản thân.",
        "loi_khuyen": "Cắt đứt ngay lập tức mối quan hệ với những kẻ dối trá và lợi dụng, cẩn trọng trong việc chọn bạn mà chơi và chọn đối tác làm ăn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：外比之，貞吉。",
        "am_han_viet": "Lục Tứ: Ngoại tỷ chi, trinh cát.",
        "dich_nghia": "Hướng ra ngoài kết thân với bậc hiền tài ở trên, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Ngoại tỷ vu hiền, dĩ tòng thượng dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, gần gũi và một lòng phò tá bậc minh quân Cửu Ngũ. Tôn kính người tài và phụng sự lẽ phải thì công danh hiển đạt.",
        "loi_khuyen": "Chủ động hợp tác và hỗ trợ cấp trên có tầm nhìn, cống hiến hết mình cho sự phát triển của tổ chức để cùng gặt hái thành công.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：顯比，王用三驅，失前禽。邑人不誡，吉。",
        "am_han_viet": "Cửu Ngũ: Hiển tỷ, vương dụng tam khu, thất tiền cầm. Ấp nhân bất giới, cát.",
        "dich_nghia": "Sự kết thân quang minh hiển hiện rộng khắp, vua đi săn chỉ vây ba mặt để mở một đường sống cho muông thú chạy trốn, người dân trong ấp không ai sợ hãi phòng bị, tốt lành.",
        "tieu_tuong": "Tượng viết: Hiển tỷ chi cát, vị chính trung dã. Xá nghịch thung thuận, thất tiền cầm dã. Ấp nhân bất giới, thượng sử trung dã.",
        "luan_giai": "Ngôi chí tôn của quẻ Tỷ, dùng đức độ bao la cảm hóa thiên hạ, người đến thì đón nhận kẻ đi thì để tự do, không ép buộc ai, lòng dân tự khắc quy thuận.",
        "loi_khuyen": "Thực hành đạo lãnh đạo khai phóng và khoan dung, tôn trọng quyền tự do của nhân viên và đối tác, tạo môi trường hợp tác tự nguyện và cởi mở.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：比之無首，凶。",
        "am_han_viet": "Thượng Lục: Tỷ chi vô thủ, hung.",
        "dich_nghia": "Kết thân mà không có đầu mối mở đầu chân thành, hoặc kẻ đến sau cùng chậm trễ không người quy phục, hung hiểm.",
        "tieu_tuong": "Tượng viết: Tỷ chi vô thủ, vô sở chung dã.",
        "luan_giai": "Ở vị trí chót cùng của quẻ Tỷ, kiêu ngạo chần chừ đến muộn khi mọi người đã gắn kết xong xuôi, trở thành kẻ cô độc lạc lõng không ai tin cậy.",
        "loi_khuyen": "Đừng chần chừ do dự khi cơ hội hợp tác xuất hiện, chủ động hòa nhập với tập thể trước khi quá muộn để tránh bị cô lập.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：有孚比之，無咎。有孚盈缶，終來有它吉。",
        "am_han_viet": "Sơ Lục: Hữu phu tỷ chi, vô cữu. Hữu phu doanh phẫu, chung lai hữu tha cát.",
        "dich_nghia": "Lấy lòng thành tín mà kết thân gắn bó thì không có lỗi. Lòng thành tràn đầy như vò sành đầy rượu, rốt cuộc sẽ đón nhận điều tốt lành bất ngờ khác.",
        "tieu_tuong": "Tượng viết: Tỷ chi sơ lục, hữu tha cát dã.",
        "luan_giai": "Kết giao bạn bè từ thuở hàn vi bằng tấm lòng chân thành mộc mạc, không màng vụ lợi. Lòng thành cảm hóa lòng người, đem lại phúc báo lâu dài.",
        "loi_khuyen": "Đối xử với mọi người bằng sự chân thành mộc mạc nhất, xây dựng niềm tin từ những điều giản dị để tạo nền móng tình bạn keo sơn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：比之自內，貞吉。",
        "am_han_viet": "Lục Nhị: Tỷ chi tự nội, trinh cát.",
        "dich_nghia": "Kết thân gắn bó xuất phát tự đáy lòng trung chính bên trong, giữ vững sự bền vững thì tốt lành.",
        "tieu_tuong": "Tượng viết: Tỷ chi tự nội, bất tự thất dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, tâm niệm hướng thiện từ bên trong ứng hợp với minh quân ở trên. Kết giao vì đạo đức và lý tưởng chung chứ không nịnh hót a dua.",
        "loi_khuyen": "Xây dựng các mối quan hệ dựa trên sự đồng điệu về tâm hồn và giá trị sống, không vì vụ lợi bên ngoài mà đánh mất phẩm giá.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：比之匪人。",
        "am_han_viet": "Lục Tam: Tỷ chi phỉ nhân.",
        "dich_nghia": "Kết thân nhầm với kẻ bất hảo không ra người, chuốc lấy tổn hại.",
        "tieu_tuong": "Tượng viết: Tỷ chi phỉ nhân, bất diệc thương hồ.",
        "luan_giai": "Bất trung bất chính, kết giao với phường tiểu nhân xảo quyệt chỉ chuốc lấy tai họa lừa lọc và hủy hoại danh tiếng bản thân.",
        "loi_khuyen": "Cắt đứt ngay lập tức mối quan hệ với những kẻ dối trá và lợi dụng, cẩn trọng trong việc chọn bạn mà chơi và chọn đối tác làm ăn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：外比之，貞吉。",
        "am_han_viet": "Lục Tứ: Ngoại tỷ chi, trinh cát.",
        "dich_nghia": "Hướng ra ngoài kết thân với bậc hiền tài ở trên, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Ngoại tỷ vu hiền, dĩ tòng thượng dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, gần gũi và một lòng phò tá bậc minh quân Cửu Ngũ. Tôn kính người tài và phụng sự lẽ phải thì công danh hiển đạt.",
        "loi_khuyen": "Chủ động hợp tác và hỗ trợ cấp trên có tầm nhìn, cống hiến hết mình cho sự phát triển của tổ chức để cùng gặt hái thành công.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：顯比，王用三驅，失前禽。邑人不誡，吉。",
        "am_han_viet": "Cửu Ngũ: Hiển tỷ, vương dụng tam khu, thất tiền cầm. Ấp nhân bất giới, cát.",
        "dich_nghia": "Sự kết thân quang minh hiển hiện rộng khắp, vua đi săn chỉ vây ba mặt để mở một đường sống cho muông thú chạy trốn, người dân trong ấp không ai sợ hãi phòng bị, tốt lành.",
        "tieu_tuong": "Tượng viết: Hiển tỷ chi cát, vị chính trung dã. Xá nghịch thung thuận, thất tiền cầm dã. Ấp nhân bất giới, thượng sử trung dã.",
        "luan_giai": "Ngôi chí tôn của quẻ Tỷ, dùng đức độ bao la cảm hóa thiên hạ, người đến thì đón nhận kẻ đi thì để tự do, không ép buộc ai, lòng dân tự khắc quy thuận.",
        "loi_khuyen": "Thực hành đạo lãnh đạo khai phóng và khoan dung, tôn trọng quyền tự do của nhân viên và đối tác, tạo môi trường hợp tác tự nguyện và cởi mở.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：比之無首，凶。",
        "am_han_viet": "Thượng Lục: Tỷ chi vô thủ, hung.",
        "dich_nghia": "Kết thân mà không có đầu mối mở đầu chân thành, hoặc kẻ đến sau cùng chậm trễ không người quy phục, hung hiểm.",
        "tieu_tuong": "Tượng viết: Tỷ chi vô thủ, vô sở chung dã.",
        "luan_giai": "Ở vị trí chót cùng của quẻ Tỷ, kiêu ngạo chần chừ đến muộn khi mọi người đã gắn kết xong xuôi, trở thành kẻ cô độc lạc lõng không ai tin cậy.",
        "loi_khuyen": "Đừng chần chừ do dự khi cơ hội hợp tác xuất hiện, chủ động hòa nhập với tập thể trước khi quá muộn để tránh bị cô lập.",
        "cat_hung": "Hung"
      }
    ]
  },
  "9": {
    "id": 9,
    "code": "111011",
    "name": "Phong Thiên Tiểu Súc",
    "alias": "Phong Thiên Tiểu Súc",
    "chinese": "小畜",
    "pinyin": "Xiǎo xù",
    "short_meaning": "Tích lũy nhỏ bé, mây đen chưa mưa, kiên trì bồi đắp nội lực",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 6.8,
    "score": 6.8,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "小畜：亨。密雲不雨，自我西郊。",
      "am_han_viet": "Tiểu Súc: Hanh. Mật vân bất vũ, tự ngã tây giao.",
      "dich_nghia": "Quẻ Tiểu Súc hanh thông. Mây đen dầy đặc kéo đến từ phía tây cánh đồng bờ cõi ta nhưng chưa đổ mưa.",
      "thoan_truyen": "Thoán viết: Tiểu súc, nhu đắc vị nhi thượng hạ ứng chi, viết tiểu súc. Kiện nhi tốn, cương trung nhi chí hành, nãi hanh. Mật vân bất vũ, thượng vãng dã. Tự ngã tây giao, thi vị hành dã."
    },
    "thuan_tu": "Quẻ Tiểu Súc hanh thông. Mây đen dầy đặc kéo đến từ phía tây cánh đồng bờ cõi ta nhưng chưa đổ mưa.",
    "thuan_truyen": "Thoán viết: Tiểu súc, nhu đắc vị nhi thượng hạ ứng chi, viết tiểu súc. Kiện nhi tốn, cương trung nhi chí hành, nãi hanh. Mật vân bất vũ, thượng vãng dã. Tự ngã tây giao, thi vị hành dã.",
    "dai_tuong": "Tượng viết: Phong hành thiên thượng, tiểu súc, quân tử dĩ ý văn đức. (Gió thổi bay trên trời cao là quẻ Tiểu Súc, người quân tử noi theo đó mà trau dồi vẻ đẹp văn đức và tài năng của mình).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tiểu Súc đại diện cho sự chứa giữ và tích lũy ở quy mô nhỏ, năng lượng đang dồn tụ như mây kéo đến nhưng chưa hội đủ điều kiện thành mưa lớn. Cần kiên nhẫn bồi đắp từng bước.",
      "su_nghiep": "Chưa phải lúc triển khai các chiến dịch đại quy mô. Nên tập trung tối ưu hóa quy trình, đào tạo kỹ năng cho nhân viên và tích lũy thêm nguồn lực kỹ thuật.",
      "tai_chinh": "Thực hiện chính sách tiết kiệm chi tiêu, tích tiểu thành đại, đầu tư từng phần nhỏ giọt vào các kênh an toàn. Tránh vung tay quá trán trước khi dòng tiền lớn đổ về.",
      "tinh_cam": "Tình cảm cần sự vun đắp nhẹ nhàng và tinh tế qua những cử chỉ quan tâm nhỏ mỗi ngày. Tránh nóng vội đòi hỏi kết quả tức thì làm đối phương áp lực.",
      "thoi_van": "Thời tiết thay đổi thất thường dễ gây cảm mạo đường hô hấp. Cần giữ ấm cơ thể, tăng cường uống nước và bổ sung vitamin để nâng cao sức đề kháng."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tiểu Súc đại diện cho sự chứa giữ và tích lũy ở quy mô nhỏ, năng lượng đang dồn tụ như mây kéo đến nhưng chưa hội đủ điều kiện thành mưa lớn. Cần kiên nhẫn bồi đắp từng bước.",
      "su_nghiep": "Chưa phải lúc triển khai các chiến dịch đại quy mô. Nên tập trung tối ưu hóa quy trình, đào tạo kỹ năng cho nhân viên và tích lũy thêm nguồn lực kỹ thuật.",
      "tai_chinh": "Thực hiện chính sách tiết kiệm chi tiêu, tích tiểu thành đại, đầu tư từng phần nhỏ giọt vào các kênh an toàn. Tránh vung tay quá trán trước khi dòng tiền lớn đổ về.",
      "tinh_cam": "Tình cảm cần sự vun đắp nhẹ nhàng và tinh tế qua những cử chỉ quan tâm nhỏ mỗi ngày. Tránh nóng vội đòi hỏi kết quả tức thì làm đối phương áp lực.",
      "thoi_van": "Thời tiết thay đổi thất thường dễ gây cảm mạo đường hô hấp. Cần giữ ấm cơ thể, tăng cường uống nước và bổ sung vitamin để nâng cao sức đề kháng."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：復自道，何其咎，吉。",
        "am_han_viet": "Sơ Cửu: Phục tự đạo, hà kỳ cữu, cát.",
        "dich_nghia": "Quay trở về theo đúng con đường chính đạo của mình, có lỗi lầm gì đâu, tốt lành.",
        "tieu_tuong": "Tượng viết: Phục tự đạo, kỳ nghĩa cát dã.",
        "luan_giai": "Hào dương ở dưới cùng, thấy phía trước có cản trở liền sáng suốt quay về củng cố con đường của mình, không mù quáng tiến tới nên giữ được sự bình yên cát lợi.",
        "loi_khuyen": "Kịp thời điều chỉnh phương hướng khi gặp trở ngại ban đầu, quay lại tập trung vào thế mạnh cốt lõi của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：牽復，吉。",
        "am_han_viet": "Cửu Nhị: Khiên phục, cát.",
        "dich_nghia": "Dắt nhau cùng quay trở về con đường chính đạo, tốt lành.",
        "tieu_tuong": "Tượng viết: Khiên phục tại trung, diệc bất tự thất dã.",
        "luan_giai": "Đắc trung ở nội quái, liên kết cùng hào Sơ Cửu đồng lòng tiến thoái nhịp nhàng, nâng đỡ nhau giữ vững chính đạo thì tránh xa mọi hiểm nguy.",
        "loi_khuyen": "Hợp tác chặt chẽ cùng các đồng nghiệp thân thiết để cùng nhau tiến thoái có kế hoạch, hỗ trợ nhau vượt qua giai đoạn khó khăn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：輿說輻，夫妻反目。",
        "am_han_viet": "Cửu Tam: Dư thoát bức, phu thê phản mục.",
        "dich_nghia": "Xe bị tuột nan hoa gãy trục không đi được, vợ chồng nảy sinh cãi vã trừng mắt nhìn nhau.",
        "tieu_tuong": "Tượng viết: Phu thê phản mục, bất năng chính thất dã.",
        "luan_giai": "Cương cường quá mức lại ở vị trí chót nội quái, nôn nóng tiến tới bị hào Lục Tứ chặn lại sinh ra bực dọc, trút giận vào những người thân cận làm rạn nứt tình cảm.",
        "loi_khuyen": "Kiểm soát cảm xúc nóng giận, không trút áp lực công việc lên người thân trong gia đình, bình tĩnh sửa chữa trục trặc kỹ thuật.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：有孚，血去惕出，無咎。",
        "am_han_viet": "Lục Tứ: Hữu phu, huyết khứ dịch xuất, vô cữu.",
        "dich_nghia": "Có lòng thành tín, máu chảy đau thương tan biến, nỗi sợ hãi lo âu tiêu tan, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Hữu phu dịch xuất, thượng hợp chí dã.",
        "luan_giai": "Là hào âm duy nhất trong quẻ nắm giữ trọng trách kìm hãm các hào dương. Nhờ lòng chí thành và sự khéo léo hòa giải mà hóa giải được xung đột nguy hiểm.",
        "loi_khuyen": "Dùng sự chân thành và thái độ mềm dẻo để hóa giải các mối đe dọa xung đột, tạo sự đồng thuận hòa bình trong tập thể.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚攣如，富以其鄰。",
        "am_han_viet": "Cửu Ngũ: Hữu phu luyến như, phú dĩ kỳ lân.",
        "dich_nghia": "Có lòng thành tín gắn bó keo sơn, đem sự giàu có sung túc chia sẻ cho láng giềng xung quanh.",
        "tieu_tuong": "Tượng viết: Hữu phu luyến như, bất độc phú dã.",
        "luan_giai": "Ngôi chí tôn của quẻ Tiểu Súc, tích lũy đức dày và của cải nhưng không giữ riêng cho mình, sẵn sàng chia sẻ phúc lợi cho cộng đồng thì uy danh rạng rỡ.",
        "loi_khuyen": "Chăm lo đời sống cho cấp dưới và đối tác, chia sẻ lợi nhuận công bằng để cùng nhau phát triển thịnh vượng lâu bền.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：既雨既處，尚德載。婦貞厲，月幾望，君子征凶。",
        "am_han_viet": "Thượng Cửu: Ký vũ ký xử, thượng đức tái. Phụ trinh lệ, nguyệt cơ vọng, quân tử chinh hung.",
        "dich_nghia": "Mưa đã đổ xuống, khí âm đã tích tụ đủ và dừng lại, đức bồi đắp đã đầy tràn. Đàn bà giữ đạo chính bền nhưng vẫn lo sợ, trăng gần tròn, người quân tử hành quân xuất chinh lúc này ắt gặp hung.",
        "tieu_tuong": "Tượng viết: Ký vũ ký xử, đức tích tái dã. Quân tử chinh hung, hữu sở nghi dã.",
        "luan_giai": "Sự tích lũy đã đạt đến giới hạn viên mãn, âm dương đã giao hòa làm mưa. Lúc này cần bằng lòng dừng lại, nếu tham lam tiếp tục bành trướng ắt chuốc lấy thất bại.",
        "loi_khuyen": "Biết dừng đúng lúc khi đã đạt được mục tiêu tích lũy, không nên tham lam mở rộng thêm vào lúc này để tránh đảo ngược tình thế.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：復自道，何其咎，吉。",
        "am_han_viet": "Sơ Cửu: Phục tự đạo, hà kỳ cữu, cát.",
        "dich_nghia": "Quay trở về theo đúng con đường chính đạo của mình, có lỗi lầm gì đâu, tốt lành.",
        "tieu_tuong": "Tượng viết: Phục tự đạo, kỳ nghĩa cát dã.",
        "luan_giai": "Hào dương ở dưới cùng, thấy phía trước có cản trở liền sáng suốt quay về củng cố con đường của mình, không mù quáng tiến tới nên giữ được sự bình yên cát lợi.",
        "loi_khuyen": "Kịp thời điều chỉnh phương hướng khi gặp trở ngại ban đầu, quay lại tập trung vào thế mạnh cốt lõi của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：牽復，吉。",
        "am_han_viet": "Cửu Nhị: Khiên phục, cát.",
        "dich_nghia": "Dắt nhau cùng quay trở về con đường chính đạo, tốt lành.",
        "tieu_tuong": "Tượng viết: Khiên phục tại trung, diệc bất tự thất dã.",
        "luan_giai": "Đắc trung ở nội quái, liên kết cùng hào Sơ Cửu đồng lòng tiến thoái nhịp nhàng, nâng đỡ nhau giữ vững chính đạo thì tránh xa mọi hiểm nguy.",
        "loi_khuyen": "Hợp tác chặt chẽ cùng các đồng nghiệp thân thiết để cùng nhau tiến thoái có kế hoạch, hỗ trợ nhau vượt qua giai đoạn khó khăn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：輿說輻，夫妻反目。",
        "am_han_viet": "Cửu Tam: Dư thoát bức, phu thê phản mục.",
        "dich_nghia": "Xe bị tuột nan hoa gãy trục không đi được, vợ chồng nảy sinh cãi vã trừng mắt nhìn nhau.",
        "tieu_tuong": "Tượng viết: Phu thê phản mục, bất năng chính thất dã.",
        "luan_giai": "Cương cường quá mức lại ở vị trí chót nội quái, nôn nóng tiến tới bị hào Lục Tứ chặn lại sinh ra bực dọc, trút giận vào những người thân cận làm rạn nứt tình cảm.",
        "loi_khuyen": "Kiểm soát cảm xúc nóng giận, không trút áp lực công việc lên người thân trong gia đình, bình tĩnh sửa chữa trục trặc kỹ thuật.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：有孚，血去惕出，無咎。",
        "am_han_viet": "Lục Tứ: Hữu phu, huyết khứ dịch xuất, vô cữu.",
        "dich_nghia": "Có lòng thành tín, máu chảy đau thương tan biến, nỗi sợ hãi lo âu tiêu tan, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Hữu phu dịch xuất, thượng hợp chí dã.",
        "luan_giai": "Là hào âm duy nhất trong quẻ nắm giữ trọng trách kìm hãm các hào dương. Nhờ lòng chí thành và sự khéo léo hòa giải mà hóa giải được xung đột nguy hiểm.",
        "loi_khuyen": "Dùng sự chân thành và thái độ mềm dẻo để hóa giải các mối đe dọa xung đột, tạo sự đồng thuận hòa bình trong tập thể.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚攣如，富以其鄰。",
        "am_han_viet": "Cửu Ngũ: Hữu phu luyến như, phú dĩ kỳ lân.",
        "dich_nghia": "Có lòng thành tín gắn bó keo sơn, đem sự giàu có sung túc chia sẻ cho láng giềng xung quanh.",
        "tieu_tuong": "Tượng viết: Hữu phu luyến như, bất độc phú dã.",
        "luan_giai": "Ngôi chí tôn của quẻ Tiểu Súc, tích lũy đức dày và của cải nhưng không giữ riêng cho mình, sẵn sàng chia sẻ phúc lợi cho cộng đồng thì uy danh rạng rỡ.",
        "loi_khuyen": "Chăm lo đời sống cho cấp dưới và đối tác, chia sẻ lợi nhuận công bằng để cùng nhau phát triển thịnh vượng lâu bền.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：既雨既處，尚德載。婦貞厲，月幾望，君子征凶。",
        "am_han_viet": "Thượng Cửu: Ký vũ ký xử, thượng đức tái. Phụ trinh lệ, nguyệt cơ vọng, quân tử chinh hung.",
        "dich_nghia": "Mưa đã đổ xuống, khí âm đã tích tụ đủ và dừng lại, đức bồi đắp đã đầy tràn. Đàn bà giữ đạo chính bền nhưng vẫn lo sợ, trăng gần tròn, người quân tử hành quân xuất chinh lúc này ắt gặp hung.",
        "tieu_tuong": "Tượng viết: Ký vũ ký xử, đức tích tái dã. Quân tử chinh hung, hữu sở nghi dã.",
        "luan_giai": "Sự tích lũy đã đạt đến giới hạn viên mãn, âm dương đã giao hòa làm mưa. Lúc này cần bằng lòng dừng lại, nếu tham lam tiếp tục bành trướng ắt chuốc lấy thất bại.",
        "loi_khuyen": "Biết dừng đúng lúc khi đã đạt được mục tiêu tích lũy, không nên tham lam mở rộng thêm vào lúc này để tránh đảo ngược tình thế.",
        "cat_hung": "Bình"
      }
    ]
  },
  "10": {
    "id": 10,
    "code": "110111",
    "name": "Thiên Trạch Lý",
    "alias": "Thiên Trạch Lý",
    "chinese": "履",
    "pinyin": "Lǚ",
    "short_meaning": "Dẫm đuôi cọp giữ lễ, cẩn trọng hành sự biến nguy thành an",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 7.8,
    "score": 7.8,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "履：履虎尾，不咥人，亨。",
      "am_han_viet": "Lý: Lý hổ vĩ, bất điệt nhân, hanh.",
      "dich_nghia": "Quẻ Lý dẫm lên đuôi cọp dữ mà cọp không cắn người, hanh thông.",
      "thoan_truyen": "Thoán viết: Lý, nhu lý cương dã. Duyệt nhi ứng hồ càn, thị dĩ lý hổ vĩ, bất điệt nhân, hanh. Cương trung chính, lý đế vị nhi bất tật, quang minh dã."
    },
    "thuan_tu": "Quẻ Lý dẫm lên đuôi cọp dữ mà cọp không cắn người, hanh thông.",
    "thuan_truyen": "Thoán viết: Lý, nhu lý cương dã. Duyệt nhi ứng hồ càn, thị dĩ lý hổ vĩ, bất điệt nhân, hanh. Cương trung chính, lý đế vị nhi bất tật, quang minh dã.",
    "dai_tuong": "Tượng viết: Thượng thiên hạ trạch, lý, quân tử dĩ biện thượng hạ, định dân chí. (Trên là trời cao dưới là đầm nước sâu phân biệt rõ ràng trật tự là quẻ Lý, người quân tử noi theo đó mà phân định trên dưới rành mạch, làm yên định ý chí của muôn dân).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Lý đòi hỏi sự chuẩn mực tuyệt đối về lễ nghi, quy tắc ứng xử và trật tự thứ bậc. Dù đối mặt với hoàn cảnh hiểm nghèo hay nhân vật quyền lực như hùm dữ, giữ đúng lễ nghĩa khiêm nhường ắt biến nguy thành an.",
      "su_nghiep": "Làm việc trong môi trường tập đoàn lớn hoặc cơ quan nhà nước có thứ bậc nghiêm ngặt. Cần tôn trọng văn hóa tổ chức, chấp hành đúng chỉ thị của cấp trên và ứng xử chừng mực.",
      "tai_chinh": "Thực hiện đúng các cam kết hợp đồng kinh tế và nghĩa vụ thuế khóa. Tránh mọi hành vi lách luật hoặc đi tắt đón đầu mạo hiểm; minh bạch pháp lý là lá chắn bảo vệ tài sản.",
      "tinh_cam": "Tôn trọng không gian riêng và gia phong của đối phương. Ứng xử lễ phép với các bậc phụ huynh đôi bên sẽ giúp tình yêu nhận được sự ủng hộ trọn vẹn của hai họ.",
      "thoi_van": "Cẩn thận khi tham gia giao thông hoặc tiếp xúc với máy móc cơ khí sắc nhọn. Luôn tuân thủ quy tắc an toàn lao động để bảo vệ thân thể bình an."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Lý đòi hỏi sự chuẩn mực tuyệt đối về lễ nghi, quy tắc ứng xử và trật tự thứ bậc. Dù đối mặt với hoàn cảnh hiểm nghèo hay nhân vật quyền lực như hùm dữ, giữ đúng lễ nghĩa khiêm nhường ắt biến nguy thành an.",
      "su_nghiep": "Làm việc trong môi trường tập đoàn lớn hoặc cơ quan nhà nước có thứ bậc nghiêm ngặt. Cần tôn trọng văn hóa tổ chức, chấp hành đúng chỉ thị của cấp trên và ứng xử chừng mực.",
      "tai_chinh": "Thực hiện đúng các cam kết hợp đồng kinh tế và nghĩa vụ thuế khóa. Tránh mọi hành vi lách luật hoặc đi tắt đón đầu mạo hiểm; minh bạch pháp lý là lá chắn bảo vệ tài sản.",
      "tinh_cam": "Tôn trọng không gian riêng và gia phong của đối phương. Ứng xử lễ phép với các bậc phụ huynh đôi bên sẽ giúp tình yêu nhận được sự ủng hộ trọn vẹn của hai họ.",
      "thoi_van": "Cẩn thận khi tham gia giao thông hoặc tiếp xúc với máy móc cơ khí sắc nhọn. Luôn tuân thủ quy tắc an toàn lao động để bảo vệ thân thể bình an."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：素履，往無咎。",
        "am_han_viet": "Sơ Cửu: Tố lý, vãng vô cữu.",
        "dich_nghia": "Hành xử mộc mạc chất phác theo đúng bản tính tự nhiên, tiến bước thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tố lý chi vãng, độc hành nguyện dã.",
        "luan_giai": "Hào sơ ở vị trí thấp, giữ gìn phẩm hạnh trong sạch mộc mạc, không màng danh lợi bon chen, một lòng thực hiện chí nguyện trong sáng thì an toàn tốt đẹp.",
        "loi_khuyen": "Giữ vững phong cách sống giản dị khiêm nhường, làm tốt phần việc của mình mà không màng so đo tính toán với người khác.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：履道坦坦，幽人貞吉。",
        "am_han_viet": "Cửu Nhị: Lý đạo thản thản, u nhân trinh cát.",
        "dich_nghia": "Bước đi trên con đường bằng phẳng thênh thang, người ẩn dật giữ lòng chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: U nhân trinh cát, trung bất tự loạn dã.",
        "luan_giai": "Đắc trung ở nội quái, giữ tâm hồn khoáng đạt tự tại, không bị cám dỗ bởi bổng lộc chốn quan trường, ung dung bước đi trên đại lộ thênh thang.",
        "loi_khuyen": "Giữ tâm thế an nhiên tự tại, kiên định với lối sống thanh cao, tránh xa vòng xoáy tranh quyền đoạt lợi chốn thị phi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：眇能視，跛能履，履虎尾，咥人，凶。武人為于大君。",
        "am_han_viet": "Lục Tam: Diểu năng thị, bả năng lý, lý hổ vĩ, điệt nhân, hung. Vũ nhân vi vu đại quân.",
        "dich_nghia": "Mắt chột khoe sáng mắt, chân thọt khoe biết đi, dẫm phải đuôi cọp dữ bị cọp cắn, hung hiểm. Như kẻ võ biền thô lỗ muốn gánh vác việc quân vương.",
        "tieu_tuong": "Tượng viết: Diểu năng thị, bất túc dĩ hữu minh dã. Bả năng lý, bất túc dĩ dữ hành dã. Điệt nhân chi hung, vị bất đương dã. Vũ nhân vi vu đại quân, chí cương dã.",
        "luan_giai": "Tài năng có hạn nhưng tính tình kiêu ngạo hiếu thắng, khoe khoang làm liều, dẫm phải cạm bẫy chuốc lấy tai họa cắn xé khôn lường.",
        "loi_khuyen": "Biết lượng sức mình, không nên ảo tưởng sức mạnh mà nhận những trọng trách vượt quá tầm kiểm soát, tránh thái độ ngạo mạn làm liều.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：履虎尾，愬愬，終吉。",
        "am_han_viet": "Cửu Tứ: Lý hổ vĩ, tố tố, chung cát.",
        "dich_nghia": "Dẫm lên đuôi cọp dữ, biết sợ hãi lo âu cẩn trọng từng li từng tí, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Tố tố chung cát, chí hành dã.",
        "luan_giai": "Ở vị trí kề cận ngôi vua hiểm nguy, nhưng nhờ biết e sợ kính cẩn, hành sự chu đáo cẩn trọng không chút sơ suất nên vượt qua thử thách an toàn.",
        "loi_khuyen": "Luôn giữ thái độ kính cẩn thận trọng cao độ khi làm việc với đối tác lớn hoặc cấp trên quyền lực, sự cẩn mật sẽ mang lại bình an.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：夬履，貞厲。",
        "am_han_viet": "Cửu Ngũ: Quải lý, trinh lệ.",
        "dich_nghia": "Hành động quyết đoán dứt khoát nhưng giữ đạo chính bền dẫu nguy hiểm.",
        "tieu_tuong": "Tượng viết: Quải lý trinh lệ, vị chính đương dã.",
        "luan_giai": "Ở ngôi vị chí tôn cương cường quyết đoán, có quyền lực nhưng tình thế hiểm trở, nếu quá chuyên quyền độc đoán sẽ chuốc lấy nguy nan.",
        "loi_khuyen": "Quyết đoán trong công việc nhưng cần lắng nghe ý kiến đóng góp của tập thể, tránh thái độ áp đặt chủ quan duy ý chí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：視履考祥，其旋元吉。",
        "am_han_viet": "Thượng Cửu: Thị lý khảo tường, kỳ toàn nguyên cát.",
        "dich_nghia": "Xem xét lại toàn bộ quá trình hành xử của mình để khảo nghiệm điềm lành dữ, nếu trọn vẹn chu toàn từ đầu đến cuối thì được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Nguyên cát tại thượng, đại hữu khánh dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Lý, nhìn lại cả một đời giữ trọn đạo nghĩa lễ tiết, công đức viên mãn, kết quả hoàn hảo vẻ vang, phúc thọ song toàn.",
        "loi_khuyen": "Đúc kết kinh nghiệm sau mỗi chặng đường đã qua, giữ vững sự nhất quán trong phẩm đức từ đầu đến cuối để đón nhận đại phúc báo.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：素履，往無咎。",
        "am_han_viet": "Sơ Cửu: Tố lý, vãng vô cữu.",
        "dich_nghia": "Hành xử mộc mạc chất phác theo đúng bản tính tự nhiên, tiến bước thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tố lý chi vãng, độc hành nguyện dã.",
        "luan_giai": "Hào sơ ở vị trí thấp, giữ gìn phẩm hạnh trong sạch mộc mạc, không màng danh lợi bon chen, một lòng thực hiện chí nguyện trong sáng thì an toàn tốt đẹp.",
        "loi_khuyen": "Giữ vững phong cách sống giản dị khiêm nhường, làm tốt phần việc của mình mà không màng so đo tính toán với người khác.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：履道坦坦，幽人貞吉。",
        "am_han_viet": "Cửu Nhị: Lý đạo thản thản, u nhân trinh cát.",
        "dich_nghia": "Bước đi trên con đường bằng phẳng thênh thang, người ẩn dật giữ lòng chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: U nhân trinh cát, trung bất tự loạn dã.",
        "luan_giai": "Đắc trung ở nội quái, giữ tâm hồn khoáng đạt tự tại, không bị cám dỗ bởi bổng lộc chốn quan trường, ung dung bước đi trên đại lộ thênh thang.",
        "loi_khuyen": "Giữ tâm thế an nhiên tự tại, kiên định với lối sống thanh cao, tránh xa vòng xoáy tranh quyền đoạt lợi chốn thị phi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：眇能視，跛能履，履虎尾，咥人，凶。武人為于大君。",
        "am_han_viet": "Lục Tam: Diểu năng thị, bả năng lý, lý hổ vĩ, điệt nhân, hung. Vũ nhân vi vu đại quân.",
        "dich_nghia": "Mắt chột khoe sáng mắt, chân thọt khoe biết đi, dẫm phải đuôi cọp dữ bị cọp cắn, hung hiểm. Như kẻ võ biền thô lỗ muốn gánh vác việc quân vương.",
        "tieu_tuong": "Tượng viết: Diểu năng thị, bất túc dĩ hữu minh dã. Bả năng lý, bất túc dĩ dữ hành dã. Điệt nhân chi hung, vị bất đương dã. Vũ nhân vi vu đại quân, chí cương dã.",
        "luan_giai": "Tài năng có hạn nhưng tính tình kiêu ngạo hiếu thắng, khoe khoang làm liều, dẫm phải cạm bẫy chuốc lấy tai họa cắn xé khôn lường.",
        "loi_khuyen": "Biết lượng sức mình, không nên ảo tưởng sức mạnh mà nhận những trọng trách vượt quá tầm kiểm soát, tránh thái độ ngạo mạn làm liều.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：履虎尾，愬愬，終吉。",
        "am_han_viet": "Cửu Tứ: Lý hổ vĩ, tố tố, chung cát.",
        "dich_nghia": "Dẫm lên đuôi cọp dữ, biết sợ hãi lo âu cẩn trọng từng li từng tí, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Tố tố chung cát, chí hành dã.",
        "luan_giai": "Ở vị trí kề cận ngôi vua hiểm nguy, nhưng nhờ biết e sợ kính cẩn, hành sự chu đáo cẩn trọng không chút sơ suất nên vượt qua thử thách an toàn.",
        "loi_khuyen": "Luôn giữ thái độ kính cẩn thận trọng cao độ khi làm việc với đối tác lớn hoặc cấp trên quyền lực, sự cẩn mật sẽ mang lại bình an.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：夬履，貞厲。",
        "am_han_viet": "Cửu Ngũ: Quải lý, trinh lệ.",
        "dich_nghia": "Hành động quyết đoán dứt khoát nhưng giữ đạo chính bền dẫu nguy hiểm.",
        "tieu_tuong": "Tượng viết: Quải lý trinh lệ, vị chính đương dã.",
        "luan_giai": "Ở ngôi vị chí tôn cương cường quyết đoán, có quyền lực nhưng tình thế hiểm trở, nếu quá chuyên quyền độc đoán sẽ chuốc lấy nguy nan.",
        "loi_khuyen": "Quyết đoán trong công việc nhưng cần lắng nghe ý kiến đóng góp của tập thể, tránh thái độ áp đặt chủ quan duy ý chí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：視履考祥，其旋元吉。",
        "am_han_viet": "Thượng Cửu: Thị lý khảo tường, kỳ toàn nguyên cát.",
        "dich_nghia": "Xem xét lại toàn bộ quá trình hành xử của mình để khảo nghiệm điềm lành dữ, nếu trọn vẹn chu toàn từ đầu đến cuối thì được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Nguyên cát tại thượng, đại hữu khánh dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Lý, nhìn lại cả một đời giữ trọn đạo nghĩa lễ tiết, công đức viên mãn, kết quả hoàn hảo vẻ vang, phúc thọ song toàn.",
        "loi_khuyen": "Đúc kết kinh nghiệm sau mỗi chặng đường đã qua, giữ vững sự nhất quán trong phẩm đức từ đầu đến cuối để đón nhận đại phúc báo.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "11": {
    "id": 11,
    "code": "111000",
    "name": "Địa Thiên Thái",
    "alias": "Địa Thiên Thái",
    "chinese": "泰",
    "pinyin": "Tài",
    "short_meaning": "Trời đất giao hòa, vạn vật hanh thông cực thịnh, thái bình",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 9.9,
    "score": 9.9,
    "cat_hung": "Thượng Cát",
    "thoan_tu": {
      "han": "泰：小往大來，吉，亨。",
      "am_han_viet": "Thái: Tiểu vãng đại lai, cát, hanh.",
      "dich_nghia": "Quẻ Thái kẻ nhỏ mọn âm nhu ra đi người lớn lao dương cương tìm đến, tốt lành, hanh thông tột bực.",
      "thoan_truyen": "Thoán viết: Thái, tiểu vãng đại lai, cát hanh. Tắc thiên địa giao nhi vạn vật thông dã, thượng hạ giao nhi kỳ chí đồng dã. Nội dương nhi ngoại âm, nội kiện nhi ngoại thuận, nội quân tử nhi ngoại tiểu nhân, quân tử đạo trường, tiểu nhân đạo tiêu dã."
    },
    "thuan_tu": "Quẻ Thái kẻ nhỏ mọn âm nhu ra đi người lớn lao dương cương tìm đến, tốt lành, hanh thông tột bực.",
    "thuan_truyen": "Thoán viết: Thái, tiểu vãng đại lai, cát hanh. Tắc thiên địa giao nhi vạn vật thông dã, thượng hạ giao nhi kỳ chí đồng dã. Nội dương nhi ngoại âm, nội kiện nhi ngoại thuận, nội quân tử nhi ngoại tiểu nhân, quân tử đạo trường, tiểu nhân đạo tiêu dã.",
    "dai_tuong": "Tượng viết: Thiên địa giao, thái, hậu dĩ tài thành thiên địa chi đạo, phụ tương thiên địa chi nghi, dĩ tả hữu dân. (Trời đất giao hòa sinh sôi vạn vật là quẻ Thái, bậc đế vương noi theo đó mà chế tác thành tựu đạo trời đất, phò trợ sự thích nghi của thiên nhiên để chở che giúp đỡ muôn dân).",
    "ung_dung": {
      "tong_quat": "Thời kỳ thái bình thịnh trị rực rỡ nhất trong kinh Dịch, trời ở dưới đất ở trên giao hòa âm dương, trên dưới đồng lòng nhất trí. Vạn sự như ý, mưu cầu công danh tài lộc đều đạt đỉnh cao viên mãn.",
      "su_nghiep": "Sự nghiệp thăng hoa tột bậc, doanh nghiệp phát triển vượt bậc, nội bộ đoàn kết đồng lòng, mở rộng thị phần và thâu tóm các cơ hội kinh doanh chiến lược.",
      "tai_chinh": "Tài lộc dồi dào chảy về như nước, lợi nhuận tăng trưởng đột biến, các khoản đầu tư sinh lời lớn. Thời điểm lý tưởng để tái đầu tư mở rộng và tri ân các cổ đông.",
      "tinh_cam": "Tình yêu viên mãn thăng hoa, gia đạo êm ấm sum vầy, vợ chồng tương kính như tân. Đón nhận tin vui lớn về con cái và hôn sự cát tường.",
      "thoi_van": "Khí sắc hồng hào, sức khỏe dồi dào, tinh thần phấn chấn lạc quan. Vận may bao trùm khắp nơi, vạn sự thuận buồm xuôi gió."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ thái bình thịnh trị rực rỡ nhất trong kinh Dịch, trời ở dưới đất ở trên giao hòa âm dương, trên dưới đồng lòng nhất trí. Vạn sự như ý, mưu cầu công danh tài lộc đều đạt đỉnh cao viên mãn.",
      "su_nghiep": "Sự nghiệp thăng hoa tột bậc, doanh nghiệp phát triển vượt bậc, nội bộ đoàn kết đồng lòng, mở rộng thị phần và thâu tóm các cơ hội kinh doanh chiến lược.",
      "tai_chinh": "Tài lộc dồi dào chảy về như nước, lợi nhuận tăng trưởng đột biến, các khoản đầu tư sinh lời lớn. Thời điểm lý tưởng để tái đầu tư mở rộng và tri ân các cổ đông.",
      "tinh_cam": "Tình yêu viên mãn thăng hoa, gia đạo êm ấm sum vầy, vợ chồng tương kính như tân. Đón nhận tin vui lớn về con cái và hôn sự cát tường.",
      "thoi_van": "Khí sắc hồng hào, sức khỏe dồi dào, tinh thần phấn chấn lạc quan. Vận may bao trùm khắp nơi, vạn sự thuận buồm xuôi gió."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：拔茅茹，以其彙，征吉。",
        "am_han_viet": "Sơ Cửu: Bạt mao như, dĩ kỳ vị, chinh cát.",
        "dich_nghia": "Nhổ bụi cỏ tranh rễ dính liền nhau từng cụm, cùng nhau tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Bạt mao chinh cát, chí tại ngoại dã.",
        "luan_giai": "Hào dương ở đầu quẻ Thái, các bậc hiền tài cùng chí hướng liên kết thành khối đoàn kết vững chắc, cùng nhau tiến lên phụng sự đại nghiệp.",
        "loi_khuyen": "Tập hợp các cộng sự cùng chí hướng thành một khối đoàn kết vững chắc, cùng nhau đồng lòng triển khai các kế hoạch lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包荒，用馮河，不遐遺，朋亡，得尚于中行。",
        "am_han_viet": "Cửu Nhị: Bao hoang, dụng bằng hà, bất hà di, bằng vong, đắc thượng vu trung hành.",
        "dich_nghia": "Bao dung kẻ thô lỗ hoang dã, dũng cảm lội qua sông sâu hiểm trở, không bỏ sót kẻ ở xa xôi, không bè phái thiên vị, đắc hợp với đạo trung dung mẫu mực.",
        "tieu_tuong": "Tượng viết: Bao hoang, đắc thượng vu trung hành, dĩ quang đại dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, tấm lòng bao la đại lượng, dung nạp mọi hạng người, công tâm vô tư, xứng đáng là trụ cột của thời thái bình.",
        "loi_khuyen": "Mở rộng lòng bao dung với những quan điểm khác biệt, dũng cảm đương đầu thử thách và đối xử công bằng với mọi thành viên.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：無平不陂，無往不復，艱貞無咎。勿恤其孚，于食有福。",
        "am_han_viet": "Cửu Tam: Vô bình bất bi, vô vãng bất phục, gian trinh vô cữu. Vật tuất kỳ phu, vu thực hữu phúc.",
        "dich_nghia": "Không có bãi đất bằng nào mà chẳng có dốc nghiêng, không có chuyến đi nào mà chẳng quay trở lại, trong gian khó giữ lòng chính bền thì không có lỗi. Chớ lo lắng lòng thành tín, trong sự ăn uống hưởng lộc sẽ có phúc lành.",
        "tieu_tuong": "Tượng viết: Vô vãng bất phục, thiên địa tế dã.",
        "luan_giai": "Ở điểm chuyển giao giữa quẻ Càn và Khôn, thịnh cực ắt sinh suy, quy luật tuần hoàn muôn đời. Biết giữ lòng cảnh giác lo âu ngay trong thời thái bình thì phúc trạch dài lâu.",
        "loi_khuyen": "Luôn có phương án phòng ngừa rủi ro ngay khi đang ở đỉnh cao phong độ, không ngủ quên trên chiến thắng để duy trì thành quả bền vững.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：翩翩，不富以其鄰，不戒以孚。",
        "am_han_viet": "Lục Tứ: Phiên phiên, bất phú dĩ kỳ lân, bất giới dĩ phu.",
        "dich_nghia": "Bay lượn nhẹ nhàng hạ mình xuống kết giao, không cần phô trương giàu có mà láng giềng cùng theo, không cần răn đe mà vẫn tin cậy chân thành.",
        "tieu_tuong": "Tượng viết: Phiên phiên bất phú, giai thất thực dã. Bất giới dĩ phu, tâm sở nguyện dã.",
        "luan_giai": "Ở ngoại quái nhưng chủ động hạ mình giao hòa với các hào dương ở dưới. Sự chân thành khiêm tốn thu phục lòng người mà không cần dùng tiền tài hay quyền lực.",
        "loi_khuyen": "Dùng sự chân thành và thái độ cởi mở để xây dựng niềm tin với cấp dưới và đối tác, tạo lập khối đoàn kết tự nguyện.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：帝乙歸妹，以祉元吉。",
        "am_han_viet": "Lục Ngũ: Đế Ất quy muội, dĩ chỉ nguyên cát.",
        "dich_nghia": "Vua Đế Ất gả em gái cho bậc hiền thần, đem lại phúc lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Dĩ chỉ nguyên cát, trung dĩ hành nguyện dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Thái, lấy đại nghĩa làm trọng, gả em gái tôn quý cho bậc hiền tài, khiêm nhường đặt quốc gia lên trên hết, phúc lộc vô biên.",
        "loi_khuyen": "Biết hạ mình chiêu mộ nhân tài, sẵn sàng chia sẻ quyền lực và lợi ích để xây dựng liên minh chiến lược bền vững muôn đời.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：城復于隍，勿用師。自邑告命，貞吝。",
        "am_han_viet": "Thượng Lục: Thành phục vu hoàng, vật dụng sư. Tự ấp cáo mệnh, trinh lận.",
        "dich_nghia": "Thành cao sụp đổ lấp xuống hào sâu, chớ nên dùng quân đội dấy binh. Chỉ nên truyền đạt mệnh lệnh trong ấp nhỏ của mình, dẫu giữ đạo chính cũng đáng tiếc.",
        "tieu_tuong": "Tượng viết: Thành phục vu hoàng, kỳ mệnh loạn dã.",
        "luan_giai": "Thời thái bình đã đến hồi kết thúc để chuyển sang thời quẻ Bĩ loạn lạc. Trật tự cũ sụp đổ, chớ nên dùng vũ lực cưỡng cầu, hãy an phận giữ mình chờ đợi thời thế mới.",
        "loi_khuyen": "Chấp nhận sự thoái trào tất yếu của chu kỳ phát triển, tập trung củng cố nội bộ và bảo toàn sinh lực, không hành động mạo hiểm.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：拔茅茹，以其彙，征吉。",
        "am_han_viet": "Sơ Cửu: Bạt mao như, dĩ kỳ vị, chinh cát.",
        "dich_nghia": "Nhổ bụi cỏ tranh rễ dính liền nhau từng cụm, cùng nhau tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Bạt mao chinh cát, chí tại ngoại dã.",
        "luan_giai": "Hào dương ở đầu quẻ Thái, các bậc hiền tài cùng chí hướng liên kết thành khối đoàn kết vững chắc, cùng nhau tiến lên phụng sự đại nghiệp.",
        "loi_khuyen": "Tập hợp các cộng sự cùng chí hướng thành một khối đoàn kết vững chắc, cùng nhau đồng lòng triển khai các kế hoạch lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包荒，用馮河，不遐遺，朋亡，得尚于中行。",
        "am_han_viet": "Cửu Nhị: Bao hoang, dụng bằng hà, bất hà di, bằng vong, đắc thượng vu trung hành.",
        "dich_nghia": "Bao dung kẻ thô lỗ hoang dã, dũng cảm lội qua sông sâu hiểm trở, không bỏ sót kẻ ở xa xôi, không bè phái thiên vị, đắc hợp với đạo trung dung mẫu mực.",
        "tieu_tuong": "Tượng viết: Bao hoang, đắc thượng vu trung hành, dĩ quang đại dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, tấm lòng bao la đại lượng, dung nạp mọi hạng người, công tâm vô tư, xứng đáng là trụ cột của thời thái bình.",
        "loi_khuyen": "Mở rộng lòng bao dung với những quan điểm khác biệt, dũng cảm đương đầu thử thách và đối xử công bằng với mọi thành viên.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：無平不陂，無往不復，艱貞無咎。勿恤其孚，于食有福。",
        "am_han_viet": "Cửu Tam: Vô bình bất bi, vô vãng bất phục, gian trinh vô cữu. Vật tuất kỳ phu, vu thực hữu phúc.",
        "dich_nghia": "Không có bãi đất bằng nào mà chẳng có dốc nghiêng, không có chuyến đi nào mà chẳng quay trở lại, trong gian khó giữ lòng chính bền thì không có lỗi. Chớ lo lắng lòng thành tín, trong sự ăn uống hưởng lộc sẽ có phúc lành.",
        "tieu_tuong": "Tượng viết: Vô vãng bất phục, thiên địa tế dã.",
        "luan_giai": "Ở điểm chuyển giao giữa quẻ Càn và Khôn, thịnh cực ắt sinh suy, quy luật tuần hoàn muôn đời. Biết giữ lòng cảnh giác lo âu ngay trong thời thái bình thì phúc trạch dài lâu.",
        "loi_khuyen": "Luôn có phương án phòng ngừa rủi ro ngay khi đang ở đỉnh cao phong độ, không ngủ quên trên chiến thắng để duy trì thành quả bền vững.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：翩翩，不富以其鄰，不戒以孚。",
        "am_han_viet": "Lục Tứ: Phiên phiên, bất phú dĩ kỳ lân, bất giới dĩ phu.",
        "dich_nghia": "Bay lượn nhẹ nhàng hạ mình xuống kết giao, không cần phô trương giàu có mà láng giềng cùng theo, không cần răn đe mà vẫn tin cậy chân thành.",
        "tieu_tuong": "Tượng viết: Phiên phiên bất phú, giai thất thực dã. Bất giới dĩ phu, tâm sở nguyện dã.",
        "luan_giai": "Ở ngoại quái nhưng chủ động hạ mình giao hòa với các hào dương ở dưới. Sự chân thành khiêm tốn thu phục lòng người mà không cần dùng tiền tài hay quyền lực.",
        "loi_khuyen": "Dùng sự chân thành và thái độ cởi mở để xây dựng niềm tin với cấp dưới và đối tác, tạo lập khối đoàn kết tự nguyện.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：帝乙歸妹，以祉元吉。",
        "am_han_viet": "Lục Ngũ: Đế Ất quy muội, dĩ chỉ nguyên cát.",
        "dich_nghia": "Vua Đế Ất gả em gái cho bậc hiền thần, đem lại phúc lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Dĩ chỉ nguyên cát, trung dĩ hành nguyện dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Thái, lấy đại nghĩa làm trọng, gả em gái tôn quý cho bậc hiền tài, khiêm nhường đặt quốc gia lên trên hết, phúc lộc vô biên.",
        "loi_khuyen": "Biết hạ mình chiêu mộ nhân tài, sẵn sàng chia sẻ quyền lực và lợi ích để xây dựng liên minh chiến lược bền vững muôn đời.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：城復于隍，勿用師。自邑告命，貞吝。",
        "am_han_viet": "Thượng Lục: Thành phục vu hoàng, vật dụng sư. Tự ấp cáo mệnh, trinh lận.",
        "dich_nghia": "Thành cao sụp đổ lấp xuống hào sâu, chớ nên dùng quân đội dấy binh. Chỉ nên truyền đạt mệnh lệnh trong ấp nhỏ của mình, dẫu giữ đạo chính cũng đáng tiếc.",
        "tieu_tuong": "Tượng viết: Thành phục vu hoàng, kỳ mệnh loạn dã.",
        "luan_giai": "Thời thái bình đã đến hồi kết thúc để chuyển sang thời quẻ Bĩ loạn lạc. Trật tự cũ sụp đổ, chớ nên dùng vũ lực cưỡng cầu, hãy an phận giữ mình chờ đợi thời thế mới.",
        "loi_khuyen": "Chấp nhận sự thoái trào tất yếu của chu kỳ phát triển, tập trung củng cố nội bộ và bảo toàn sinh lực, không hành động mạo hiểm.",
        "cat_hung": "Hung"
      }
    ]
  },
  "12": {
    "id": 12,
    "code": "000111",
    "name": "Thiên Địa Bĩ",
    "alias": "Thiên Địa Bĩ",
    "chinese": "否",
    "pinyin": "Pǐ",
    "short_meaning": "Trời đất chẳng giao, bế tắc suy vi, người quân tử ẩn nhẫn",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 2.0,
    "score": 2.0,
    "cat_hung": "Đại Hung",
    "thoan_tu": {
      "han": "否：否之匪人，不利君子貞，大往小來。",
      "am_han_viet": "Bĩ: Bĩ chi phỉ nhân, bất lợi quân tử trinh, đại vãng tiểu lai.",
      "dich_nghia": "Quẻ Bĩ bế tắc chẳng phải đạo người, không có lợi cho sự chính bền của người quân tử, người lớn lao dương cương ra đi kẻ nhỏ mọn âm nhu tìm đến.",
      "thoan_truyen": "Thoán viết: Bĩ chi phỉ nhân bất lợi quân tử trinh đại vãng tiểu lai, tắc thiên địa bất giao nhi vạn vật bất thông dã, thượng hạ bất giao nhi thiên hạ vô bang dã. Nội âm nhi ngoại dương, nội nhu nhi ngoại cương, nội tiểu nhân nhi ngoại quân tử. Tiểu nhân đạo trường, quân tử đạo tiêu dã."
    },
    "thuan_tu": "Quẻ Bĩ bế tắc chẳng phải đạo người, không có lợi cho sự chính bền của người quân tử, người lớn lao dương cương ra đi kẻ nhỏ mọn âm nhu tìm đến.",
    "thuan_truyen": "Thoán viết: Bĩ chi phỉ nhân bất lợi quân tử trinh đại vãng tiểu lai, tắc thiên địa bất giao nhi vạn vật bất thông dã, thượng hạ bất giao nhi thiên hạ vô bang dã. Nội âm nhi ngoại dương, nội nhu nhi ngoại cương, nội tiểu nhân nhi ngoại quân tử. Tiểu nhân đạo trường, quân tử đạo tiêu dã.",
    "dai_tuong": "Tượng viết: Thiên địa bất giao, bĩ, quân tử dĩ kiệm đức tị nạn, bất khả vinh dĩ lộc. (Trời đất không giao hòa là quẻ Bĩ, người quân tử noi theo đó mà tiết kiệm đức hạnh để tránh né tai nạn, không màng vinh hoa bổng lộc chốn hiểm nguy).",
    "ung_dung": {
      "tong_quat": "Thời kỳ đen tối bế tắc, trời ở trên bay lên đất ở dưới chìm xuống không có sự giao hòa, tiểu nhân đắc chí quân tử thoái ẩn. Cần giữ mình thanh bạch, ẩn nhẫn chờ thời, tuyệt đối không xuất đầu lộ diện.",
      "su_nghiep": "Công việc ngưng trệ bế tắc, nội bộ mâu thuẫn tranh giành quyền lực, người tài bị chèn ép. Nên giữ thái độ trung lập, tránh xa các cuộc tranh chấp quyền bính để bảo toàn sinh mệnh nghề nghiệp.",
      "tai_chinh": "Thị trường đóng băng suy thoái, nguồn thu cạn kiệt, rủi ro vỡ nợ cao. Cần co cụm phòng thủ, cắt giảm tối đa chi phí vận hành và giữ tiền mặt an toàn.",
      "tinh_cam": "Tình cảm rạn nứt sâu sắc do bất đồng quan điểm và thiếu sự thấu hiểu. Tránh tranh cãi gay gắt dẫn đến đổ vỡ không thể cứu vãn; tạm thời giãn cách để đôi bên bình tâm.",
      "thoi_van": "Vận khí u ám suy vi, dễ mắc bệnh mạn tính hoặc trầm cảm lo âu. Cần giữ lối sống thanh đạm, tĩnh dưỡng tinh thần, chờ đợi thời vận chuyển biến sang hanh thông."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ đen tối bế tắc, trời ở trên bay lên đất ở dưới chìm xuống không có sự giao hòa, tiểu nhân đắc chí quân tử thoái ẩn. Cần giữ mình thanh bạch, ẩn nhẫn chờ thời, tuyệt đối không xuất đầu lộ diện.",
      "su_nghiep": "Công việc ngưng trệ bế tắc, nội bộ mâu thuẫn tranh giành quyền lực, người tài bị chèn ép. Nên giữ thái độ trung lập, tránh xa các cuộc tranh chấp quyền bính để bảo toàn sinh mệnh nghề nghiệp.",
      "tai_chinh": "Thị trường đóng băng suy thoái, nguồn thu cạn kiệt, rủi ro vỡ nợ cao. Cần co cụm phòng thủ, cắt giảm tối đa chi phí vận hành và giữ tiền mặt an toàn.",
      "tinh_cam": "Tình cảm rạn nứt sâu sắc do bất đồng quan điểm và thiếu sự thấu hiểu. Tránh tranh cãi gay gắt dẫn đến đổ vỡ không thể cứu vãn; tạm thời giãn cách để đôi bên bình tâm.",
      "thoi_van": "Vận khí u ám suy vi, dễ mắc bệnh mạn tính hoặc trầm cảm lo âu. Cần giữ lối sống thanh đạm, tĩnh dưỡng tinh thần, chờ đợi thời vận chuyển biến sang hanh thông."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：拔茅茹，以其彙，貞吉，亨。",
        "am_han_viet": "Sơ Lục: Bạt mao như, dĩ kỳ vị, trinh cát, hanh.",
        "dich_nghia": "Nhổ bụi cỏ tranh rễ dính liền nhau từng cụm, giữ đạo chính bền thì tốt lành và hanh thông.",
        "tieu_tuong": "Tượng viết: Bạt mao trinh cát, chí tại quân dã.",
        "luan_giai": "Thời Bĩ mới bắt đầu, các bậc hiền nhân biết liên kết cùng nhau lui về ẩn dật bảo toàn khí tiết, không cấu kết với phường gian nịnh.",
        "loi_khuyen": "Tìm kiếm những người bạn cùng chí hướng trung thực để nương tựa nhau, cùng giữ vững khí tiết và đạo đức trước cám dỗ danh lợi bất chính.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：包承，小人吉，大人否亨。",
        "am_han_viet": "Lục Nhị: Bao thừa, tiểu nhân cát, đại nhân bĩ hanh.",
        "dich_nghia": "Bao dung nịnh bợ luồn cúi, kẻ tiểu nhân thì cho là tốt lành, người đại nhân thà chịu bế tắc mà giữ được sự hanh thông của đạo lý.",
        "tieu_tuong": "Tượng viết: Đại nhân bĩ hanh, bất loạn quần dã.",
        "luan_giai": "Kẻ tiểu nhân sẵn sàng luồn cúi bợ đỡ để mưu cầu danh lợi, còn người đại nhân kiên quyết từ chối sự tha hóa, chịu đựng gian khổ để giữ trọn danh dự.",
        "loi_khuyen": "Không luồn cúi hay thỏa hiệp với cái xấu để cầu danh lợi, giữ vững nhân cách và lòng tự trọng dù phải chịu thiệt thòi trước mắt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：包羞。",
        "am_han_viet": "Lục Tam: Bao tu.",
        "dich_nghia": "Ngậm miệng chịu điều hổ thẹn nhục nhã.",
        "tieu_tuong": "Tượng viết: Bao tu, vị bất đương dã.",
        "luan_giai": "Bất tài bất chính leo lên địa vị cao trong thời loạn, a dua theo kẻ xấu nay bị khinh bỉ, mang nỗi nhục nhã ê chề trong lòng mà không dám nói ra.",
        "loi_khuyen": "Sớm nhận thức hành vi sai trái để dừng lại, ăn năn sửa mình trước khi chuốc lấy sự phỉ nhổ và trừng phạt của dư luận.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：有命無咎，疇離祉。",
        "am_han_viet": "Cửu Tứ: Hữu mệnh vô cữu, trù ly chỉ.",
        "dich_nghia": "Vâng theo mệnh trời hành động thì không có lỗi, đồng bạn cùng được hưởng phúc lành.",
        "tieu_tuong": "Tượng viết: Hữu mệnh vô cữu, chí hành dã.",
        "luan_giai": "Đã bước sang quẻ Càn ở ngoại quái, thời kỳ bế tắc bắt đầu rạn nứt mở ra lối thoát. Người có tài đức ra tay hành động thuận theo mệnh trời thì chuyển nguy thành an.",
        "loi_khuyen": "Nắm bắt thời cơ khi vận bế tắc bắt đầu tan dần, cùng đồng đội triển khai kế hoạch chấn hưng đại nghiệp một cách bài bản.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：休否，大人吉。其亡其亡，繫于苞桑。",
        "am_han_viet": "Cửu Ngũ: Hưu bĩ, đại nhân cát. Kỳ vong kỳ vong, hệ vu bao tang.",
        "dich_nghia": "Chấm dứt thời bế tắc loạn lạc, bậc đại nhân tốt lành. Phải luôn lo sợ tự răn mình: Nguy mất, nguy mất! Thì cơ nghiệp mới bền chặt như buộc vào gốc dâu tằm rễ sâu.",
        "tieu_tuong": "Tượng viết: Đại nhân chi cát, vị chính đương dã.",
        "luan_giai": "Ở ngôi vị chí tôn, bậc anh minh ra tay dẹp tan thời kỳ đen tối bế tắc, lập lại trật tự thái bình. Luôn giữ lòng cảnh giác cao độ thì cơ đồ vững như bàn thạch.",
        "loi_khuyen": "Tập trung cải cách triệt để tổ chức, dẹp bỏ các tàn dư tiêu cực cũ, đồng thời luôn duy trì sự cảnh giác để giữ vững thành quả mới lập.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：傾否，先否後喜。",
        "am_han_viet": "Thượng Cửu: Khuynh bĩ, tiên bĩ hậu hỷ.",
        "dich_nghia": "Lật đổ hoàn toàn thời kỳ bế tắc tăm tối, trước thì bế tắc sau thì mừng vui hớn hở.",
        "tieu_tuong": "Tượng viết: Khuynh bĩ hà khả trường dã, biến tắc thông dã.",
        "luan_giai": "Bế tắc đến cực điểm tất phải chuyển sang thông suốt. Màn đêm dày đặc đã tan biến hoàn toàn nhường chỗ cho bình minh rạng rỡ của thời kỳ phục hưng.",
        "loi_khuyen": "Kiên trì đến giây phút cuối cùng, bóng tối sắp qua đi nhường chỗ cho ánh sáng, chuẩn bị tâm thế hân hoan đón nhận vận hội mới.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：拔茅茹，以其彙，貞吉，亨。",
        "am_han_viet": "Sơ Lục: Bạt mao như, dĩ kỳ vị, trinh cát, hanh.",
        "dich_nghia": "Nhổ bụi cỏ tranh rễ dính liền nhau từng cụm, giữ đạo chính bền thì tốt lành và hanh thông.",
        "tieu_tuong": "Tượng viết: Bạt mao trinh cát, chí tại quân dã.",
        "luan_giai": "Thời Bĩ mới bắt đầu, các bậc hiền nhân biết liên kết cùng nhau lui về ẩn dật bảo toàn khí tiết, không cấu kết với phường gian nịnh.",
        "loi_khuyen": "Tìm kiếm những người bạn cùng chí hướng trung thực để nương tựa nhau, cùng giữ vững khí tiết và đạo đức trước cám dỗ danh lợi bất chính.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：包承，小人吉，大人否亨。",
        "am_han_viet": "Lục Nhị: Bao thừa, tiểu nhân cát, đại nhân bĩ hanh.",
        "dich_nghia": "Bao dung nịnh bợ luồn cúi, kẻ tiểu nhân thì cho là tốt lành, người đại nhân thà chịu bế tắc mà giữ được sự hanh thông của đạo lý.",
        "tieu_tuong": "Tượng viết: Đại nhân bĩ hanh, bất loạn quần dã.",
        "luan_giai": "Kẻ tiểu nhân sẵn sàng luồn cúi bợ đỡ để mưu cầu danh lợi, còn người đại nhân kiên quyết từ chối sự tha hóa, chịu đựng gian khổ để giữ trọn danh dự.",
        "loi_khuyen": "Không luồn cúi hay thỏa hiệp với cái xấu để cầu danh lợi, giữ vững nhân cách và lòng tự trọng dù phải chịu thiệt thòi trước mắt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：包羞。",
        "am_han_viet": "Lục Tam: Bao tu.",
        "dich_nghia": "Ngậm miệng chịu điều hổ thẹn nhục nhã.",
        "tieu_tuong": "Tượng viết: Bao tu, vị bất đương dã.",
        "luan_giai": "Bất tài bất chính leo lên địa vị cao trong thời loạn, a dua theo kẻ xấu nay bị khinh bỉ, mang nỗi nhục nhã ê chề trong lòng mà không dám nói ra.",
        "loi_khuyen": "Sớm nhận thức hành vi sai trái để dừng lại, ăn năn sửa mình trước khi chuốc lấy sự phỉ nhổ và trừng phạt của dư luận.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：有命無咎，疇離祉。",
        "am_han_viet": "Cửu Tứ: Hữu mệnh vô cữu, trù ly chỉ.",
        "dich_nghia": "Vâng theo mệnh trời hành động thì không có lỗi, đồng bạn cùng được hưởng phúc lành.",
        "tieu_tuong": "Tượng viết: Hữu mệnh vô cữu, chí hành dã.",
        "luan_giai": "Đã bước sang quẻ Càn ở ngoại quái, thời kỳ bế tắc bắt đầu rạn nứt mở ra lối thoát. Người có tài đức ra tay hành động thuận theo mệnh trời thì chuyển nguy thành an.",
        "loi_khuyen": "Nắm bắt thời cơ khi vận bế tắc bắt đầu tan dần, cùng đồng đội triển khai kế hoạch chấn hưng đại nghiệp một cách bài bản.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：休否，大人吉。其亡其亡，繫于苞桑。",
        "am_han_viet": "Cửu Ngũ: Hưu bĩ, đại nhân cát. Kỳ vong kỳ vong, hệ vu bao tang.",
        "dich_nghia": "Chấm dứt thời bế tắc loạn lạc, bậc đại nhân tốt lành. Phải luôn lo sợ tự răn mình: Nguy mất, nguy mất! Thì cơ nghiệp mới bền chặt như buộc vào gốc dâu tằm rễ sâu.",
        "tieu_tuong": "Tượng viết: Đại nhân chi cát, vị chính đương dã.",
        "luan_giai": "Ở ngôi vị chí tôn, bậc anh minh ra tay dẹp tan thời kỳ đen tối bế tắc, lập lại trật tự thái bình. Luôn giữ lòng cảnh giác cao độ thì cơ đồ vững như bàn thạch.",
        "loi_khuyen": "Tập trung cải cách triệt để tổ chức, dẹp bỏ các tàn dư tiêu cực cũ, đồng thời luôn duy trì sự cảnh giác để giữ vững thành quả mới lập.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：傾否，先否後喜。",
        "am_han_viet": "Thượng Cửu: Khuynh bĩ, tiên bĩ hậu hỷ.",
        "dich_nghia": "Lật đổ hoàn toàn thời kỳ bế tắc tăm tối, trước thì bế tắc sau thì mừng vui hớn hở.",
        "tieu_tuong": "Tượng viết: Khuynh bĩ hà khả trường dã, biến tắc thông dã.",
        "luan_giai": "Bế tắc đến cực điểm tất phải chuyển sang thông suốt. Màn đêm dày đặc đã tan biến hoàn toàn nhường chỗ cho bình minh rạng rỡ của thời kỳ phục hưng.",
        "loi_khuyen": "Kiên trì đến giây phút cuối cùng, bóng tối sắp qua đi nhường chỗ cho ánh sáng, chuẩn bị tâm thế hân hoan đón nhận vận hội mới.",
        "cat_hung": "Cát"
      }
    ]
  },
  "13": {
    "id": 13,
    "code": "101111",
    "name": "Thiên Hỏa Đồng Nhân",
    "alias": "Thiên Hỏa Đồng Nhân",
    "chinese": "同人",
    "pinyin": "Tóng rén",
    "short_meaning": "Đồng tâm hiệp lực, hòa đồng kết bạn cùng chí hướng đại đồng",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 9.4,
    "score": 9.4,
    "cat_hung": "Đại Cát",
    "thoan_tu": {
      "han": "同人：同人于野，亨。利涉大川，利君子貞。",
      "am_han_viet": "Đồng Nhân: Đồng nhân vu dã, hanh. Lợi thiệp đại xuyên, lợi quân tử trinh.",
      "dich_nghia": "Quẻ Đồng Nhân hòa đồng với mọi người nơi đồng nội mênh mông, hanh thông. Có lợi cho việc lội qua sông lớn, có lợi cho sự bền vững chính trực của người quân tử.",
      "thoan_truyen": "Thoán viết: Đồng nhân, nhu đắc vị đắc trung nhi ứng hồ càn, viết đồng nhân. Đồng nhân vu dã hanh lợi thiệp đại xuyên, càn hành dã. Văn minh dĩ kiện, trung chính nhi ứng, quân tử chính dã. Duy quân tử vi năng thông thiên hạ chi chí."
    },
    "thuan_tu": "Quẻ Đồng Nhân hòa đồng với mọi người nơi đồng nội mênh mông, hanh thông. Có lợi cho việc lội qua sông lớn, có lợi cho sự bền vững chính trực của người quân tử.",
    "thuan_truyen": "Thoán viết: Đồng nhân, nhu đắc vị đắc trung nhi ứng hồ càn, viết đồng nhân. Đồng nhân vu dã hanh lợi thiệp đại xuyên, càn hành dã. Văn minh dĩ kiện, trung chính nhi ứng, quân tử chính dã. Duy quân tử vi năng thông thiên hạ chi chí.",
    "dai_tuong": "Tượng viết: Thiên dữ hỏa, đồng nhân, quân tử dĩ loại tộc biện vật. (Trời cùng với lửa cùng bừng sáng hướng lên là quẻ Đồng Nhân, người quân tử noi theo đó mà phân định rõ ràng các dòng tộc và phân biệt vạn vật để đối xử hòa hợp).",
    "ung_dung": {
      "tong_quat": "Thời vận đại đoàn kết, tinh thần đại đồng bác ái, quy tụ nhân tài và kết giao bạn hiền khắp bốn phương. Đặt lợi ích chung lên trên hết, hợp tác chân thành ắt lập nên công trạng hiển hách.",
      "su_nghiep": "Mở rộng liên minh hợp tác doanh nghiệp, xây dựng tinh thần đồng đội vững mạnh, các thành viên đồng tâm hiệp lực vượt qua mọi rào cản thử thách của thị trường.",
      "tai_chinh": "Góp vốn cổ phần minh bạch, liên doanh phát triển các dự án quy mô lớn. Chia sẻ lợi ích công bằng và tôn trọng hợp đồng kinh tế sẽ đem lại nguồn doanh thu khổng lồ.",
      "tinh_cam": "Tình bạn và tình yêu gắn kết sâu sắc trên nền tảng thấu hiểu và tôn trọng lý tưởng của nhau. Đôi lứa đồng vợ đồng chồng tát biển Đông cũng cạn.",
      "thoi_van": "Giao tiếp xã hội rộng mở, tinh thần phấn chấn yêu đời, nhân duyên thịnh vượng. Sức khỏe sung mãn, tâm trí sáng suốt minh mẫn."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận đại đoàn kết, tinh thần đại đồng bác ái, quy tụ nhân tài và kết giao bạn hiền khắp bốn phương. Đặt lợi ích chung lên trên hết, hợp tác chân thành ắt lập nên công trạng hiển hách.",
      "su_nghiep": "Mở rộng liên minh hợp tác doanh nghiệp, xây dựng tinh thần đồng đội vững mạnh, các thành viên đồng tâm hiệp lực vượt qua mọi rào cản thử thách của thị trường.",
      "tai_chinh": "Góp vốn cổ phần minh bạch, liên doanh phát triển các dự án quy mô lớn. Chia sẻ lợi ích công bằng và tôn trọng hợp đồng kinh tế sẽ đem lại nguồn doanh thu khổng lồ.",
      "tinh_cam": "Tình bạn và tình yêu gắn kết sâu sắc trên nền tảng thấu hiểu và tôn trọng lý tưởng của nhau. Đôi lứa đồng vợ đồng chồng tát biển Đông cũng cạn.",
      "thoi_van": "Giao tiếp xã hội rộng mở, tinh thần phấn chấn yêu đời, nhân duyên thịnh vượng. Sức khỏe sung mãn, tâm trí sáng suốt minh mẫn."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：同人于門，無咎。",
        "am_han_viet": "Sơ Cửu: Đồng nhân vu môn, vô cữu.",
        "dich_nghia": "Hòa đồng cùng mọi người ngay từ ngoài cửa ngõ, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Xuất môn đồng nhân, hựu thùy cữu dã.",
        "luan_giai": "Hào sơ ở vị trí bắt đầu, vừa bước ra khỏi cửa đã mở lòng kết giao hòa đồng với thiên hạ, không tư tâm bè phái hẹp hòi thì giữ trọn sự trong sáng.",
        "loi_khuyen": "Giữ thái độ cởi mở chan hòa với tất cả mọi người ngay từ buổi đầu gặp gỡ, tránh định kiến và phân biệt đối xử.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：同人于宗，吝。",
        "am_han_viet": "Lục Nhị: Đồng nhân vu tông, lận.",
        "dich_nghia": "Chỉ hòa đồng kết thân hẹp hòi trong phạm vi dòng họ gia tộc của mình, đáng tiếc hẹp hòi thay.",
        "tieu_tuong": "Tượng viết: Đồng nhân vu tông, lận đạo dã.",
        "luan_giai": "Là hào âm duy nhất trong quẻ đắc trung nhưng chỉ lo kết thân cục bộ với hào Cửu Ngũ, co cụm bè phái họ hàng làm mất đi tinh thần đại đồng rộng mở.",
        "loi_khuyen": "Xóa bỏ tư tưởng cục bộ địa phương hay chủ nghĩa gia đình trị trong công việc, mở rộng cơ hội phát triển cho mọi người có năng lực.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：伏戎于莽，升其高陵，三歲不興。",
        "am_han_viet": "Cửu Tam: Phục nhung vu mãng, thăng kỳ cao lăng, tam tuế bất hưng.",
        "dich_nghia": "Mai phục quân lính trong bụi rậm, trèo lên gò đất cao dòm ngó, suốt ba năm không dám dấy binh hành động.",
        "tieu_tuong": "Tượng viết: Phục nhung vu mãng, địch cương dã. Tam tuế bất hưng, an hành dã.",
        "luan_giai": "Nghi kỵ ngờ vực người khác, nuôi dã tâm tranh đoạt nhưng đối phương quá cương cường chính đại nên chỉ dám rình rập, tự chuốc lấy sự bế tắc khổ sở.",
        "loi_khuyen": "Từ bỏ thói nghi kỵ và mưu mô ám hại sau lưng người khác, đối xử thẳng thắn minh bạch để giải tỏa những bức xúc trong lòng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：乘其墉，弗克攻，吉。",
        "am_han_viet": "Cửu Tứ: Thừa kỳ dung, phất khắc công, cát.",
        "dich_nghia": "Trèo lên bờ thành định tấn công, nhưng nhận ra lẽ phải liền dừng lại không đánh nữa, tốt lành.",
        "tieu_tuong": "Tượng viết: Thừa kỳ dung, nghĩa phất khắc dã. Kỳ cát, khốn nhi phản tắc dã.",
        "luan_giai": "Cương cường manh động định tranh giành, nhưng kịp thời hồi tâm chuyển ý, nhận thức được lẽ công bằng đạo lý mà dừng bước chiến tranh, giữ được hòa bình.",
        "loi_khuyen": "Kịp thời dừng lại các hành động cạnh tranh không lành mạnh, chọn giải pháp đàm phán hòa giải để tránh tổn hại khôn lường.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：同人，先號咷而后笑，大師克相遇。",
        "am_han_viet": "Cửu Ngũ: Đồng nhân, tiên hào đào nhi hậu tiếu, đại sư khắc tương ngộ.",
        "dich_nghia": "Hòa đồng cùng người tri kỷ, trước thì gào khóc đau xót sau thì cười vui rạng rỡ, đại quân chiến thắng phá tan ngăn cách để gặp gỡ nhau.",
        "tieu_tuong": "Tượng viết: Đồng nhân chi tiên, dĩ trung trực dã. Đại sư tương ngộ, ngôn tương khắc dã.",
        "luan_giai": "Hai bậc đại nhân chí đồng đạo hợp bị gian nan cách trở, trải qua bao đau đớn thử thách mới đánh tan mưu đồ ly gián để sum họp trong niềm vui vô bờ.",
        "loi_khuyen": "Kiên định giữ trọn niềm tin với người bạn tri kỷ và lý tưởng cao đẹp, kiên cường vượt qua thử thách để đón nhận ngày hội ngộ vinh quang.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：同人于郊，無悔。",
        "am_han_viet": "Thượng Cửu: Đồng nhân vu giao, vô hối.",
        "dich_nghia": "Hòa đồng cùng người nơi đồng nội xa xôi hẻo lánh, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Đồng nhân vu giao, chí vị đắc dã.",
        "luan_giai": "Ở vị trí chót quẻ ngoài cõi xa, tuy chưa đạt được lý tưởng đại đồng khắp thiên hạ nhưng giữ được sự hòa mục thanh nhàn với xóm làng, lòng thanh thản.",
        "loi_khuyen": "Hài lòng với các mối quan hệ chân thành bình dị hiện tại, giữ tâm hồn thanh cao an lạc mà không cần bon chen tranh danh đoạt lợi.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：同人于門，無咎。",
        "am_han_viet": "Sơ Cửu: Đồng nhân vu môn, vô cữu.",
        "dich_nghia": "Hòa đồng cùng mọi người ngay từ ngoài cửa ngõ, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Xuất môn đồng nhân, hựu thùy cữu dã.",
        "luan_giai": "Hào sơ ở vị trí bắt đầu, vừa bước ra khỏi cửa đã mở lòng kết giao hòa đồng với thiên hạ, không tư tâm bè phái hẹp hòi thì giữ trọn sự trong sáng.",
        "loi_khuyen": "Giữ thái độ cởi mở chan hòa với tất cả mọi người ngay từ buổi đầu gặp gỡ, tránh định kiến và phân biệt đối xử.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：同人于宗，吝。",
        "am_han_viet": "Lục Nhị: Đồng nhân vu tông, lận.",
        "dich_nghia": "Chỉ hòa đồng kết thân hẹp hòi trong phạm vi dòng họ gia tộc của mình, đáng tiếc hẹp hòi thay.",
        "tieu_tuong": "Tượng viết: Đồng nhân vu tông, lận đạo dã.",
        "luan_giai": "Là hào âm duy nhất trong quẻ đắc trung nhưng chỉ lo kết thân cục bộ với hào Cửu Ngũ, co cụm bè phái họ hàng làm mất đi tinh thần đại đồng rộng mở.",
        "loi_khuyen": "Xóa bỏ tư tưởng cục bộ địa phương hay chủ nghĩa gia đình trị trong công việc, mở rộng cơ hội phát triển cho mọi người có năng lực.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：伏戎于莽，升其高陵，三歲不興。",
        "am_han_viet": "Cửu Tam: Phục nhung vu mãng, thăng kỳ cao lăng, tam tuế bất hưng.",
        "dich_nghia": "Mai phục quân lính trong bụi rậm, trèo lên gò đất cao dòm ngó, suốt ba năm không dám dấy binh hành động.",
        "tieu_tuong": "Tượng viết: Phục nhung vu mãng, địch cương dã. Tam tuế bất hưng, an hành dã.",
        "luan_giai": "Nghi kỵ ngờ vực người khác, nuôi dã tâm tranh đoạt nhưng đối phương quá cương cường chính đại nên chỉ dám rình rập, tự chuốc lấy sự bế tắc khổ sở.",
        "loi_khuyen": "Từ bỏ thói nghi kỵ và mưu mô ám hại sau lưng người khác, đối xử thẳng thắn minh bạch để giải tỏa những bức xúc trong lòng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：乘其墉，弗克攻，吉。",
        "am_han_viet": "Cửu Tứ: Thừa kỳ dung, phất khắc công, cát.",
        "dich_nghia": "Trèo lên bờ thành định tấn công, nhưng nhận ra lẽ phải liền dừng lại không đánh nữa, tốt lành.",
        "tieu_tuong": "Tượng viết: Thừa kỳ dung, nghĩa phất khắc dã. Kỳ cát, khốn nhi phản tắc dã.",
        "luan_giai": "Cương cường manh động định tranh giành, nhưng kịp thời hồi tâm chuyển ý, nhận thức được lẽ công bằng đạo lý mà dừng bước chiến tranh, giữ được hòa bình.",
        "loi_khuyen": "Kịp thời dừng lại các hành động cạnh tranh không lành mạnh, chọn giải pháp đàm phán hòa giải để tránh tổn hại khôn lường.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：同人，先號咷而后笑，大師克相遇。",
        "am_han_viet": "Cửu Ngũ: Đồng nhân, tiên hào đào nhi hậu tiếu, đại sư khắc tương ngộ.",
        "dich_nghia": "Hòa đồng cùng người tri kỷ, trước thì gào khóc đau xót sau thì cười vui rạng rỡ, đại quân chiến thắng phá tan ngăn cách để gặp gỡ nhau.",
        "tieu_tuong": "Tượng viết: Đồng nhân chi tiên, dĩ trung trực dã. Đại sư tương ngộ, ngôn tương khắc dã.",
        "luan_giai": "Hai bậc đại nhân chí đồng đạo hợp bị gian nan cách trở, trải qua bao đau đớn thử thách mới đánh tan mưu đồ ly gián để sum họp trong niềm vui vô bờ.",
        "loi_khuyen": "Kiên định giữ trọn niềm tin với người bạn tri kỷ và lý tưởng cao đẹp, kiên cường vượt qua thử thách để đón nhận ngày hội ngộ vinh quang.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：同人于郊，無悔。",
        "am_han_viet": "Thượng Cửu: Đồng nhân vu giao, vô hối.",
        "dich_nghia": "Hòa đồng cùng người nơi đồng nội xa xôi hẻo lánh, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Đồng nhân vu giao, chí vị đắc dã.",
        "luan_giai": "Ở vị trí chót quẻ ngoài cõi xa, tuy chưa đạt được lý tưởng đại đồng khắp thiên hạ nhưng giữ được sự hòa mục thanh nhàn với xóm làng, lòng thanh thản.",
        "loi_khuyen": "Hài lòng với các mối quan hệ chân thành bình dị hiện tại, giữ tâm hồn thanh cao an lạc mà không cần bon chen tranh danh đoạt lợi.",
        "cat_hung": "Bình"
      }
    ]
  },
  "14": {
    "id": 14,
    "code": "111101",
    "name": "Hỏa Thiên Đại Hữu",
    "alias": "Hỏa Thiên Đại Hữu",
    "chinese": "大有",
    "pinyin": "Dà yǒu",
    "short_meaning": "Sở hữu lớn lao, mặt trời giữa trời, tài lộc quang minh thịnh vượng",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 9.8,
    "score": 9.8,
    "cat_hung": "Thượng Cát",
    "thoan_tu": {
      "han": "大有：元亨。",
      "am_han_viet": "Đại Hữu: Nguyên hanh.",
      "dich_nghia": "Quẻ Đại Hữu khởi đầu lớn lao vĩ đại và hanh thông tột bực.",
      "thoan_truyen": "Thoán viết: Đại hữu, nhu đắc tôn vị đại trung nhi thượng hạ ứng chi, viết đại hữu. Kỳ đức cương kiện nhi văn minh, ứng hồ thiên nhi thời hành, thị dĩ nguyên hanh."
    },
    "thuan_tu": "Quẻ Đại Hữu khởi đầu lớn lao vĩ đại và hanh thông tột bực.",
    "thuan_truyen": "Thoán viết: Đại hữu, nhu đắc tôn vị đại trung nhi thượng hạ ứng chi, viết đại hữu. Kỳ đức cương kiện nhi văn minh, ứng hồ thiên nhi thời hành, thị dĩ nguyên hanh.",
    "dai_tuong": "Tượng viết: Hỏa tại thiên thượng, đại hữu, quân tử dĩ át ác dương thiện, thuận thiên hưu mệnh. (Lửa sáng bừng trên trời cao chiếu rọi muôn phương là quẻ Đại Hữu, người quân tử noi theo đó mà ngăn chặn điều ác tuyên dương điều thiện, thuận theo mệnh trời tốt lành).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Đại Hữu tượng trưng cho sự sở hữu to lớn cả về của cải vật chất lẫn danh vọng đức độ, như mặt trời tỏa sáng rực rỡ giữa trưa. Cần giữ lòng khiêm cung, đem của cải giúp ích cho đời để phúc lộc trường tồn.",
      "su_nghiep": "Sự nghiệp đạt đỉnh cao chói lọi, tài năng và uy tín được xã hội công nhận rộng rãi. Đảm nhiệm các vị trí lãnh đạo then chốt, gặt hái thành tựu phi thường.",
      "tai_chinh": "Tài chính cực thịnh, của cải tích lũy dồi dào, doanh thu tăng trưởng vượt bậc. Nên trích ngân sách làm việc thiện nguyện xã hội để tích đức cho con cháu mai sau.",
      "tinh_cam": "Gia đình thịnh vượng hạnh phúc, con cháu vinh hiển hiếu thảo, vợ chồng hòa thuận tương kính. Hôn nhân đem lại danh gia vọng tộc vẻ vang.",
      "thoi_van": "Sinh khí dồi dào, sắc mặt rạng ngời tươi sáng, tràn đầy phúc khí. Chú ý giữ gìn tim mạch và mắt, tránh làm việc dưới ánh nắng gay gắt kéo dài."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Đại Hữu tượng trưng cho sự sở hữu to lớn cả về của cải vật chất lẫn danh vọng đức độ, như mặt trời tỏa sáng rực rỡ giữa trưa. Cần giữ lòng khiêm cung, đem của cải giúp ích cho đời để phúc lộc trường tồn.",
      "su_nghiep": "Sự nghiệp đạt đỉnh cao chói lọi, tài năng và uy tín được xã hội công nhận rộng rãi. Đảm nhiệm các vị trí lãnh đạo then chốt, gặt hái thành tựu phi thường.",
      "tai_chinh": "Tài chính cực thịnh, của cải tích lũy dồi dào, doanh thu tăng trưởng vượt bậc. Nên trích ngân sách làm việc thiện nguyện xã hội để tích đức cho con cháu mai sau.",
      "tinh_cam": "Gia đình thịnh vượng hạnh phúc, con cháu vinh hiển hiếu thảo, vợ chồng hòa thuận tương kính. Hôn nhân đem lại danh gia vọng tộc vẻ vang.",
      "thoi_van": "Sinh khí dồi dào, sắc mặt rạng ngời tươi sáng, tràn đầy phúc khí. Chú ý giữ gìn tim mạch và mắt, tránh làm việc dưới ánh nắng gay gắt kéo dài."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：無交害，匪咎，艱則無咎。",
        "am_han_viet": "Sơ Cửu: Vô giao hại, phỉ cữu, gian tắc vô cữu.",
        "dich_nghia": "Chưa có sự qua lại giao thiệp gây tổn hại cho ai, chẳng phải lỗi lầm gì, biết giữ lòng thận trọng gian nan thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Đại hữu sơ cửu, vô giao hại dã.",
        "luan_giai": "Mới bắt đầu giàu có sở hữu, chưa bị thói hư tật xấu của đồng tiền cám dỗ, biết giữ mình khiêm tốn giản dị thì bảo toàn được sự trong sạch ban đầu.",
        "loi_khuyen": "Giữ lối sống khiêm tốn giản dị ngay từ khi mới gặt hái thành công ban đầu, tránh xa thói xa hoa khoe khoang của cải.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：大車以載，有攸往，無咎。",
        "am_han_viet": "Cửu Nhị: Đại xa dĩ tái, hữu du vãng, vô cữu.",
        "dich_nghia": "Dùng xe lớn để chở đầy của cải nặng nề, có nơi để tiến bước, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Đại xa dĩ tái, tích trung bất bại dã.",
        "luan_giai": "Đắc trung cương kiện, năng lực gánh vác việc lớn phi thường như xe lớn chở nặng ngàn cân không nghiêng đổ, vận tải của cải nuôi sống muôn dân.",
        "loi_khuyen": "Tự tin đảm nhận những dự án trọng điểm đòi hỏi nguồn lực lớn, tổ chức hậu cần và vận tải chu đáo để bảo đảm thành công.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：公用亨于天子，小人弗克。",
        "am_han_viet": "Cửu Tam: Công dụng hanh vu thiên tử, tiểu nhân phất khắc.",
        "dich_nghia": "Bậc vương công đem của cải của mình dâng cống hiến lên đấng thiên tử, kẻ tiểu nhân hẹp hòi chẳng thể làm được điều ấy.",
        "tieu_tuong": "Tượng viết: Công dụng hanh vu thiên tử, tiểu nhân hại dã.",
        "luan_giai": "Sở hữu của cải lớn nhưng biết cống hiến cho đất nước và nhân dân, không giữ lòng tham lam ích kỷ. Bậc đại nhân quảng đại ắt được trời đất phù hộ.",
        "loi_khuyen": "Dùng tài sản và nguồn lực của mình để cống hiến cho các mục tiêu công ích xã hội, nâng cao vị thế và uy tín cao quý của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：匪其彭，無咎。",
        "am_han_viet": "Cửu Tứ: Phỉ kỳ bành, vô cữu.",
        "dich_nghia": "Không khoe khoang phô trương sự giàu thịnh của mình, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Phỉ kỳ bành vô cữu, minh biện triết dã.",
        "luan_giai": "Ở vị trí kề cận ngôi vua, giàu sang tột bậc nhưng biết khéo léo che bớt ánh sáng chói lọi, không lấn lướt quân vương, sáng suốt tự bảo vệ mình.",
        "loi_khuyen": "Ẩn bớt sự giàu sang và quyền lực của mình, tránh phô trương lộ liễu làm nảy sinh lòng ghen ghét đố kỵ từ những người xung quanh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：厥孚交如，威如，吉。",
        "am_han_viet": "Lục Ngũ: Quyết phu giao như, uy như, cát.",
        "dich_nghia": "Lấy lòng thành tín mà kết giao gắn bó chan hòa, lại giữ được uy nghi đức độ trang nghiêm, tốt lành.",
        "tieu_tuong": "Tượng viết: Quyết phu giao như, tín dĩ phát chí dã. Uy như chi cát, dị nhi vô bị dã.",
        "luan_giai": "Hào âm duy nhất ngự trị ở ngôi chí tôn, lãnh đạo bằng đức độ khoan dung và lòng thành tín nhưng vẫn giữ được sự uy nghiêm mực thước, muôn người kính phục.",
        "loi_khuyen": "Kết hợp hài hòa giữa sự thân thiện gần gũi với nhân viên và kỷ cương nghiêm minh của người lãnh đạo để tạo dựng quyền uy chân chính.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：自天祐之，吉無不利。",
        "am_han_viet": "Thượng Cửu: Tự thiên hựu chi, cát vô bất lợi.",
        "dich_nghia": "Được trời xanh che chở phù hộ cho, tốt lành không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Đại hữu thượng cửu, tự thiên hựu dã.",
        "luan_giai": "Ở tột cùng quẻ Đại Hữu nhưng giữ trọn đức khiêm nhường tôn kính người hiền, thuận theo đạo trời giúp đời nên được trời đất quỷ thần phù hộ, đại phúc đại thọ.",
        "loi_khuyen": "Luôn hành xử thuận theo đạo trời và lòng dân, lấy đức độ phụng sự xã hội thì phúc lộc và may mắn tự nhiên tràn ngập cuộc đời.",
        "cat_hung": "Thượng Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：無交害，匪咎，艱則無咎。",
        "am_han_viet": "Sơ Cửu: Vô giao hại, phỉ cữu, gian tắc vô cữu.",
        "dich_nghia": "Chưa có sự qua lại giao thiệp gây tổn hại cho ai, chẳng phải lỗi lầm gì, biết giữ lòng thận trọng gian nan thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Đại hữu sơ cửu, vô giao hại dã.",
        "luan_giai": "Mới bắt đầu giàu có sở hữu, chưa bị thói hư tật xấu của đồng tiền cám dỗ, biết giữ mình khiêm tốn giản dị thì bảo toàn được sự trong sạch ban đầu.",
        "loi_khuyen": "Giữ lối sống khiêm tốn giản dị ngay từ khi mới gặt hái thành công ban đầu, tránh xa thói xa hoa khoe khoang của cải.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：大車以載，有攸往，無咎。",
        "am_han_viet": "Cửu Nhị: Đại xa dĩ tái, hữu du vãng, vô cữu.",
        "dich_nghia": "Dùng xe lớn để chở đầy của cải nặng nề, có nơi để tiến bước, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Đại xa dĩ tái, tích trung bất bại dã.",
        "luan_giai": "Đắc trung cương kiện, năng lực gánh vác việc lớn phi thường như xe lớn chở nặng ngàn cân không nghiêng đổ, vận tải của cải nuôi sống muôn dân.",
        "loi_khuyen": "Tự tin đảm nhận những dự án trọng điểm đòi hỏi nguồn lực lớn, tổ chức hậu cần và vận tải chu đáo để bảo đảm thành công.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：公用亨于天子，小人弗克。",
        "am_han_viet": "Cửu Tam: Công dụng hanh vu thiên tử, tiểu nhân phất khắc.",
        "dich_nghia": "Bậc vương công đem của cải của mình dâng cống hiến lên đấng thiên tử, kẻ tiểu nhân hẹp hòi chẳng thể làm được điều ấy.",
        "tieu_tuong": "Tượng viết: Công dụng hanh vu thiên tử, tiểu nhân hại dã.",
        "luan_giai": "Sở hữu của cải lớn nhưng biết cống hiến cho đất nước và nhân dân, không giữ lòng tham lam ích kỷ. Bậc đại nhân quảng đại ắt được trời đất phù hộ.",
        "loi_khuyen": "Dùng tài sản và nguồn lực của mình để cống hiến cho các mục tiêu công ích xã hội, nâng cao vị thế và uy tín cao quý của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：匪其彭，無咎。",
        "am_han_viet": "Cửu Tứ: Phỉ kỳ bành, vô cữu.",
        "dich_nghia": "Không khoe khoang phô trương sự giàu thịnh của mình, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Phỉ kỳ bành vô cữu, minh biện triết dã.",
        "luan_giai": "Ở vị trí kề cận ngôi vua, giàu sang tột bậc nhưng biết khéo léo che bớt ánh sáng chói lọi, không lấn lướt quân vương, sáng suốt tự bảo vệ mình.",
        "loi_khuyen": "Ẩn bớt sự giàu sang và quyền lực của mình, tránh phô trương lộ liễu làm nảy sinh lòng ghen ghét đố kỵ từ những người xung quanh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：厥孚交如，威如，吉。",
        "am_han_viet": "Lục Ngũ: Quyết phu giao như, uy như, cát.",
        "dich_nghia": "Lấy lòng thành tín mà kết giao gắn bó chan hòa, lại giữ được uy nghi đức độ trang nghiêm, tốt lành.",
        "tieu_tuong": "Tượng viết: Quyết phu giao như, tín dĩ phát chí dã. Uy như chi cát, dị nhi vô bị dã.",
        "luan_giai": "Hào âm duy nhất ngự trị ở ngôi chí tôn, lãnh đạo bằng đức độ khoan dung và lòng thành tín nhưng vẫn giữ được sự uy nghiêm mực thước, muôn người kính phục.",
        "loi_khuyen": "Kết hợp hài hòa giữa sự thân thiện gần gũi với nhân viên và kỷ cương nghiêm minh của người lãnh đạo để tạo dựng quyền uy chân chính.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：自天祐之，吉無不利。",
        "am_han_viet": "Thượng Cửu: Tự thiên hựu chi, cát vô bất lợi.",
        "dich_nghia": "Được trời xanh che chở phù hộ cho, tốt lành không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Đại hữu thượng cửu, tự thiên hựu dã.",
        "luan_giai": "Ở tột cùng quẻ Đại Hữu nhưng giữ trọn đức khiêm nhường tôn kính người hiền, thuận theo đạo trời giúp đời nên được trời đất quỷ thần phù hộ, đại phúc đại thọ.",
        "loi_khuyen": "Luôn hành xử thuận theo đạo trời và lòng dân, lấy đức độ phụng sự xã hội thì phúc lộc và may mắn tự nhiên tràn ngập cuộc đời.",
        "cat_hung": "Thượng Cát"
      }
    ]
  },
  "15": {
    "id": 15,
    "code": "001000",
    "name": "Địa Sơn Khiêm",
    "alias": "Địa Sơn Khiêm",
    "chinese": "謙",
    "pinyin": "Qiān",
    "short_meaning": "Khiêm nhường đức độ, núi ở dưới đất, không gì không lợi",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 9.7,
    "score": 9.7,
    "cat_hung": "Thượng Cát",
    "thoan_tu": {
      "han": "謙：亨，君子有終。",
      "am_han_viet": "Khiêm: Hanh, quân tử hữu chung.",
      "dich_nghia": "Quẻ Khiêm hanh thông, người quân tử giữ trọn đạo khiêm nhường tất có kết cục tốt đẹp muôn đời.",
      "thoan_truyen": "Thoán viết: Khiêm hanh, thiên đạo hạ tế nhi quang minh, địa đạo ti nhi thượng hành. Thiên đạo khuy doanh nhi ích khiêm, địa đạo biến doanh nhi lưu khiêm, quỷ thần hại doanh nhi phúc khiêm, nhân đạo ố doanh nhi ái khiêm. Khiêm tôn nhi quang, ti nhi bất khả du, quân tử chi chung dã."
    },
    "thuan_tu": "Quẻ Khiêm hanh thông, người quân tử giữ trọn đạo khiêm nhường tất có kết cục tốt đẹp muôn đời.",
    "thuan_truyen": "Thoán viết: Khiêm hanh, thiên đạo hạ tế nhi quang minh, địa đạo ti nhi thượng hành. Thiên đạo khuy doanh nhi ích khiêm, địa đạo biến doanh nhi lưu khiêm, quỷ thần hại doanh nhi phúc khiêm, nhân đạo ố doanh nhi ái khiêm. Khiêm tôn nhi quang, ti nhi bất khả du, quân tử chi chung dã.",
    "dai_tuong": "Tượng viết: Địa trung hữu sơn, khiêm, quân tử dĩ phẫu đa ích quả, xứng vật bình thi. (Trong lòng đất sâu có chứa ngọn núi cao ngất là quẻ Khiêm, người quân tử noi theo đó mà bớt chỗ thừa bù chỗ thiếu, cân nhắc vạn vật để san sẻ thi ân công bằng).",
    "ung_dung": {
      "tong_quat": "Quẻ duy nhất trong 64 quẻ Chu Dịch mà cả 6 hào đều tốt lành (toàn cát), tượng trưng cho đức tính khiêm tốn sâu dày. Núi dù cao ngất nhưng chịu nép mình dưới mặt đất bao la, càng khiêm nhường càng rạng rỡ vẻ vang.",
      "su_nghiep": "Sự nghiệp phát triển bền vững dài lâu, được đồng nghiệp nể phục và cấp trên nâng đỡ. Càng lên cao càng hạ mình lắng nghe thì uy tín càng vững như bàn thạch.",
      "tai_chinh": "Tài chính ổn định thịnh vượng, không khoe khoang tài sản giúp tránh xa tai họa trộm cướp và ghen ghét. Biết san sẻ của cải làm từ thiện sẽ tích phúc báo sâu dày.",
      "tinh_cam": "Gia đạo hòa thuận an vui, vợ chồng nhường nhịn tôn trọng lẫn nhau. Tình cảm đằm thắm không sóng gió, đôi lứa thấu hiểu bao dung trọn vẹn.",
      "thoi_van": "Tâm hồn thanh tịnh an lạc, ít bệnh tật tai ương, sống thọ và hưởng phúc an nhàn. Đi đến đâu cũng được mọi người quý mến chào đón nồng nhiệt."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Quẻ duy nhất trong 64 quẻ Chu Dịch mà cả 6 hào đều tốt lành (toàn cát), tượng trưng cho đức tính khiêm tốn sâu dày. Núi dù cao ngất nhưng chịu nép mình dưới mặt đất bao la, càng khiêm nhường càng rạng rỡ vẻ vang.",
      "su_nghiep": "Sự nghiệp phát triển bền vững dài lâu, được đồng nghiệp nể phục và cấp trên nâng đỡ. Càng lên cao càng hạ mình lắng nghe thì uy tín càng vững như bàn thạch.",
      "tai_chinh": "Tài chính ổn định thịnh vượng, không khoe khoang tài sản giúp tránh xa tai họa trộm cướp và ghen ghét. Biết san sẻ của cải làm từ thiện sẽ tích phúc báo sâu dày.",
      "tinh_cam": "Gia đạo hòa thuận an vui, vợ chồng nhường nhịn tôn trọng lẫn nhau. Tình cảm đằm thắm không sóng gió, đôi lứa thấu hiểu bao dung trọn vẹn.",
      "thoi_van": "Tâm hồn thanh tịnh an lạc, ít bệnh tật tai ương, sống thọ và hưởng phúc an nhàn. Đi đến đâu cũng được mọi người quý mến chào đón nồng nhiệt."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：謙謙君子，用涉大川，吉。",
        "am_han_viet": "Sơ Lục: Khiêm khiêm quân tử, dụng thiệp đại xuyên, cát.",
        "dich_nghia": "Người quân tử khiêm nhường lại thêm khiêm nhường, dùng đức ấy mà lội qua sông lớn hiểm trở thì tốt lành.",
        "tieu_tuong": "Tượng viết: Khiêm khiêm quân tử, ti dĩ tự mục dã.",
        "luan_giai": "Ở vị trí thấp nhất lại giữ đức khiêm nhường tột bậc, dùng sự nhún nhường để tu dưỡng bản thân, dẫu đương đầu với gian nan hiểm trở cũng vượt qua bình an.",
        "loi_khuyen": "Giữ thái độ khiêm tốn nhún nhường trong mọi hoàn cảnh, lấy sự nhẫn nại làm vũ khí để vượt qua các chướng ngại lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：鳴謙，貞吉。",
        "am_han_viet": "Lục Nhị: Minh khiêm, trinh cát.",
        "dich_nghia": "Tiếng tăm khiêm nhường vang xa được muôn người đồng thanh ca ngợi, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Minh khiêm trinh cát, trung tâm đắc dã.",
        "luan_giai": "Đắc trung ở nội quái, đức khiêm nhường chân thật từ tận đáy lòng phát lộ ra ngoài, tiếng thơm lan tỏa khắp nơi, được nhân dân yêu mến kính trọng.",
        "loi_khuyen": "Thực hành đức khiêm tốn xuất phát từ tấm lòng chân thật, uy tín và sự yêu mến của mọi người sẽ tự nhiên vang xa.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：勞謙，君子有終，吉。",
        "am_han_viet": "Cửu Tam: Lao khiêm, quân tử hữu chung, cát.",
        "dich_nghia": "Có công lao to lớn vất vả nhọc nhằn mà vẫn giữ trọn lòng khiêm tốn, người quân tử giữ được kết cục tốt đẹp muôn đời, tốt lành.",
        "tieu_tuong": "Tượng viết: Lao khiêm quân tử, vạn dân phục dã.",
        "luan_giai": "Hào dương duy nhất gánh vác cả quẻ Khiêm, công cao đức trọng nhưng tuyệt đối không kiêu ngạo tự phụ, muôn dân vạn họ tâm phục khẩu phục.",
        "loi_khuyen": "Lập được công trạng lớn nhưng vẫn giữ thái độ nhún nhường công lao cho tập thể, sự tận tụy khiêm cung sẽ giúp sự nghiệp bền vững muôn đời.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：無不利，撝謙。",
        "am_han_viet": "Lục Tứ: Vô bất lợi, huy khiêm.",
        "dich_nghia": "Không có điều gì là không lợi, biết phát huy đức khiêm nhường một cách linh hoạt đúng lúc đúng chỗ.",
        "tieu_tuong": "Tượng viết: Vô bất lợi huy khiêm, bất vi tắc dã.",
        "luan_giai": "Đã bước lên ngoại quái, ở trên hào Cửu Tam tài ba nhưng biết nhún nhường tôn kính người hiền, ở dưới quân vương biết giữ lễ nghi, hành xử hoàn hảo không chê vào đâu được.",
        "loi_khuyen": "Ứng xử khéo léo mềm mỏng giữa cấp trên và cấp dưới, phát huy tinh thần tôn trọng lẫn nhau để duy trì môi trường làm việc hài hòa.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：不富以其鄰，利用侵伐，無不利。",
        "am_han_viet": "Lục Ngũ: Bất phú dĩ kỳ lân, lợi dụng xâm phạt, vô bất lợi.",
        "dich_nghia": "Không dùng tiền tài phô trương mà dùng đức cảm hóa láng giềng cùng theo, nhưng khi cần dẹp trừ kẻ bạo ngược thì ra tay chinh phạt có lợi, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Lợi dụng xâm phạt, chinh bất phục dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Khiêm, lấy đức thu phục lòng người nhưng khi gặp kẻ ngoan cố phá hoại trật tự thì dùng uy vũ răn đe thích đáng, ân uy song hành.",
        "loi_khuyen": "Lấy lòng nhân từ làm gốc nhưng phải kiên quyết kỷ luật những kẻ cố tình phá hoại lợi ích chung, giữ vững trật tự và kỷ cương tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：鳴謙，利用行師，征邑國。",
        "am_han_viet": "Thượng Lục: Minh khiêm, lợi dụng hành sư, chinh ấp quốc.",
        "dich_nghia": "Tiếng tăm khiêm nhường vang dội, có lợi cho việc đem quân dẹp yên các ấp nhỏ trong lãnh địa của mình.",
        "tieu_tuong": "Tượng viết: Minh khiêm, chí vị đắc dã. Khả dĩ hành sư, chinh ấp quốc dã.",
        "luan_giai": "Ở đỉnh cao của đức khiêm nhường, tự kiểm điểm nghiêm khắc bản thân và chấn chỉnh những sai sót trong nội bộ địa hạt của mình, không xâm lấn người ngoài.",
        "loi_khuyen": "Nghiêm khắc tự soi xét lại bản thân và chấn chỉnh nội bộ gia đình hoặc đội ngũ trực thuộc, giữ gìn thanh danh trong sạch vẹn toàn.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：謙謙君子，用涉大川，吉。",
        "am_han_viet": "Sơ Lục: Khiêm khiêm quân tử, dụng thiệp đại xuyên, cát.",
        "dich_nghia": "Người quân tử khiêm nhường lại thêm khiêm nhường, dùng đức ấy mà lội qua sông lớn hiểm trở thì tốt lành.",
        "tieu_tuong": "Tượng viết: Khiêm khiêm quân tử, ti dĩ tự mục dã.",
        "luan_giai": "Ở vị trí thấp nhất lại giữ đức khiêm nhường tột bậc, dùng sự nhún nhường để tu dưỡng bản thân, dẫu đương đầu với gian nan hiểm trở cũng vượt qua bình an.",
        "loi_khuyen": "Giữ thái độ khiêm tốn nhún nhường trong mọi hoàn cảnh, lấy sự nhẫn nại làm vũ khí để vượt qua các chướng ngại lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：鳴謙，貞吉。",
        "am_han_viet": "Lục Nhị: Minh khiêm, trinh cát.",
        "dich_nghia": "Tiếng tăm khiêm nhường vang xa được muôn người đồng thanh ca ngợi, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Minh khiêm trinh cát, trung tâm đắc dã.",
        "luan_giai": "Đắc trung ở nội quái, đức khiêm nhường chân thật từ tận đáy lòng phát lộ ra ngoài, tiếng thơm lan tỏa khắp nơi, được nhân dân yêu mến kính trọng.",
        "loi_khuyen": "Thực hành đức khiêm tốn xuất phát từ tấm lòng chân thật, uy tín và sự yêu mến của mọi người sẽ tự nhiên vang xa.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：勞謙，君子有終，吉。",
        "am_han_viet": "Cửu Tam: Lao khiêm, quân tử hữu chung, cát.",
        "dich_nghia": "Có công lao to lớn vất vả nhọc nhằn mà vẫn giữ trọn lòng khiêm tốn, người quân tử giữ được kết cục tốt đẹp muôn đời, tốt lành.",
        "tieu_tuong": "Tượng viết: Lao khiêm quân tử, vạn dân phục dã.",
        "luan_giai": "Hào dương duy nhất gánh vác cả quẻ Khiêm, công cao đức trọng nhưng tuyệt đối không kiêu ngạo tự phụ, muôn dân vạn họ tâm phục khẩu phục.",
        "loi_khuyen": "Lập được công trạng lớn nhưng vẫn giữ thái độ nhún nhường công lao cho tập thể, sự tận tụy khiêm cung sẽ giúp sự nghiệp bền vững muôn đời.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：無不利，撝謙。",
        "am_han_viet": "Lục Tứ: Vô bất lợi, huy khiêm.",
        "dich_nghia": "Không có điều gì là không lợi, biết phát huy đức khiêm nhường một cách linh hoạt đúng lúc đúng chỗ.",
        "tieu_tuong": "Tượng viết: Vô bất lợi huy khiêm, bất vi tắc dã.",
        "luan_giai": "Đã bước lên ngoại quái, ở trên hào Cửu Tam tài ba nhưng biết nhún nhường tôn kính người hiền, ở dưới quân vương biết giữ lễ nghi, hành xử hoàn hảo không chê vào đâu được.",
        "loi_khuyen": "Ứng xử khéo léo mềm mỏng giữa cấp trên và cấp dưới, phát huy tinh thần tôn trọng lẫn nhau để duy trì môi trường làm việc hài hòa.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：不富以其鄰，利用侵伐，無不利。",
        "am_han_viet": "Lục Ngũ: Bất phú dĩ kỳ lân, lợi dụng xâm phạt, vô bất lợi.",
        "dich_nghia": "Không dùng tiền tài phô trương mà dùng đức cảm hóa láng giềng cùng theo, nhưng khi cần dẹp trừ kẻ bạo ngược thì ra tay chinh phạt có lợi, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Lợi dụng xâm phạt, chinh bất phục dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Khiêm, lấy đức thu phục lòng người nhưng khi gặp kẻ ngoan cố phá hoại trật tự thì dùng uy vũ răn đe thích đáng, ân uy song hành.",
        "loi_khuyen": "Lấy lòng nhân từ làm gốc nhưng phải kiên quyết kỷ luật những kẻ cố tình phá hoại lợi ích chung, giữ vững trật tự và kỷ cương tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：鳴謙，利用行師，征邑國。",
        "am_han_viet": "Thượng Lục: Minh khiêm, lợi dụng hành sư, chinh ấp quốc.",
        "dich_nghia": "Tiếng tăm khiêm nhường vang dội, có lợi cho việc đem quân dẹp yên các ấp nhỏ trong lãnh địa của mình.",
        "tieu_tuong": "Tượng viết: Minh khiêm, chí vị đắc dã. Khả dĩ hành sư, chinh ấp quốc dã.",
        "luan_giai": "Ở đỉnh cao của đức khiêm nhường, tự kiểm điểm nghiêm khắc bản thân và chấn chỉnh những sai sót trong nội bộ địa hạt của mình, không xâm lấn người ngoài.",
        "loi_khuyen": "Nghiêm khắc tự soi xét lại bản thân và chấn chỉnh nội bộ gia đình hoặc đội ngũ trực thuộc, giữ gìn thanh danh trong sạch vẹn toàn.",
        "cat_hung": "Cát"
      }
    ]
  },
  "16": {
    "id": 16,
    "code": "000100",
    "name": "Lôi Địa Dự",
    "alias": "Lôi Địa Dự",
    "chinese": "豫",
    "pinyin": "Yù",
    "short_meaning": "Hân hoan phấn khởi, thuận động hòa vui, phòng bị chu đáo",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 8.4,
    "score": 8.4,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "豫：利建侯行師。",
      "am_han_viet": "Dự: Lợi kiến hầu hành sư.",
      "dich_nghia": "Quẻ Dự có lợi cho việc lập tước hầu phong tướng và xuất quân dấy binh làm nên việc lớn.",
      "thoan_truyen": "Thoán viết: Dự, cương ứng nhi chí hành, thuận dĩ động, dự. Dự thuận dĩ động, cố thiên địa như chi, nhi huống kiến hầu hành sư hồ. Thiên địa dĩ thuận động, cố nhật nguyệt bất quá nhi tứ thời bất thức. Thánh nhân dĩ thuận động, tắc hình phạt thanh nhi dân phục. Dự chi thời nghĩa đại tai."
    },
    "thuan_tu": "Quẻ Dự có lợi cho việc lập tước hầu phong tướng và xuất quân dấy binh làm nên việc lớn.",
    "thuan_truyen": "Thoán viết: Dự, cương ứng nhi chí hành, thuận dĩ động, dự. Dự thuận dĩ động, cố thiên địa như chi, nhi huống kiến hầu hành sư hồ. Thiên địa dĩ thuận động, cố nhật nguyệt bất quá nhi tứ thời bất thức. Thánh nhân dĩ thuận động, tắc hình phạt thanh nhi dân phục. Dự chi thời nghĩa đại tai.",
    "dai_tuong": "Tượng viết: Lôi xuất địa phấn, dự, tiên vương dĩ tác nhạc sùng đức, ân tiến chi thượng đế, dĩ phối tổ khảo. (Sấm nổ bừng lên từ trong lòng đất làm muôn loài phấn khởi hân hoan là quẻ Dự, các bậc tiên vương noi theo đó mà tấu nhạc ca ngợi đức dày, dâng lên Thượng đế để phối hưởng cùng tổ tiên).",
    "ung_dung": {
      "tong_quat": "Thời vận hân hoan vui vẻ, tinh thần phấn khởi dâng cao, lòng người thuận theo tự nhiên mà hành động. Tuy nhiên trong lúc vui say chớ nên buông thả trụy lạc; cần phòng bị chu đáo trước mọi biến cố bất ngờ.",
      "su_nghiep": "Không khí làm việc hào hứng tràn đầy nhiệt huyết, các sự kiện khai trương, ra mắt sản phẩm hoặc lễ hội tổng kết thành công rực rỡ, tạo đà bứt phá mới.",
      "tai_chinh": "Dòng tiền lưu thông thuận lợi, doanh thu từ các ngành dịch vụ giải trí, du lịch và nghệ thuật tăng trưởng mạnh. Cần kiểm soát chi phí tiệc tùng lễ hội hợp lý.",
      "tinh_cam": "Tình yêu ngập tràn niềm vui và tiếng cười, các buổi hẹn hò lãng mạn gắn kết đôi lứa. Gia đình sum họp hân hoan, đón nhận nhiều tin vui mừng rạng rỡ.",
      "thoi_van": "Tinh thần hưng phấn sảng khoái, sức khỏe dồi dào. Cần chú ý điều độ trong ăn uống tiệc tùng, tránh uống nhiều rượu bia làm tổn hại tạng gan."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận hân hoan vui vẻ, tinh thần phấn khởi dâng cao, lòng người thuận theo tự nhiên mà hành động. Tuy nhiên trong lúc vui say chớ nên buông thả trụy lạc; cần phòng bị chu đáo trước mọi biến cố bất ngờ.",
      "su_nghiep": "Không khí làm việc hào hứng tràn đầy nhiệt huyết, các sự kiện khai trương, ra mắt sản phẩm hoặc lễ hội tổng kết thành công rực rỡ, tạo đà bứt phá mới.",
      "tai_chinh": "Dòng tiền lưu thông thuận lợi, doanh thu từ các ngành dịch vụ giải trí, du lịch và nghệ thuật tăng trưởng mạnh. Cần kiểm soát chi phí tiệc tùng lễ hội hợp lý.",
      "tinh_cam": "Tình yêu ngập tràn niềm vui và tiếng cười, các buổi hẹn hò lãng mạn gắn kết đôi lứa. Gia đình sum họp hân hoan, đón nhận nhiều tin vui mừng rạng rỡ.",
      "thoi_van": "Tinh thần hưng phấn sảng khoái, sức khỏe dồi dào. Cần chú ý điều độ trong ăn uống tiệc tùng, tránh uống nhiều rượu bia làm tổn hại tạng gan."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鳴豫，凶。",
        "am_han_viet": "Sơ Lục: Minh dự, hung.",
        "dich_nghia": "Hát ca vui mừng quá sớm trước khi thành công, hung hiểm.",
        "tieu_tuong": "Tượng viết: Sơ lục minh dự, chí cùng hung dã.",
        "luan_giai": "Ở vị trí thấp nhưng cậy có chỗ dựa quyền thế mà tự đắc ca hát khoe khoang, đắm chìm trong khoái lạc nhất thời, ắt rước họa vào thân.",
        "loi_khuyen": "Không nên vội vã ăn mừng khi công việc mới chỉ bắt đầu, giữ thái độ khiêm nhường cẩn trọng để tránh chuốc lấy thất bại ê chề.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：介于石，不終日，貞吉。",
        "am_han_viet": "Lục Nhị: Giới vu thạch, bất chung nhật, trinh cát.",
        "dich_nghia": "Giữ mình kiên trinh vững chắc như bàn đá, không đợi hết một ngày đã thấy rõ mầm mống họa phúc mà hành động đúng lúc, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Bất chung nhật trinh cát, dĩ trung chính dã.",
        "luan_giai": "Đắc trung đắc chính, sáng suốt tột bậc, không bị sự vui chơi lôi kéo làm mê muội tâm trí. Thấy cơ biến liền dứt khoát hành sự, giữ trọn sự trong sạch vẻ vang.",
        "loi_khuyen": "Giữ vững nguyên tắc kiên định như bàn thạch, nhận thức rõ ranh giới giữa niềm vui lành mạnh và sự cám dỗ trụy lạc để hành động dứt khoát.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：盱豫，悔。遲有悔。",
        "am_han_viet": "Lục Tam: Hu dự, hối. Trì hữu hối.",
        "dich_nghia": "Ngước mắt trông ngóng nhìn người khác để cầu vui, phải ăn năn hối hận. Chậm chạp chần chừ không dứt khoát lại càng thêm ân hận.",
        "tieu_tuong": "Tượng viết: Hu dự hữu hối, vị bất đương dã.",
        "luan_giai": "Bất chính bất trung, luồn cúi bợ đỡ kẻ có quyền thế để xin chút ân huệ vui vẻ, đánh mất lòng tự trọng. Nếu không mau thức tỉnh ắt chuốc lấy nhục nhã.",
        "loi_khuyen": "Tự lập tự chủ trên đôi chân của mình, không luồn cúi trông chờ vào sự ban ơn của người khác, dứt khoát thay đổi bản thân.",
        "cat_hung": "Hối"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：由豫，大有得。勿疑，朋盍簪。",
        "am_han_viet": "Cửu Tứ: Do dự, đại hữu đắc. Vật nghi, bằng hạp trâm.",
        "dich_nghia": "Mọi niềm vui hân hoan của muôn người đều do mình khởi nguồn tạo nên, gặt hái thành tựu to lớn. Chớ nên nghi ngờ, bạn bè đồng lòng tụ họp đông đúc như cây trâm cài tóc.",
        "tieu_tuong": "Tượng viết: Do dự đại hữu đắc, chí đại hành dã.",
        "luan_giai": "Hào dương duy nhất nắm quyền chỉ huy quẻ Dự, là linh hồn đem lại niềm vui và sự hưng phấn cho toàn thể quần chúng, được mọi người tin tưởng quy tụ tuyệt đối.",
        "loi_khuyen": "Tự tin dẫn dắt tập thể, xua tan mọi nghi kỵ ngờ vực, phát huy tối đa tinh thần lạc quan và đoàn kết để đưa tổ chức tới thắng lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞疾，恆不死。",
        "am_han_viet": "Lục Ngũ: Trinh tật, hằng bất tử.",
        "dich_nghia": "Mang bệnh tật triền miên trong lòng nhưng vẫn giữ được đạo chính, mãi mãi không đến nỗi nguy kịch chết chóc.",
        "tieu_tuong": "Tượng viết: Lục ngũ trinh tật, thừa cương dã. Hằng bất tử, trung vị vong dã.",
        "luan_giai": "Ở ngôi chí tôn nhưng bị hào Cửu Tứ quyền thần lấn át quyền bính, sinh ra lo lắng sầu muộn như mang bệnh. Nhờ đắc trung nhu thuận nên bảo toàn được vị thế bình an.",
        "loi_khuyen": "Nhẫn nại giữ gìn sức khỏe tinh thần, chấp nhận chia sẻ bớt quyền hạn trong giai đoạn này, tránh căng thẳng đối đầu để bảo toàn vị trí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：冥豫，成有渝，無咎。",
        "am_han_viet": "Thượng Lục: Minh dự, thành hữu du, vô cữu.",
        "dich_nghia": "Mê muội đắm chìm trong khoái lạc tối tăm, nhưng việc đã rồi mà biết kịp thời thức tỉnh thay đổi tâm tính thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Minh dự tại thượng, hà khả trường dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Dự dễ bị men say vui thú làm mờ mắt, nhưng ở hào cuối thời cơ chuyển hóa sắp đến. Kịp thời giật mình tỉnh ngộ dứt bỏ trụy lạc thì thoát khỏi tai họa.",
        "loi_khuyen": "Dứt khoát từ bỏ những thói quen vui chơi sa đọa vô bổ, thức tỉnh làm lại cuộc đời để tái tạo năng lượng tích cực cho tương lai.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鳴豫，凶。",
        "am_han_viet": "Sơ Lục: Minh dự, hung.",
        "dich_nghia": "Hát ca vui mừng quá sớm trước khi thành công, hung hiểm.",
        "tieu_tuong": "Tượng viết: Sơ lục minh dự, chí cùng hung dã.",
        "luan_giai": "Ở vị trí thấp nhưng cậy có chỗ dựa quyền thế mà tự đắc ca hát khoe khoang, đắm chìm trong khoái lạc nhất thời, ắt rước họa vào thân.",
        "loi_khuyen": "Không nên vội vã ăn mừng khi công việc mới chỉ bắt đầu, giữ thái độ khiêm nhường cẩn trọng để tránh chuốc lấy thất bại ê chề.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：介于石，不終日，貞吉。",
        "am_han_viet": "Lục Nhị: Giới vu thạch, bất chung nhật, trinh cát.",
        "dich_nghia": "Giữ mình kiên trinh vững chắc như bàn đá, không đợi hết một ngày đã thấy rõ mầm mống họa phúc mà hành động đúng lúc, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Bất chung nhật trinh cát, dĩ trung chính dã.",
        "luan_giai": "Đắc trung đắc chính, sáng suốt tột bậc, không bị sự vui chơi lôi kéo làm mê muội tâm trí. Thấy cơ biến liền dứt khoát hành sự, giữ trọn sự trong sạch vẻ vang.",
        "loi_khuyen": "Giữ vững nguyên tắc kiên định như bàn thạch, nhận thức rõ ranh giới giữa niềm vui lành mạnh và sự cám dỗ trụy lạc để hành động dứt khoát.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：盱豫，悔。遲有悔。",
        "am_han_viet": "Lục Tam: Hu dự, hối. Trì hữu hối.",
        "dich_nghia": "Ngước mắt trông ngóng nhìn người khác để cầu vui, phải ăn năn hối hận. Chậm chạp chần chừ không dứt khoát lại càng thêm ân hận.",
        "tieu_tuong": "Tượng viết: Hu dự hữu hối, vị bất đương dã.",
        "luan_giai": "Bất chính bất trung, luồn cúi bợ đỡ kẻ có quyền thế để xin chút ân huệ vui vẻ, đánh mất lòng tự trọng. Nếu không mau thức tỉnh ắt chuốc lấy nhục nhã.",
        "loi_khuyen": "Tự lập tự chủ trên đôi chân của mình, không luồn cúi trông chờ vào sự ban ơn của người khác, dứt khoát thay đổi bản thân.",
        "cat_hung": "Hối"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：由豫，大有得。勿疑，朋盍簪。",
        "am_han_viet": "Cửu Tứ: Do dự, đại hữu đắc. Vật nghi, bằng hạp trâm.",
        "dich_nghia": "Mọi niềm vui hân hoan của muôn người đều do mình khởi nguồn tạo nên, gặt hái thành tựu to lớn. Chớ nên nghi ngờ, bạn bè đồng lòng tụ họp đông đúc như cây trâm cài tóc.",
        "tieu_tuong": "Tượng viết: Do dự đại hữu đắc, chí đại hành dã.",
        "luan_giai": "Hào dương duy nhất nắm quyền chỉ huy quẻ Dự, là linh hồn đem lại niềm vui và sự hưng phấn cho toàn thể quần chúng, được mọi người tin tưởng quy tụ tuyệt đối.",
        "loi_khuyen": "Tự tin dẫn dắt tập thể, xua tan mọi nghi kỵ ngờ vực, phát huy tối đa tinh thần lạc quan và đoàn kết để đưa tổ chức tới thắng lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞疾，恆不死。",
        "am_han_viet": "Lục Ngũ: Trinh tật, hằng bất tử.",
        "dich_nghia": "Mang bệnh tật triền miên trong lòng nhưng vẫn giữ được đạo chính, mãi mãi không đến nỗi nguy kịch chết chóc.",
        "tieu_tuong": "Tượng viết: Lục ngũ trinh tật, thừa cương dã. Hằng bất tử, trung vị vong dã.",
        "luan_giai": "Ở ngôi chí tôn nhưng bị hào Cửu Tứ quyền thần lấn át quyền bính, sinh ra lo lắng sầu muộn như mang bệnh. Nhờ đắc trung nhu thuận nên bảo toàn được vị thế bình an.",
        "loi_khuyen": "Nhẫn nại giữ gìn sức khỏe tinh thần, chấp nhận chia sẻ bớt quyền hạn trong giai đoạn này, tránh căng thẳng đối đầu để bảo toàn vị trí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：冥豫，成有渝，無咎。",
        "am_han_viet": "Thượng Lục: Minh dự, thành hữu du, vô cữu.",
        "dich_nghia": "Mê muội đắm chìm trong khoái lạc tối tăm, nhưng việc đã rồi mà biết kịp thời thức tỉnh thay đổi tâm tính thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Minh dự tại thượng, hà khả trường dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Dự dễ bị men say vui thú làm mờ mắt, nhưng ở hào cuối thời cơ chuyển hóa sắp đến. Kịp thời giật mình tỉnh ngộ dứt bỏ trụy lạc thì thoát khỏi tai họa.",
        "loi_khuyen": "Dứt khoát từ bỏ những thói quen vui chơi sa đọa vô bổ, thức tỉnh làm lại cuộc đời để tái tạo năng lượng tích cực cho tương lai.",
        "cat_hung": "Bình"
      }
    ]
  },
  "17": {
    "id": 17,
    "code": "100110",
    "name": "Trạch Lôi Tùy",
    "alias": "Trạch Lôi Tùy",
    "chinese": "隨",
    "pinyin": "Suí",
    "short_meaning": "Tùy duyên thuận thời, nghỉ ngơi dưỡng sức theo dòng biến đổi",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.1,
    "score": 8.1,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "隨：元亨，利貞，無咎。",
      "am_han_viet": "Tùy: Nguyên hanh, lợi trinh, vô cữu.",
      "dich_nghia": "Quẻ Tùy khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực, không có lỗi lầm.",
      "thoan_truyen": "Thoán viết: Tùy, cương lai nhi hạ nhu, động nhi duyệt, tùy. Đại hanh trinh vô cữu, nhi thiên hạ tùy chi. Tùy thời chi nghĩa đại tai."
    },
    "thuan_tu": "Quẻ Tùy khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực, không có lỗi lầm.",
    "thuan_truyen": "Thoán viết: Tùy, cương lai nhi hạ nhu, động nhi duyệt, tùy. Đại hanh trinh vô cữu, nhi thiên hạ tùy chi. Tùy thời chi nghĩa đại tai.",
    "dai_tuong": "Tượng viết: Trạch trung hữu lôi, tùy, quân tử dĩ hướng hối nhập yến tức. (Trong đầm nước có sấm ẩn nấp là quẻ Tùy, người quân tử noi theo đó mà khi trời sẩm tối thì quay về nhà nghỉ ngơi an dưỡng tinh thần).",
    "ung_dung": {
      "tong_quat": "Thời vận tùy duyên thuận ứng, vui vẻ hòa nhã theo quy luật tự nhiên, không cố chấp chống đối xu thế lớn. Biết tùy thời tiến thoái thì muôn người đi theo, vạn sự thuận hòa.",
      "su_nghiep": "Thích ứng linh hoạt với những thay đổi của thị trường và chính sách. Lắng nghe và tiếp thu ý kiến của tập thể để điều chỉnh chiến lược kinh doanh cho phù hợp.",
      "tai_chinh": "Đầu tư thuận theo dòng chảy của thị trường, không bơi ngược dòng nước. Thu lợi nhuận ổn định từ các mô hình kinh doanh bắt kịp xu hướng thời đại.",
      "tinh_cam": "Đôi bên biết nhường nhịn và chiều chuộng sở thích của nhau, tạo bầu không khí gia đình ấm êm vui vẻ. Tình duyên êm đẹp thuận theo tự nhiên.",
      "thoi_van": "Sinh hoạt điều độ, làm việc vào ban ngày và nghỉ ngơi sâu vào ban đêm để tái tạo năng lượng. Sức khỏe dồi dào, tinh thần thư thái an lạc."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận tùy duyên thuận ứng, vui vẻ hòa nhã theo quy luật tự nhiên, không cố chấp chống đối xu thế lớn. Biết tùy thời tiến thoái thì muôn người đi theo, vạn sự thuận hòa.",
      "su_nghiep": "Thích ứng linh hoạt với những thay đổi của thị trường và chính sách. Lắng nghe và tiếp thu ý kiến của tập thể để điều chỉnh chiến lược kinh doanh cho phù hợp.",
      "tai_chinh": "Đầu tư thuận theo dòng chảy của thị trường, không bơi ngược dòng nước. Thu lợi nhuận ổn định từ các mô hình kinh doanh bắt kịp xu hướng thời đại.",
      "tinh_cam": "Đôi bên biết nhường nhịn và chiều chuộng sở thích của nhau, tạo bầu không khí gia đình ấm êm vui vẻ. Tình duyên êm đẹp thuận theo tự nhiên.",
      "thoi_van": "Sinh hoạt điều độ, làm việc vào ban ngày và nghỉ ngơi sâu vào ban đêm để tái tạo năng lượng. Sức khỏe dồi dào, tinh thần thư thái an lạc."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：官有渝，貞吉。出門交有功。",
        "am_han_viet": "Sơ Cửu: Quan hữu du, trinh cát. Xuất môn giao hữu công.",
        "dich_nghia": "Ý chí công vụ có sự thay đổi theo thời, giữ lòng chính bền thì tốt lành. Bước ra khỏi cửa kết giao rộng rãi thì lập được công lao.",
        "tieu_tuong": "Tượng viết: Quan hữu du, tòng chính cát dã. Xuất môn giao hữu công, bất thất dã.",
        "luan_giai": "Hào sơ dương cương ở dưới, không bảo thủ cố chấp với chức vị hay quan điểm cũ, biết thay đổi theo lẽ phải và mở rộng quan hệ thì thành công.",
        "loi_khuyen": "Linh hoạt từ bỏ định kiến cũ, chủ động bước ra ngoài mở rộng giao thiệp để tìm kiếm những cơ hội phát triển mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：係小子，失丈夫。",
        "am_han_viet": "Lục Nhị: Hệ tiểu tử, thất trượng phu.",
        "dich_nghia": "Lưu luyến quyến luyến đứa trẻ nhỏ mọn, tất phải đánh mất người trượng phu anh hùng chí lớn.",
        "tieu_tuong": "Tượng viết: Hệ tiểu tử, phất kiêm dữ dã.",
        "luan_giai": "Ở vị trí âm nhu đắc trung, đứng trước sự lựa chọn giữa lợi ích tầm thường trước mắt và đại nghiệp lớn lao. Nếu chọn kẻ tiểu nhân thì đánh mất người tài đức.",
        "loi_khuyen": "Quyết đoán từ bỏ những mối quan hệ vụn vặt và lợi ích nhỏ nhen để hướng tới những người bạn lớn và mục tiêu cao cả hơn.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：係丈夫，失小子。隨有求得，利居貞。",
        "am_han_viet": "Lục Tam: Hệ trượng phu, thất tiểu tử. Tùy hữu cầu đắc, lợi cư trinh.",
        "dich_nghia": "Gắn bó đi theo người trượng phu tài đức, từ bỏ kẻ nhỏ mọn. Đi theo mà có cầu xin điều gì tất được toại nguyện, có lợi ở chỗ giữ lòng bền vững chính trực.",
        "tieu_tuong": "Tượng viết: Hệ trượng phu, chí xá hạ dã.",
        "luan_giai": "Biết buông bỏ những điều tầm thường ở dưới để đi theo bậc trượng phu ở trên. Đi theo đúng người có tài đức thì học hỏi được nhiều điều hay và đạt được ước nguyện.",
        "loi_khuyen": "Chọn đúng người thầy và đối tác xuất chúng để đồng hành, kiên định giữ vững lập trường chính trực thì vạn sự sở cầu như ý.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：隨有獲，貞凶。有孚在道，以明，何咎。",
        "am_han_viet": "Cửu Tứ: Tùy hữu hoạch, trinh hung. Hữu phu tại đạo, dĩ minh, hà cữu.",
        "dich_nghia": "Đi theo mà thu được nhiều lợi ích của cải, nếu giữ lòng tham lam thì dẫu có danh nghĩa chính đáng cũng gặp hung. Có lòng thành tín gắn liền với đạo lý sáng suốt, nào có lỗi gì.",
        "tieu_tuong": "Tượng viết: Tùy hữu hoạch, kỳ nghĩa hung dã. Hữu phu tại đạo, minh công dã.",
        "luan_giai": "Ở vị trí kề cận quân vương, thu phục được nhiều người theo mình dễ khiến cấp trên nghi kỵ. Phải một lòng thành tín vô tư, phụng sự lẽ phải thì mới tránh được tai họa.",
        "loi_khuyen": "Khi đạt được nhiều thành tích và uy tín, phải luôn hướng công lao về tập thể và giữ lòng trung thực sáng suốt để tránh bị đố kỵ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：孚于嘉，吉。",
        "am_han_viet": "Cửu Ngũ: Phu vu gia, cát.",
        "dich_nghia": "Đặt lòng thành tín vào những điều tốt đẹp và người hiền đức, tốt lành.",
        "tieu_tuong": "Tượng viết: Phu vu gia cát, vị chính trung dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Tùy, lấy lòng thành tín chân thật tin dùng các bậc hiền tài đạo đức, muôn dân noi theo làm việc thiện, đất nước thái bình thịnh vượng.",
        "loi_khuyen": "Đặt trọn niềm tin vào các giá trị chân thiện mỹ và những nhân sự có đạo đức tốt, sự tín nhiệm đúng đắn sẽ đem lại thành công rực rỡ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：拘係之，乃從維之。王用亨于西山。",
        "am_han_viet": "Thượng Lục: Câu hệ chi, nãi tòng duy chi. Vương dụng hanh vu tây sơn.",
        "dich_nghia": "Ràng buộc gắn bó keo sơn bền chặt, nối kết tấm lòng son sắt theo nhau. Như nhà vua dâng lễ tế tế lễ ở núi Tây Sơn linh thiêng.",
        "tieu_tuong": "Tượng viết: Câu hệ chi, thượng cùng dã.",
        "luan_giai": "Tình nghĩa theo nhau đã đạt đến mức sâu sắc tột cùng, gắn bó keo sơn không gì chia cắt nổi, cùng hướng về cội nguồn tâm linh cao đẹp, vĩnh kết đồng tâm.",
        "loi_khuyen": "Trân trọng và giữ gìn các mối quan hệ tri kỷ thủy chung son sắt, cùng nhau hướng tới những giá trị tinh thần thiêng liêng cao quý.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：官有渝，貞吉。出門交有功。",
        "am_han_viet": "Sơ Cửu: Quan hữu du, trinh cát. Xuất môn giao hữu công.",
        "dich_nghia": "Ý chí công vụ có sự thay đổi theo thời, giữ lòng chính bền thì tốt lành. Bước ra khỏi cửa kết giao rộng rãi thì lập được công lao.",
        "tieu_tuong": "Tượng viết: Quan hữu du, tòng chính cát dã. Xuất môn giao hữu công, bất thất dã.",
        "luan_giai": "Hào sơ dương cương ở dưới, không bảo thủ cố chấp với chức vị hay quan điểm cũ, biết thay đổi theo lẽ phải và mở rộng quan hệ thì thành công.",
        "loi_khuyen": "Linh hoạt từ bỏ định kiến cũ, chủ động bước ra ngoài mở rộng giao thiệp để tìm kiếm những cơ hội phát triển mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：係小子，失丈夫。",
        "am_han_viet": "Lục Nhị: Hệ tiểu tử, thất trượng phu.",
        "dich_nghia": "Lưu luyến quyến luyến đứa trẻ nhỏ mọn, tất phải đánh mất người trượng phu anh hùng chí lớn.",
        "tieu_tuong": "Tượng viết: Hệ tiểu tử, phất kiêm dữ dã.",
        "luan_giai": "Ở vị trí âm nhu đắc trung, đứng trước sự lựa chọn giữa lợi ích tầm thường trước mắt và đại nghiệp lớn lao. Nếu chọn kẻ tiểu nhân thì đánh mất người tài đức.",
        "loi_khuyen": "Quyết đoán từ bỏ những mối quan hệ vụn vặt và lợi ích nhỏ nhen để hướng tới những người bạn lớn và mục tiêu cao cả hơn.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：係丈夫，失小子。隨有求得，利居貞。",
        "am_han_viet": "Lục Tam: Hệ trượng phu, thất tiểu tử. Tùy hữu cầu đắc, lợi cư trinh.",
        "dich_nghia": "Gắn bó đi theo người trượng phu tài đức, từ bỏ kẻ nhỏ mọn. Đi theo mà có cầu xin điều gì tất được toại nguyện, có lợi ở chỗ giữ lòng bền vững chính trực.",
        "tieu_tuong": "Tượng viết: Hệ trượng phu, chí xá hạ dã.",
        "luan_giai": "Biết buông bỏ những điều tầm thường ở dưới để đi theo bậc trượng phu ở trên. Đi theo đúng người có tài đức thì học hỏi được nhiều điều hay và đạt được ước nguyện.",
        "loi_khuyen": "Chọn đúng người thầy và đối tác xuất chúng để đồng hành, kiên định giữ vững lập trường chính trực thì vạn sự sở cầu như ý.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：隨有獲，貞凶。有孚在道，以明，何咎。",
        "am_han_viet": "Cửu Tứ: Tùy hữu hoạch, trinh hung. Hữu phu tại đạo, dĩ minh, hà cữu.",
        "dich_nghia": "Đi theo mà thu được nhiều lợi ích của cải, nếu giữ lòng tham lam thì dẫu có danh nghĩa chính đáng cũng gặp hung. Có lòng thành tín gắn liền với đạo lý sáng suốt, nào có lỗi gì.",
        "tieu_tuong": "Tượng viết: Tùy hữu hoạch, kỳ nghĩa hung dã. Hữu phu tại đạo, minh công dã.",
        "luan_giai": "Ở vị trí kề cận quân vương, thu phục được nhiều người theo mình dễ khiến cấp trên nghi kỵ. Phải một lòng thành tín vô tư, phụng sự lẽ phải thì mới tránh được tai họa.",
        "loi_khuyen": "Khi đạt được nhiều thành tích và uy tín, phải luôn hướng công lao về tập thể và giữ lòng trung thực sáng suốt để tránh bị đố kỵ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：孚于嘉，吉。",
        "am_han_viet": "Cửu Ngũ: Phu vu gia, cát.",
        "dich_nghia": "Đặt lòng thành tín vào những điều tốt đẹp và người hiền đức, tốt lành.",
        "tieu_tuong": "Tượng viết: Phu vu gia cát, vị chính trung dã.",
        "luan_giai": "Ở ngôi vị tôn quý của quẻ Tùy, lấy lòng thành tín chân thật tin dùng các bậc hiền tài đạo đức, muôn dân noi theo làm việc thiện, đất nước thái bình thịnh vượng.",
        "loi_khuyen": "Đặt trọn niềm tin vào các giá trị chân thiện mỹ và những nhân sự có đạo đức tốt, sự tín nhiệm đúng đắn sẽ đem lại thành công rực rỡ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：拘係之，乃從維之。王用亨于西山。",
        "am_han_viet": "Thượng Lục: Câu hệ chi, nãi tòng duy chi. Vương dụng hanh vu tây sơn.",
        "dich_nghia": "Ràng buộc gắn bó keo sơn bền chặt, nối kết tấm lòng son sắt theo nhau. Như nhà vua dâng lễ tế tế lễ ở núi Tây Sơn linh thiêng.",
        "tieu_tuong": "Tượng viết: Câu hệ chi, thượng cùng dã.",
        "luan_giai": "Tình nghĩa theo nhau đã đạt đến mức sâu sắc tột cùng, gắn bó keo sơn không gì chia cắt nổi, cùng hướng về cội nguồn tâm linh cao đẹp, vĩnh kết đồng tâm.",
        "loi_khuyen": "Trân trọng và giữ gìn các mối quan hệ tri kỷ thủy chung son sắt, cùng nhau hướng tới những giá trị tinh thần thiêng liêng cao quý.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "18": {
    "id": 18,
    "code": "011001",
    "name": "Sơn Phong Cổ",
    "alias": "Sơn Phong Cổ",
    "chinese": "蠱",
    "pinyin": "Gǔ",
    "short_meaning": "Sửa sang đổ nát, trừ bỏ hủ bại, cải tổ chấn hưng đại nghiệp",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 6.2,
    "score": 6.2,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "蠱：元亨，利涉大川。先甲三日，後甲三日。",
      "am_han_viet": "Cổ: Nguyên hanh, lợi thiệp đại xuyên. Tiên giáp tam nhật, hậu giáp tam nhật.",
      "dich_nghia": "Quẻ Cổ khởi đầu hanh thông lớn lao, có lợi cho việc lội qua sông lớn hiểm trở. Trước ngày Giáp ba ngày (ngày Tân), sau ngày Giáp ba ngày (ngày Đinh) tính toán kỹ lưỡng mà hành động.",
      "thoan_truyen": "Thoán viết: Cổ, cương thượng nhi nhu hạ, tốn nhi chỉ, cổ. Cổ nguyên hanh nhi thiên hạ trị dã. Lợi thiệp đại xuyên, vãng hữu sự dã. Tiên giáp tam nhật, hậu giáp tam nhật, chung tắc hữu thủy, thiên hành dã."
    },
    "thuan_tu": "Quẻ Cổ khởi đầu hanh thông lớn lao, có lợi cho việc lội qua sông lớn hiểm trở. Trước ngày Giáp ba ngày (ngày Tân), sau ngày Giáp ba ngày (ngày Đinh) tính toán kỹ lưỡng mà hành động.",
    "thuan_truyen": "Thoán viết: Cổ, cương thượng nhi nhu hạ, tốn nhi chỉ, cổ. Cổ nguyên hanh nhi thiên hạ trị dã. Lợi thiệp đại xuyên, vãng hữu sự dã. Tiên giáp tam nhật, hậu giáp tam nhật, chung tắc hữu thủy, thiên hành dã.",
    "dai_tuong": "Tượng viết: Sơn hạ hữu phong, cổ, quân tử dĩ chấn dân dục đức. (Dưới chân núi có gió thổi bế tắc sinh sâu mọt là quẻ Cổ, người quân tử noi theo đó mà chấn khởi tinh thần nhân dân và bồi dưỡng đạo đức lành mạnh).",
    "ung_dung": {
      "tong_quat": "Thời kỳ phát hiện những hư hỏng, trì trệ hoặc tệ nạn tích tụ lâu ngày như sâu mọt đục khoét. Cần dũng cảm cải cách, dọn dẹp tệ nạn cũ, tái cơ cấu toàn diện để hồi sinh sức sống mới.",
      "su_nghiep": "Doanh nghiệp cần rà soát lại quy trình quản lý, loại bỏ những khâu trung gian kém hiệu quả và kỷ luật nhân sự tiêu cực. Đổi mới tư duy quản trị sẽ tạo bước ngoặt phát triển.",
      "tai_chinh": "Thanh lọc các khoản nợ xấu tồn đọng, kiểm toán minh bạch sổ sách tài chính. Dũng cảm cắt lỗ các dự án thua lỗ kéo dài để bảo toàn nguồn vốn quý giá.",
      "tinh_cam": "Cần thẳng thắn đối diện với những khúc mắc và hiểu lầm âm ỉ bấy lâu giữa hai người. Cùng nhau trò chuyện chân thành để xóa bỏ khoảng cách và làm mới lại tình yêu.",
      "thoi_van": "Cơ thể tích tụ nhiều độc tố do lối sống thiếu lành mạnh. Cần thanh lọc cơ thể, điều trị triệt để các căn bệnh mãn tính tiềm ẩn và rèn luyện thể chất đều đặn."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ phát hiện những hư hỏng, trì trệ hoặc tệ nạn tích tụ lâu ngày như sâu mọt đục khoét. Cần dũng cảm cải cách, dọn dẹp tệ nạn cũ, tái cơ cấu toàn diện để hồi sinh sức sống mới.",
      "su_nghiep": "Doanh nghiệp cần rà soát lại quy trình quản lý, loại bỏ những khâu trung gian kém hiệu quả và kỷ luật nhân sự tiêu cực. Đổi mới tư duy quản trị sẽ tạo bước ngoặt phát triển.",
      "tai_chinh": "Thanh lọc các khoản nợ xấu tồn đọng, kiểm toán minh bạch sổ sách tài chính. Dũng cảm cắt lỗ các dự án thua lỗ kéo dài để bảo toàn nguồn vốn quý giá.",
      "tinh_cam": "Cần thẳng thắn đối diện với những khúc mắc và hiểu lầm âm ỉ bấy lâu giữa hai người. Cùng nhau trò chuyện chân thành để xóa bỏ khoảng cách và làm mới lại tình yêu.",
      "thoi_van": "Cơ thể tích tụ nhiều độc tố do lối sống thiếu lành mạnh. Cần thanh lọc cơ thể, điều trị triệt để các căn bệnh mãn tính tiềm ẩn và rèn luyện thể chất đều đặn."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：幹父之蠱，有子考無咎，厲終吉。",
        "am_han_viet": "Sơ Lục: Cán phụ chi cổ, hữu tử khảo vô cữu, lệ chung cát.",
        "dich_nghia": "Gánh vác sửa sang những việc đổ nát do người cha để lại, có người con hiếu thảo nối nghiệp thì người cha không bị chê trách, dẫu bước đầu nguy hiểm nhưng rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Cán phụ chi cổ, ý thừa khảo dã.",
        "luan_giai": "Con cái nối nghiệp dũng cảm đứng ra sửa chữa những sai lầm thiếu sót của thế hệ trước. Lòng hiếu thảo và tinh thần trách nhiệm giúp khôi phục gia đạo vẻ vang.",
        "loi_khuyen": "Dũng cảm nhận lãnh trách nhiệm khắc phục hậu quả tồn đọng từ trước, kiên trì sửa sai để xây dựng lại uy tín cho gia đình và tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：幹母之蠱，不可貞。",
        "am_han_viet": "Cửu Nhị: Cán mẫu chi cổ, bất khả trinh.",
        "dich_nghia": "Gánh vác sửa chữa lỗi lầm đổ nát của người mẹ, chớ nên quá cứng nhắc cố chấp gay gắt.",
        "tieu_tuong": "Tượng viết: Cán mẫu chi cổ, đắc trung đạo dã.",
        "luan_giai": "Đắc trung ở nội quái, xử lý việc thiếu sót của người mẹ cần dùng tình cảm dịu dàng khuyên nhủ khéo léo, không nên dùng biện pháp cứng rắn làm tổn thương tình mẫu tử.",
        "loi_khuyen": "Khéo léo tế nhị khi sửa chữa những sai sót của người thân hoặc cấp trên, dùng sự mềm mỏng để hóa giải bất hòa mà không làm mất hòa khí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：幹父之蠱，小有悔，無大咎。",
        "am_han_viet": "Cửu Tam: Cán phụ chi cổ, tiểu hữu hối, vô đại cữu.",
        "dich_nghia": "Gánh vác sửa chữa việc đổ nát của cha để lại, có chút nóng vội ân hận nhỏ, nhưng không mắc lỗi lầm gì lớn.",
        "tieu_tuong": "Tượng viết: Cán phụ chi cổ, chung vô cữu dã.",
        "luan_giai": "Hơi quá cương cường và nóng nảy trong việc cải tổ, có thể gây ra va chạm nhỏ lúc ban đầu nhưng vì mục đích chấn hưng chính nghĩa nên kết quả cuối cùng vẫn tốt đẹp.",
        "loi_khuyen": "Kiên quyết tiến hành cải cách dù có thể vấp phải sự phản ứng nhỏ ban đầu, giữ vững mục tiêu tốt đẹp thì đại cuộc sẽ thành công.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：裕父之蠱，往見吝。",
        "am_han_viet": "Lục Tứ: Dụ phụ chi cổ, vãng kiến lận.",
        "dich_nghia": "Khoan dung dung túng cho những lỗi lầm tệ hại của cha để lại, nếu cứ tiếp tục tiến bước như vậy ắt chuốc lấy ân hận đáng tiếc.",
        "tieu_tuong": "Tượng viết: Dụ phụ chi cổ, vãng vị đắc dã.",
        "luan_giai": "Tính tình nhu nhược yếu đuối, thấy sai mà không dám sửa, che đậy tệ nạn cũ khiến sâu mọt ngày càng sinh sôi đục khoét nghiêm trọng hơn.",
        "loi_khuyen": "Tuyệt đối không bao che hay dung túng cho những hành vi sai trái trong nội bộ, phải dũng cảm đối diện để xử lý dứt điểm.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：幹父之蠱，用譽。",
        "am_han_viet": "Lục Ngũ: Cán phụ chi cổ, dụng dự.",
        "dich_nghia": "Gánh vác sửa chữa sự nghiệp đổ nát của cha để lại, được mọi người khen ngợi ngợi ca tiếng thơm vang xa.",
        "tieu_tuong": "Tượng viết: Cán phụ dụng dự, thừa dĩ đức dã.",
        "luan_giai": "Ở ngôi vị chí tôn nhu thuận đắc trung, biết dùng người hiền tài cùng chung tay gánh vác việc sửa chữa cơ đồ, chấn hưng đại nghiệp vẻ vang được xã hội tôn vinh.",
        "loi_khuyen": "Kêu gọi sự chung tay đóng góp của các chuyên gia và cộng sự giỏi để thực hiện công cuộc tái cơ cấu, thành quả đạt được sẽ mang lại uy tín vang dội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：不事王侯，高尚其事。",
        "am_han_viet": "Thượng Cửu: Bất sự vương hầu, cao thượng kỳ sự.",
        "dich_nghia": "Không chịu phụng sự cho vua chúa vương hầu mưu cầu danh lợi, giữ cho chí hướng sự nghiệp của mình thanh cao vượt bậc.",
        "tieu_tuong": "Tượng viết: Bất sự vương hầu, chí khả tắc dã.",
        "luan_giai": "Đứng ngoài vòng xoáy thế tục được mất, bậc cao nhân đắc đạo tập trung tu dưỡng tinh thần và cống hiến cho những giá trị văn hóa tư tưởng cao thượng của nhân loại.",
        "loi_khuyen": "Không màng danh vọng hay quyền bính tầm thường, tập trung theo đuổi những giá trị tinh thần và lý tưởng sống cao đẹp của riêng mình.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：幹父之蠱，有子考無咎，厲終吉。",
        "am_han_viet": "Sơ Lục: Cán phụ chi cổ, hữu tử khảo vô cữu, lệ chung cát.",
        "dich_nghia": "Gánh vác sửa sang những việc đổ nát do người cha để lại, có người con hiếu thảo nối nghiệp thì người cha không bị chê trách, dẫu bước đầu nguy hiểm nhưng rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Cán phụ chi cổ, ý thừa khảo dã.",
        "luan_giai": "Con cái nối nghiệp dũng cảm đứng ra sửa chữa những sai lầm thiếu sót của thế hệ trước. Lòng hiếu thảo và tinh thần trách nhiệm giúp khôi phục gia đạo vẻ vang.",
        "loi_khuyen": "Dũng cảm nhận lãnh trách nhiệm khắc phục hậu quả tồn đọng từ trước, kiên trì sửa sai để xây dựng lại uy tín cho gia đình và tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：幹母之蠱，不可貞。",
        "am_han_viet": "Cửu Nhị: Cán mẫu chi cổ, bất khả trinh.",
        "dich_nghia": "Gánh vác sửa chữa lỗi lầm đổ nát của người mẹ, chớ nên quá cứng nhắc cố chấp gay gắt.",
        "tieu_tuong": "Tượng viết: Cán mẫu chi cổ, đắc trung đạo dã.",
        "luan_giai": "Đắc trung ở nội quái, xử lý việc thiếu sót của người mẹ cần dùng tình cảm dịu dàng khuyên nhủ khéo léo, không nên dùng biện pháp cứng rắn làm tổn thương tình mẫu tử.",
        "loi_khuyen": "Khéo léo tế nhị khi sửa chữa những sai sót của người thân hoặc cấp trên, dùng sự mềm mỏng để hóa giải bất hòa mà không làm mất hòa khí.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：幹父之蠱，小有悔，無大咎。",
        "am_han_viet": "Cửu Tam: Cán phụ chi cổ, tiểu hữu hối, vô đại cữu.",
        "dich_nghia": "Gánh vác sửa chữa việc đổ nát của cha để lại, có chút nóng vội ân hận nhỏ, nhưng không mắc lỗi lầm gì lớn.",
        "tieu_tuong": "Tượng viết: Cán phụ chi cổ, chung vô cữu dã.",
        "luan_giai": "Hơi quá cương cường và nóng nảy trong việc cải tổ, có thể gây ra va chạm nhỏ lúc ban đầu nhưng vì mục đích chấn hưng chính nghĩa nên kết quả cuối cùng vẫn tốt đẹp.",
        "loi_khuyen": "Kiên quyết tiến hành cải cách dù có thể vấp phải sự phản ứng nhỏ ban đầu, giữ vững mục tiêu tốt đẹp thì đại cuộc sẽ thành công.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：裕父之蠱，往見吝。",
        "am_han_viet": "Lục Tứ: Dụ phụ chi cổ, vãng kiến lận.",
        "dich_nghia": "Khoan dung dung túng cho những lỗi lầm tệ hại của cha để lại, nếu cứ tiếp tục tiến bước như vậy ắt chuốc lấy ân hận đáng tiếc.",
        "tieu_tuong": "Tượng viết: Dụ phụ chi cổ, vãng vị đắc dã.",
        "luan_giai": "Tính tình nhu nhược yếu đuối, thấy sai mà không dám sửa, che đậy tệ nạn cũ khiến sâu mọt ngày càng sinh sôi đục khoét nghiêm trọng hơn.",
        "loi_khuyen": "Tuyệt đối không bao che hay dung túng cho những hành vi sai trái trong nội bộ, phải dũng cảm đối diện để xử lý dứt điểm.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：幹父之蠱，用譽。",
        "am_han_viet": "Lục Ngũ: Cán phụ chi cổ, dụng dự.",
        "dich_nghia": "Gánh vác sửa chữa sự nghiệp đổ nát của cha để lại, được mọi người khen ngợi ngợi ca tiếng thơm vang xa.",
        "tieu_tuong": "Tượng viết: Cán phụ dụng dự, thừa dĩ đức dã.",
        "luan_giai": "Ở ngôi vị chí tôn nhu thuận đắc trung, biết dùng người hiền tài cùng chung tay gánh vác việc sửa chữa cơ đồ, chấn hưng đại nghiệp vẻ vang được xã hội tôn vinh.",
        "loi_khuyen": "Kêu gọi sự chung tay đóng góp của các chuyên gia và cộng sự giỏi để thực hiện công cuộc tái cơ cấu, thành quả đạt được sẽ mang lại uy tín vang dội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：不事王侯，高尚其事。",
        "am_han_viet": "Thượng Cửu: Bất sự vương hầu, cao thượng kỳ sự.",
        "dich_nghia": "Không chịu phụng sự cho vua chúa vương hầu mưu cầu danh lợi, giữ cho chí hướng sự nghiệp của mình thanh cao vượt bậc.",
        "tieu_tuong": "Tượng viết: Bất sự vương hầu, chí khả tắc dã.",
        "luan_giai": "Đứng ngoài vòng xoáy thế tục được mất, bậc cao nhân đắc đạo tập trung tu dưỡng tinh thần và cống hiến cho những giá trị văn hóa tư tưởng cao thượng của nhân loại.",
        "loi_khuyen": "Không màng danh vọng hay quyền bính tầm thường, tập trung theo đuổi những giá trị tinh thần và lý tưởng sống cao đẹp của riêng mình.",
        "cat_hung": "Cát"
      }
    ]
  },
  "19": {
    "id": 19,
    "code": "110000",
    "name": "Địa Trạch Lâm",
    "alias": "Địa Trạch Lâm",
    "chinese": "臨",
    "pinyin": "Lín",
    "short_meaning": "Lớn mạnh tiến bước, dương khí dâng cao, giám sát chu toàn",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 9.1,
    "score": 9.1,
    "cat_hung": "Đại Cát",
    "thoan_tu": {
      "han": "臨：元亨，利貞。至于八月有凶。",
      "am_han_viet": "Lâm: Nguyên hanh, lợi trinh. Chí vu bát nguyệt hữu hung.",
      "dich_nghia": "Quẻ Lâm khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực. Đến tháng Tám (khi khí âm lớn mạnh đảo ngược lại) thì có điều hung hiểm.",
      "thoan_truyen": "Thoán viết: Lâm, cương tẩm trường, duyệt nhi thuận, cương trung nhi ứng, đại hanh dĩ chính, thiên chi đạo dã. Chí vu bát nguyệt hữu hung, tiêu bất khả cửu dã."
    },
    "thuan_tu": "Quẻ Lâm khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực. Đến tháng Tám (khi khí âm lớn mạnh đảo ngược lại) thì có điều hung hiểm.",
    "thuan_truyen": "Thoán viết: Lâm, cương tẩm trường, duyệt nhi thuận, cương trung nhi ứng, đại hanh dĩ chính, thiên chi đạo dã. Chí vu bát nguyệt hữu hung, tiêu bất khả cửu dã.",
    "dai_tuong": "Tượng viết: Trạch thượng hữu địa, lâm, quân tử dĩ giáo tư vô cùng, dung bảo dân vô cương. (Trên đầm nước có đất bao bọc là quẻ Lâm, người quân tử noi theo đó mà dạy dỗ muôn dân không ngơi nghỉ, bao dung bảo bọc nhân dân vô bờ bến).",
    "ung_dung": {
      "tong_quat": "Thời vận dương khí đang trên đà lớn mạnh dâng cao, cơ hội mở rộng tầm ảnh hưởng và giám sát điều hành công việc chu toàn. Tuy nhiên cần cảnh giác quy luật tuần hoàn, lo phòng bị trước khi vận suy thoái đến.",
      "su_nghiep": "Sự nghiệp đang trên đà tăng trưởng mạnh mẽ, được cấp trên giao phó quyền giám sát và điều hành các dự án trọng điểm. Cần sâu sát thực tế và nâng đỡ cấp dưới.",
      "tai_chinh": "Doanh thu và lợi nhuận liên tục gia tăng, các kế hoạch mở rộng thị trường gặt hái kết quả khả quan. Nên tích lũy quỹ dự phòng tài chính cho mùa giáp hạt sau này.",
      "tinh_cam": "Tình cảm phát triển thuận lợi, đôi lứa ngày càng gắn bó khăng khít. Sự quan tâm chu đáo và che chở lẫn nhau tạo dựng niềm tin yêu vững chắc.",
      "thoi_van": "Sinh lực tràn trề, sức đề kháng tốt, tinh thần vui vẻ hoạt bát. Cần duy trì chế độ tập luyện thể dục thể thao đều đặn để giữ vững phong độ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận dương khí đang trên đà lớn mạnh dâng cao, cơ hội mở rộng tầm ảnh hưởng và giám sát điều hành công việc chu toàn. Tuy nhiên cần cảnh giác quy luật tuần hoàn, lo phòng bị trước khi vận suy thoái đến.",
      "su_nghiep": "Sự nghiệp đang trên đà tăng trưởng mạnh mẽ, được cấp trên giao phó quyền giám sát và điều hành các dự án trọng điểm. Cần sâu sát thực tế và nâng đỡ cấp dưới.",
      "tai_chinh": "Doanh thu và lợi nhuận liên tục gia tăng, các kế hoạch mở rộng thị trường gặt hái kết quả khả quan. Nên tích lũy quỹ dự phòng tài chính cho mùa giáp hạt sau này.",
      "tinh_cam": "Tình cảm phát triển thuận lợi, đôi lứa ngày càng gắn bó khăng khít. Sự quan tâm chu đáo và che chở lẫn nhau tạo dựng niềm tin yêu vững chắc.",
      "thoi_van": "Sinh lực tràn trề, sức đề kháng tốt, tinh thần vui vẻ hoạt bát. Cần duy trì chế độ tập luyện thể dục thể thao đều đặn để giữ vững phong độ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：咸臨，貞吉。",
        "am_han_viet": "Sơ Cửu: Hàm lâm, trinh cát.",
        "dich_nghia": "Dùng lòng cảm hóa chân thành mà cùng nhau tiến bước giám sát việc lớn, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Hàm lâm trinh cát, chí hành chính dã.",
        "luan_giai": "Hào dương cương ở đầu quẻ Lâm, cùng hào Cửu Nhị hợp lực cảm hóa lòng người, tiến lên hành sự đường hoàng quang minh chính đại.",
        "loi_khuyen": "Dùng tấm lòng chân thành để kêu gọi sự hợp tác của các cộng sự, cùng nhau đồng lòng triển khai công việc với sự chính trực.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：咸臨，吉，無不利。",
        "am_han_viet": "Cửu Nhị: Hàm lâm, cát, vô bất lợi.",
        "dich_nghia": "Lấy lòng cảm hóa chân thành mà đến với mọi người, tốt lành, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Hàm lâm cát vô bất lợi, vị thuận mệnh dã.",
        "luan_giai": "Đắc trung cương kiện, đức độ cảm hóa sâu sắc ứng hợp với minh quân Lục Ngũ ở trên. Thu phục được lòng người thì mưu sự tất thành, vạn sự hanh thông.",
        "loi_khuyen": "Phát huy năng lực lãnh đạo bằng sự thấu hiểu và tôn trọng nhân viên, tạo sự gắn kết bền chặt để cùng hoàn thành mục tiêu lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：甘臨，無攸利。既憂之，無咎。",
        "am_han_viet": "Lục Tam: Cam lâm, vô du lợi. Ký ưu chi, vô cữu.",
        "dich_nghia": "Dùng lời ngọt ngào giả dối để giám sát tiếp cận người khác thì chẳng có ích lợi gì. Nếu biết tự lo sợ ăn năn mà sửa đổi thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Cam lâm, vị bất đương dã. Ký ưu chi, cữu bất trường dã.",
        "luan_giai": "Bất trung bất chính, muốn dùng xảo ngôn nịnh bợ để quản lý người dưới khiến người ta nghi ngờ. Biết kịp thời giật mình lo sợ sửa đổi tâm tính thì tránh được tai họa.",
        "loi_khuyen": "Tránh dùng những lời hứa hão huyền hay xảo ngôn mị dân, thay bằng hành động thực tế chân thành để lấy lại lòng tin của mọi người.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：至臨，無咎。",
        "am_han_viet": "Lục Tứ: Chí lâm, vô cữu.",
        "dich_nghia": "Tự mình thân hành hạ mình đến tận nơi để tiếp cận giám sát công việc, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Chí lâm vô cữu, vị đương dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, đích thân hạ mình cầu hiền tài Sơ Cửu ở dưới, sát sao với thực tế đời sống nhân dân thì hoàn thành xuất sắc trọng trách.",
        "loi_khuyen": "Trực tiếp xuống tận hiện trường để khảo sát nắm bắt tình hình thực tế, lắng nghe tâm tư nguyện vọng của cấp dưới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：知臨，大君之宜，吉。",
        "am_han_viet": "Lục Ngũ: Tri lâm, đại quân chi nghi, cát.",
        "dich_nghia": "Dùng trí tuệ sáng suốt để giám sát quản lý nhân dân, đúng với phong thái đấng minh quân tài đức, tốt lành.",
        "tieu_tuong": "Tượng viết: Đại quân chi nghi, hành trung chi vị dã.",
        "luan_giai": "Ở ngôi vị chí tôn nhu thuận đắc trung, biết trao quyền cho hào Cửu Nhị tài ba hành sự mà mình chỉ đứng trên giám sát định hướng vĩ mô. Thuật dùng người đỉnh cao.",
        "loi_khuyen": "Tập trung vào công tác hoạch định chiến lược và giám sát vĩ mô, trao quyền tự chủ và tin tưởng vào năng lực của đội ngũ cấp dưới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：敦臨，吉，無咎。",
        "am_han_viet": "Thượng Lục: Đôn lâm, cát, vô cữu.",
        "dich_nghia": "Lấy tấm lòng đôn hậu chân thật sâu dày mà đối đãi giám sát nhân dân, tốt lành, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Đôn lâm chi cát, chí tại nội dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Lâm nhưng không hề kênh kiệu xa cách, một lòng hướng về cấp dưới bằng tình thương bao la đôn hậu, được muôn người kính phục tôn sùng.",
        "loi_khuyen": "Đối xử với mọi người bằng tình cảm chân thành đôn hậu, lấy đức độ cảm hóa nhân tâm để duy trì sự đoàn kết gắn bó dài lâu.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：咸臨，貞吉。",
        "am_han_viet": "Sơ Cửu: Hàm lâm, trinh cát.",
        "dich_nghia": "Dùng lòng cảm hóa chân thành mà cùng nhau tiến bước giám sát việc lớn, giữ đạo chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Hàm lâm trinh cát, chí hành chính dã.",
        "luan_giai": "Hào dương cương ở đầu quẻ Lâm, cùng hào Cửu Nhị hợp lực cảm hóa lòng người, tiến lên hành sự đường hoàng quang minh chính đại.",
        "loi_khuyen": "Dùng tấm lòng chân thành để kêu gọi sự hợp tác của các cộng sự, cùng nhau đồng lòng triển khai công việc với sự chính trực.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：咸臨，吉，無不利。",
        "am_han_viet": "Cửu Nhị: Hàm lâm, cát, vô bất lợi.",
        "dich_nghia": "Lấy lòng cảm hóa chân thành mà đến với mọi người, tốt lành, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Hàm lâm cát vô bất lợi, vị thuận mệnh dã.",
        "luan_giai": "Đắc trung cương kiện, đức độ cảm hóa sâu sắc ứng hợp với minh quân Lục Ngũ ở trên. Thu phục được lòng người thì mưu sự tất thành, vạn sự hanh thông.",
        "loi_khuyen": "Phát huy năng lực lãnh đạo bằng sự thấu hiểu và tôn trọng nhân viên, tạo sự gắn kết bền chặt để cùng hoàn thành mục tiêu lớn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：甘臨，無攸利。既憂之，無咎。",
        "am_han_viet": "Lục Tam: Cam lâm, vô du lợi. Ký ưu chi, vô cữu.",
        "dich_nghia": "Dùng lời ngọt ngào giả dối để giám sát tiếp cận người khác thì chẳng có ích lợi gì. Nếu biết tự lo sợ ăn năn mà sửa đổi thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Cam lâm, vị bất đương dã. Ký ưu chi, cữu bất trường dã.",
        "luan_giai": "Bất trung bất chính, muốn dùng xảo ngôn nịnh bợ để quản lý người dưới khiến người ta nghi ngờ. Biết kịp thời giật mình lo sợ sửa đổi tâm tính thì tránh được tai họa.",
        "loi_khuyen": "Tránh dùng những lời hứa hão huyền hay xảo ngôn mị dân, thay bằng hành động thực tế chân thành để lấy lại lòng tin của mọi người.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：至臨，無咎。",
        "am_han_viet": "Lục Tứ: Chí lâm, vô cữu.",
        "dich_nghia": "Tự mình thân hành hạ mình đến tận nơi để tiếp cận giám sát công việc, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Chí lâm vô cữu, vị đương dã.",
        "luan_giai": "Âm nhu đắc vị ở ngoại quái, đích thân hạ mình cầu hiền tài Sơ Cửu ở dưới, sát sao với thực tế đời sống nhân dân thì hoàn thành xuất sắc trọng trách.",
        "loi_khuyen": "Trực tiếp xuống tận hiện trường để khảo sát nắm bắt tình hình thực tế, lắng nghe tâm tư nguyện vọng của cấp dưới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：知臨，大君之宜，吉。",
        "am_han_viet": "Lục Ngũ: Tri lâm, đại quân chi nghi, cát.",
        "dich_nghia": "Dùng trí tuệ sáng suốt để giám sát quản lý nhân dân, đúng với phong thái đấng minh quân tài đức, tốt lành.",
        "tieu_tuong": "Tượng viết: Đại quân chi nghi, hành trung chi vị dã.",
        "luan_giai": "Ở ngôi vị chí tôn nhu thuận đắc trung, biết trao quyền cho hào Cửu Nhị tài ba hành sự mà mình chỉ đứng trên giám sát định hướng vĩ mô. Thuật dùng người đỉnh cao.",
        "loi_khuyen": "Tập trung vào công tác hoạch định chiến lược và giám sát vĩ mô, trao quyền tự chủ và tin tưởng vào năng lực của đội ngũ cấp dưới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：敦臨，吉，無咎。",
        "am_han_viet": "Thượng Lục: Đôn lâm, cát, vô cữu.",
        "dich_nghia": "Lấy tấm lòng đôn hậu chân thật sâu dày mà đối đãi giám sát nhân dân, tốt lành, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Đôn lâm chi cát, chí tại nội dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Lâm nhưng không hề kênh kiệu xa cách, một lòng hướng về cấp dưới bằng tình thương bao la đôn hậu, được muôn người kính phục tôn sùng.",
        "loi_khuyen": "Đối xử với mọi người bằng tình cảm chân thành đôn hậu, lấy đức độ cảm hóa nhân tâm để duy trì sự đoàn kết gắn bó dài lâu.",
        "cat_hung": "Cát"
      }
    ]
  },
  "20": {
    "id": 20,
    "code": "000011",
    "name": "Phong Địa Quan",
    "alias": "Phong Địa Quan",
    "chinese": "觀",
    "pinyin": "Guān",
    "short_meaning": "Quan sát chiêm nghiệm, làm gương sáng mẫu mực cho đời",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 7.0,
    "score": 7.0,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "觀：盥而不薦，有孚顒若。",
      "am_han_viet": "Quan: Quán nhi bất tiến, hữu phu ung nhược.",
      "dich_nghia": "Quẻ Quan rửa tay sạch sẽ trước khi làm lễ tế mà chưa dâng lễ vật, lòng thành kính trang nghiêm lộ rõ ra ngoài khiến muôn người ngưỡng vọng trông theo.",
      "thoan_truyen": "Thoán viết: Đại quan tại thượng, thuận nhi tốn, trung chính dĩ quan thiên hạ. Quan quán nhi bất tiến hữu phu ung nhược, hạ quan nhi hóa dã. Quan thiên chi thần đạo nhi tứ thời bất thức, thánh nhân dĩ thần đạo thiết giáo nhi thiên hạ phục hĩ."
    },
    "thuan_tu": "Quẻ Quan rửa tay sạch sẽ trước khi làm lễ tế mà chưa dâng lễ vật, lòng thành kính trang nghiêm lộ rõ ra ngoài khiến muôn người ngưỡng vọng trông theo.",
    "thuan_truyen": "Thoán viết: Đại quan tại thượng, thuận nhi tốn, trung chính dĩ quan thiên hạ. Quan quán nhi bất tiến hữu phu ung nhược, hạ quan nhi hóa dã. Quan thiên chi thần đạo nhi tứ thời bất thức, thánh nhân dĩ thần đạo thiết giáo nhi thiên hạ phục hĩ.",
    "dai_tuong": "Tượng viết: Phong hành địa thượng, quan, tiên vương dĩ tỉnh phương quan dân thiết giáo. (Gió thổi lướt trên mặt đất là quẻ Quan, các bậc tiên vương noi theo đó mà tuần thú khắp các phương quan sát phong tục nhân dân để lập ra chính sách giáo hóa).",
    "ung_dung": {
      "tong_quat": "Thời kỳ tĩnh tâm quan sát chiêm nghiệm, đánh giá tình hình khách quan từ góc nhìn bao quát trên cao. Người lãnh đạo cần làm gương sáng về đạo đức và nhân cách để cảm hóa quần chúng noi theo.",
      "su_nghiep": "Chưa nên vội vã đưa ra các quyết định mở rộng đầu tư. Hãy dành thời gian nghiên cứu thị trường, khảo sát nhu cầu khách hàng và đánh giá lại năng lực nội tại của doanh nghiệp.",
      "tai_chinh": "Quan sát kỹ lưỡng các chuyển động của thị trường chứng khoán và bất động sản. Tránh giải ngân khi chưa có đầy đủ báo cáo phân tích rủi ro đáng tin cậy.",
      "tinh_cam": "Quan sát hành vi và lối sống của đối phương trong thực tế để thấu hiểu sâu sắc hơn. Lấy sự chân thành và gương mẫu của mình để vun đắp mối quan hệ lành mạnh.",
      "thoi_van": "Tâm trí cần sự thanh tịnh an tĩnh, tránh xa những chốn ồn ào thị phi. Đi du lịch tĩnh dưỡng hoặc tìm hiểu văn hóa nghệ thuật giúp nâng cao chiều sâu tâm hồn."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ tĩnh tâm quan sát chiêm nghiệm, đánh giá tình hình khách quan từ góc nhìn bao quát trên cao. Người lãnh đạo cần làm gương sáng về đạo đức và nhân cách để cảm hóa quần chúng noi theo.",
      "su_nghiep": "Chưa nên vội vã đưa ra các quyết định mở rộng đầu tư. Hãy dành thời gian nghiên cứu thị trường, khảo sát nhu cầu khách hàng và đánh giá lại năng lực nội tại của doanh nghiệp.",
      "tai_chinh": "Quan sát kỹ lưỡng các chuyển động của thị trường chứng khoán và bất động sản. Tránh giải ngân khi chưa có đầy đủ báo cáo phân tích rủi ro đáng tin cậy.",
      "tinh_cam": "Quan sát hành vi và lối sống của đối phương trong thực tế để thấu hiểu sâu sắc hơn. Lấy sự chân thành và gương mẫu của mình để vun đắp mối quan hệ lành mạnh.",
      "thoi_van": "Tâm trí cần sự thanh tịnh an tĩnh, tránh xa những chốn ồn ào thị phi. Đi du lịch tĩnh dưỡng hoặc tìm hiểu văn hóa nghệ thuật giúp nâng cao chiều sâu tâm hồn."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：童觀，小人無咎，君子吝。",
        "am_han_viet": "Sơ Lục: Đồng quan, tiểu nhân vô cữu, quân tử lận.",
        "dich_nghia": "Nhìn nhận sự việc nông cạn như đứa trẻ con non nớt, kẻ tiểu nhân tầm thường thì không có lỗi gì, người quân tử hiểu biết mà nhìn như vậy thì đáng tiếc.",
        "tieu_tuong": "Tượng viết: Sơ lục đồng quan, tiểu nhân đạo dã.",
        "luan_giai": "Ở vị trí thấp xa cách ánh sáng minh triết, tầm nhìn hạn hẹp chỉ thấy cái trước mắt. Kẻ bình dân không trách, nhưng người gánh vác việc lớn mà nhìn thiển cận thì đáng chê trách.",
        "loi_khuyen": "Nâng cao tầm nhìn bao quát chiến lược, không nên chỉ nhìn nhận vấn đề một cách phiến diện bề nổi như trẻ nhỏ.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：闚觀，利女貞。",
        "am_han_viet": "Lục Nhị: Khuy quan, lợi nữ trinh.",
        "dich_nghia": "Dòm ngó nhìn trộm qua khe cửa hẹp, có lợi cho sự giữ gìn đức hạnh của người phụ nữ trong chốn khuê phòng.",
        "tieu_tuong": "Tượng viết: Khuy quan nữ trinh, diệc khả xú dã.",
        "luan_giai": "Tầm nhìn bị giới hạn qua khe cửa, chỉ phù hợp với việc tề gia nội trợ của nữ giới; nếu đem tầm nhìn hạn chế này ra quyết định việc quốc gia đại sự ắt chuốc lấy xấu hổ.",
        "loi_khuyen": "Mở rộng tầm mắt ra ngoài thế giới lớn, không nên tự giam mình trong phạm vi hiểu biết hẹp hòi của bản thân khi giải quyết đại sự.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：觀我生，進退。",
        "am_han_viet": "Lục Tam: Quan ngã sinh, tiến thoái.",
        "dich_nghia": "Tự quan sát nhìn lại hành vi lối sống của bản thân mình để quyết định nên tiến hay nên lui.",
        "tieu_tuong": "Tượng viết: Quan ngã sinh tiến thoái, vị thất đạo dã.",
        "luan_giai": "Ở vị trí ranh giới giữa nội và ngoại quái, biết tự soi gương kiểm điểm bản thân, thấy lòng dân và thời thế thuận thì tiến, bất lợi thì lui, không hề sai lạc đạo lý.",
        "loi_khuyen": "Thường xuyên tự kiểm điểm lại kết quả công việc và năng lực của bản thân, linh hoạt quyết định tiến thoái dựa trên thực tế khách quan.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：觀國之光，利用賓于王。",
        "am_han_viet": "Lục Tứ: Quan quốc chi quang, lợi dụng tân vu vương.",
        "dich_nghia": "Chiêm ngưỡng vẻ đẹp tươi sáng văn minh của đất nước, có lợi cho việc được nhà vua đón rước làm khách quý phụng sự triều đình.",
        "tieu_tuong": "Tượng viết: Quan quốc chi quang, thượng tân dã.",
        "luan_giai": "Đắc vị ở ngoại quái gần gũi minh quân, có tầm nhìn thấu suốt sự hưng thịnh văn minh của đất nước, được quân vương trọng dụng làm bậc hiền sĩ quốc khách.",
        "loi_khuyen": "Nghiên cứu học hỏi những tinh hoa văn hóa và mô hình quản trị tiên tiến, đem tài năng cống hiến cho sự phát triển của tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：觀我生，君子無咎。",
        "am_han_viet": "Cửu Ngũ: Quan ngã sinh, quân tử vô cữu.",
        "dich_nghia": "Tự nhìn lại phẩm hạnh đức độ và chính sách của mình qua đời sống ấm no của nhân dân, người quân tử không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quan ngã sinh, quan dân dã.",
        "luan_giai": "Ngôi vị chí tôn của quẻ Quan, bậc minh quân tự soi xét lòng mình qua sự hài lòng và hạnh phúc của muôn dân, đức độ lan tỏa làm gương sáng cho muôn đời.",
        "loi_khuyen": "Đánh giá hiệu quả lãnh đạo qua sự hài lòng và phát triển của đội ngũ nhân viên, luôn tu dưỡng bản thân để làm gương sáng cho tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：觀其生，君子無咎。",
        "am_han_viet": "Thượng Cửu: Quan kỳ sinh, quân tử vô cữu.",
        "dich_nghia": "Bậc cao nhân đứng trên đỉnh cao quan sát chiêm nghiệm lẽ sinh hóa của muôn loài, người quân tử không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quan kỳ sinh, chí vị bình dã.",
        "luan_giai": "Đã vượt ra ngoài danh lợi thế tục, đứng ở tầng cao triết học chiêm nghiệm quy luật vận hành của vũ trụ và kiếp nhân sinh, tâm hồn khoáng đạt thanh cao.",
        "loi_khuyen": "Giữ tâm thế siêu nhiên tĩnh tại, nhìn nhận mọi biến động của cuộc đời bằng con mắt từ bi và trí tuệ thấu suốt.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：童觀，小人無咎，君子吝。",
        "am_han_viet": "Sơ Lục: Đồng quan, tiểu nhân vô cữu, quân tử lận.",
        "dich_nghia": "Nhìn nhận sự việc nông cạn như đứa trẻ con non nớt, kẻ tiểu nhân tầm thường thì không có lỗi gì, người quân tử hiểu biết mà nhìn như vậy thì đáng tiếc.",
        "tieu_tuong": "Tượng viết: Sơ lục đồng quan, tiểu nhân đạo dã.",
        "luan_giai": "Ở vị trí thấp xa cách ánh sáng minh triết, tầm nhìn hạn hẹp chỉ thấy cái trước mắt. Kẻ bình dân không trách, nhưng người gánh vác việc lớn mà nhìn thiển cận thì đáng chê trách.",
        "loi_khuyen": "Nâng cao tầm nhìn bao quát chiến lược, không nên chỉ nhìn nhận vấn đề một cách phiến diện bề nổi như trẻ nhỏ.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：闚觀，利女貞。",
        "am_han_viet": "Lục Nhị: Khuy quan, lợi nữ trinh.",
        "dich_nghia": "Dòm ngó nhìn trộm qua khe cửa hẹp, có lợi cho sự giữ gìn đức hạnh của người phụ nữ trong chốn khuê phòng.",
        "tieu_tuong": "Tượng viết: Khuy quan nữ trinh, diệc khả xú dã.",
        "luan_giai": "Tầm nhìn bị giới hạn qua khe cửa, chỉ phù hợp với việc tề gia nội trợ của nữ giới; nếu đem tầm nhìn hạn chế này ra quyết định việc quốc gia đại sự ắt chuốc lấy xấu hổ.",
        "loi_khuyen": "Mở rộng tầm mắt ra ngoài thế giới lớn, không nên tự giam mình trong phạm vi hiểu biết hẹp hòi của bản thân khi giải quyết đại sự.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：觀我生，進退。",
        "am_han_viet": "Lục Tam: Quan ngã sinh, tiến thoái.",
        "dich_nghia": "Tự quan sát nhìn lại hành vi lối sống của bản thân mình để quyết định nên tiến hay nên lui.",
        "tieu_tuong": "Tượng viết: Quan ngã sinh tiến thoái, vị thất đạo dã.",
        "luan_giai": "Ở vị trí ranh giới giữa nội và ngoại quái, biết tự soi gương kiểm điểm bản thân, thấy lòng dân và thời thế thuận thì tiến, bất lợi thì lui, không hề sai lạc đạo lý.",
        "loi_khuyen": "Thường xuyên tự kiểm điểm lại kết quả công việc và năng lực của bản thân, linh hoạt quyết định tiến thoái dựa trên thực tế khách quan.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：觀國之光，利用賓于王。",
        "am_han_viet": "Lục Tứ: Quan quốc chi quang, lợi dụng tân vu vương.",
        "dich_nghia": "Chiêm ngưỡng vẻ đẹp tươi sáng văn minh của đất nước, có lợi cho việc được nhà vua đón rước làm khách quý phụng sự triều đình.",
        "tieu_tuong": "Tượng viết: Quan quốc chi quang, thượng tân dã.",
        "luan_giai": "Đắc vị ở ngoại quái gần gũi minh quân, có tầm nhìn thấu suốt sự hưng thịnh văn minh của đất nước, được quân vương trọng dụng làm bậc hiền sĩ quốc khách.",
        "loi_khuyen": "Nghiên cứu học hỏi những tinh hoa văn hóa và mô hình quản trị tiên tiến, đem tài năng cống hiến cho sự phát triển của tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：觀我生，君子無咎。",
        "am_han_viet": "Cửu Ngũ: Quan ngã sinh, quân tử vô cữu.",
        "dich_nghia": "Tự nhìn lại phẩm hạnh đức độ và chính sách của mình qua đời sống ấm no của nhân dân, người quân tử không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quan ngã sinh, quan dân dã.",
        "luan_giai": "Ngôi vị chí tôn của quẻ Quan, bậc minh quân tự soi xét lòng mình qua sự hài lòng và hạnh phúc của muôn dân, đức độ lan tỏa làm gương sáng cho muôn đời.",
        "loi_khuyen": "Đánh giá hiệu quả lãnh đạo qua sự hài lòng và phát triển của đội ngũ nhân viên, luôn tu dưỡng bản thân để làm gương sáng cho tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：觀其生，君子無咎。",
        "am_han_viet": "Thượng Cửu: Quan kỳ sinh, quân tử vô cữu.",
        "dich_nghia": "Bậc cao nhân đứng trên đỉnh cao quan sát chiêm nghiệm lẽ sinh hóa của muôn loài, người quân tử không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quan kỳ sinh, chí vị bình dã.",
        "luan_giai": "Đã vượt ra ngoài danh lợi thế tục, đứng ở tầng cao triết học chiêm nghiệm quy luật vận hành của vũ trụ và kiếp nhân sinh, tâm hồn khoáng đạt thanh cao.",
        "loi_khuyen": "Giữ tâm thế siêu nhiên tĩnh tại, nhìn nhận mọi biến động của cuộc đời bằng con mắt từ bi và trí tuệ thấu suốt.",
        "cat_hung": "Cát"
      }
    ]
  },
  "21": {
    "id": 21,
    "code": "100101",
    "name": "Hỏa Lôi Phệ Hạp",
    "alias": "Hỏa Lôi Phệ Hạp",
    "chinese": "噬嗑",
    "pinyin": "Shì kè",
    "short_meaning": "Cắn hợp trừng phạt, dùng pháp luật công minh trừ rào cản",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 7.9,
    "score": 7.9,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "噬嗑：亨。利用獄。",
      "am_han_viet": "Phệ Hạp: Hanh. Lợi dụng ngục.",
      "dich_nghia": "Quẻ Phệ Hạp hanh thông. Có lợi cho việc dùng hình ngục pháp luật công minh để trừng trị kẻ gian tà.",
      "thoan_truyen": "Thoán viết: Di trung hữu vật viết phệ hạp, phệ hạp nhi hanh. Cương nhu phân, động nhi minh, lôi điện hợp nhi chương. Nhu đắc trung nhi thượng hành, tuy bất đương vị, lợi dụng ngục dã."
    },
    "thuan_tu": "Quẻ Phệ Hạp hanh thông. Có lợi cho việc dùng hình ngục pháp luật công minh để trừng trị kẻ gian tà.",
    "thuan_truyen": "Thoán viết: Di trung hữu vật viết phệ hạp, phệ hạp nhi hanh. Cương nhu phân, động nhi minh, lôi điện hợp nhi chương. Nhu đắc trung nhi thượng hành, tuy bất đương vị, lợi dụng ngục dã.",
    "dai_tuong": "Tượng viết: Lôi điện phệ hạp, tiên vương dĩ minh phạt sắc pháp. (Sấm sét cùng nổ sáng rực soi tỏ muôn nơi là quẻ Phệ Hạp, các bậc tiên vương noi theo đó mà làm rõ hình phạt và ban bố pháp luật nghiêm minh).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Phệ Hạp tượng trưng cho việc cắn đứt vật cản ở giữa hai hàm răng, loại bỏ các trở ngại tiêu cực. Cần dùng pháp luật công minh, kỷ cương dứt khoát để dẹp trừ kẻ phá hoại, lập lại trật tự kỷ cương.",
      "su_nghiep": "Doanh nghiệp cần mạnh tay xử lý các sai phạm tài chính, tham nhũng hoặc gian lận hợp đồng. Giải quyết dứt điểm các vướng mắc pháp lý để thông suốt hoạt động kinh doanh.",
      "tai_chinh": "Thu hồi các khoản công nợ chây ì bằng biện pháp pháp lý quyết liệt. Rà soát chặt chẽ các điều khoản hợp đồng kinh tế để bảo vệ quyền lợi hợp pháp.",
      "tinh_cam": "Cần dứt khoát nói rõ sự thật để giải tỏa những bức xúc nghi ngờ tích tụ bấy lâu. Tránh để sự mập mờ phá hoại tình cảm đôi bên.",
      "thoi_van": "Chú ý chăm sóc răng miệng, họng và hệ tiêu hóa. Giữ tâm trí thanh thản, tránh sự nóng giận lôi thôi dẫn đến các vụ kiện tụng mệt mỏi."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Phệ Hạp tượng trưng cho việc cắn đứt vật cản ở giữa hai hàm răng, loại bỏ các trở ngại tiêu cực. Cần dùng pháp luật công minh, kỷ cương dứt khoát để dẹp trừ kẻ phá hoại, lập lại trật tự kỷ cương.",
      "su_nghiep": "Doanh nghiệp cần mạnh tay xử lý các sai phạm tài chính, tham nhũng hoặc gian lận hợp đồng. Giải quyết dứt điểm các vướng mắc pháp lý để thông suốt hoạt động kinh doanh.",
      "tai_chinh": "Thu hồi các khoản công nợ chây ì bằng biện pháp pháp lý quyết liệt. Rà soát chặt chẽ các điều khoản hợp đồng kinh tế để bảo vệ quyền lợi hợp pháp.",
      "tinh_cam": "Cần dứt khoát nói rõ sự thật để giải tỏa những bức xúc nghi ngờ tích tụ bấy lâu. Tránh để sự mập mờ phá hoại tình cảm đôi bên.",
      "thoi_van": "Chú ý chăm sóc răng miệng, họng và hệ tiêu hóa. Giữ tâm trí thanh thản, tránh sự nóng giận lôi thôi dẫn đến các vụ kiện tụng mệt mỏi."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：屨校滅趾，無咎。",
        "am_han_viet": "Sơ Cửu: Lũ giáo diệt chỉ, vô cữu.",
        "dich_nghia": "Mang cùm vào chân làm cụt ngón chân phạm lỗi nhỏ, biết răn đe ngay từ đầu thì không có lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Lũ giáo diệt chỉ, bất hành dã.",
        "luan_giai": "Kẻ mới phạm lỗi nhỏ bị trừng phạt kịp thời để ngăn chặn mầm mống tội ác lớn về sau. Hình phạt răn đe mang tính giáo dục cứu vớt con người.",
        "loi_khuyen": "Nghiêm khắc chấn chỉnh ngay các sai phạm nhỏ của cấp dưới hoặc bản thân, không để khuyết điểm nhỏ tích tụ thành đại họa.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：噬膚滅鼻，無咎。",
        "am_han_viet": "Lục Nhị: Phệ phu diệt tị, vô cữu.",
        "dich_nghia": "Cắn vào miếng thịt mềm ngập sâu đến tận mũi, xử phạt kẻ có tội thích đáng, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Phệ phu diệt tị, thừa cương dã.",
        "luan_giai": "Đắc trung ở nội quái, xử phạt kẻ phạm pháp một cách thuận lợi dễ dàng như cắn thịt mềm, tuy có hơi nghiêm khắc quá mức nhưng vì giữ gìn công lý nên vô cữu.",
        "loi_khuyen": "Xử lý các tình huống vi phạm một cách dứt khoát và công tâm, không nương tay với những hành vi cố tình làm trái quy định.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：噬臘肉，遇毒。小吝，無咎。",
        "am_han_viet": "Lục Tam: Phệ lạp nhục, ngộ độc. Tiểu lận, vô cữu.",
        "dich_nghia": "Cắn vào miếng thịt khô cũ kỹ bị nhiễm phải chất độc, có chút đáng tiếc xấu hổ, nhưng không mắc lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Ngộ độc, vị bất đương dã.",
        "luan_giai": "Xử lý kẻ phạm tội gian xảo ngoan cố lâu năm bị đối phương phản kháng gây khó dễ. Cần kiên quyết vượt qua trở ngại để bảo vệ lẽ phải.",
        "loi_khuyen": "Chuẩn bị tâm lý đối phó với những phản ứng tiêu cực khi giải quyết các vấn đề tồn đọng phức tạp, kiên trì giữ vững lập trường công lý.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：噬乾胏，得金矢，利艱貞，吉。",
        "am_han_viet": "Cửu Tứ: Phệ can tỉ, đắc kim thỉ, lợi gian trinh, cát.",
        "dich_nghia": "Cắn miếng thịt khô có lẫn xương cứng, tìm được mũi tên vàng quý giá, có lợi trong sự gian nan giữ lòng chính bền, tốt lành.",
        "tieu_tuong": "Tượng viết: Lợi gian trinh cát, vị quang dã.",
        "luan_giai": "Gặp phải vụ án hóc búa nan giải, nhưng nhờ có bản lĩnh cương trực sáng suốt như mũi tên vàng, dốc lòng điều tra làm sáng tỏ chân tướng, giành thắng lợi vẻ vang.",
        "loi_khuyen": "Kiên trì đối mặt với những thử thách cam go nhất trong công việc, sự liêm chính và kiên định sẽ giúp tìm ra giải pháp vàng đột phá.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：噬乾肉，得黃金，貞厲，無咎。",
        "am_han_viet": "Lục Ngũ: Phệ can nhục, đắc hoàng kim, trinh lệ, vô cữu.",
        "dich_nghia": "Cắn miếng thịt khô, tìm được vàng ròng quý báu, giữ đạo chính bền dẫu biết nguy hiểm, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Trinh lệ vô cữu, đắc đương dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, phân xử các vụ việc phức tạp bằng đức tính công minh trung hậu như vàng ròng, đem lại sự an hòa cho xã hội.",
        "loi_khuyen": "Giữ vững sự công tâm và lòng nhân ái khi giải quyết các mâu thuẫn lớn, phần thưởng quý giá nhất là niềm tin yêu của tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：何校滅耳，凶。",
        "am_han_viet": "Thượng Cửu: Hà giáo diệt nhĩ, hung.",
        "dich_nghia": "Mang gông cùm nặng nề lên cổ làm che lấp cả hai tai không nghe được lời khuyên can, hung hiểm tột cùng.",
        "tieu_tuong": "Tượng viết: Hà giáo diệt nhĩ, thông bất thính dã.",
        "luan_giai": "Tội ác tày trời tích tụ đến cùng cực, ngoan cố bịt tai không chịu nghe lời khuyên thiện lương, cuối cùng chuốc lấy hình phạt nặng nề nhất của pháp luật.",
        "loi_khuyen": "Lắng nghe lời can gián chân thành của mọi người xung quanh, tuyệt đối không bảo thủ mù quáng lún sâu vào con đường sai lầm.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：屨校滅趾，無咎。",
        "am_han_viet": "Sơ Cửu: Lũ giáo diệt chỉ, vô cữu.",
        "dich_nghia": "Mang cùm vào chân làm cụt ngón chân phạm lỗi nhỏ, biết răn đe ngay từ đầu thì không có lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Lũ giáo diệt chỉ, bất hành dã.",
        "luan_giai": "Kẻ mới phạm lỗi nhỏ bị trừng phạt kịp thời để ngăn chặn mầm mống tội ác lớn về sau. Hình phạt răn đe mang tính giáo dục cứu vớt con người.",
        "loi_khuyen": "Nghiêm khắc chấn chỉnh ngay các sai phạm nhỏ của cấp dưới hoặc bản thân, không để khuyết điểm nhỏ tích tụ thành đại họa.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：噬膚滅鼻，無咎。",
        "am_han_viet": "Lục Nhị: Phệ phu diệt tị, vô cữu.",
        "dich_nghia": "Cắn vào miếng thịt mềm ngập sâu đến tận mũi, xử phạt kẻ có tội thích đáng, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Phệ phu diệt tị, thừa cương dã.",
        "luan_giai": "Đắc trung ở nội quái, xử phạt kẻ phạm pháp một cách thuận lợi dễ dàng như cắn thịt mềm, tuy có hơi nghiêm khắc quá mức nhưng vì giữ gìn công lý nên vô cữu.",
        "loi_khuyen": "Xử lý các tình huống vi phạm một cách dứt khoát và công tâm, không nương tay với những hành vi cố tình làm trái quy định.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：噬臘肉，遇毒。小吝，無咎。",
        "am_han_viet": "Lục Tam: Phệ lạp nhục, ngộ độc. Tiểu lận, vô cữu.",
        "dich_nghia": "Cắn vào miếng thịt khô cũ kỹ bị nhiễm phải chất độc, có chút đáng tiếc xấu hổ, nhưng không mắc lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Ngộ độc, vị bất đương dã.",
        "luan_giai": "Xử lý kẻ phạm tội gian xảo ngoan cố lâu năm bị đối phương phản kháng gây khó dễ. Cần kiên quyết vượt qua trở ngại để bảo vệ lẽ phải.",
        "loi_khuyen": "Chuẩn bị tâm lý đối phó với những phản ứng tiêu cực khi giải quyết các vấn đề tồn đọng phức tạp, kiên trì giữ vững lập trường công lý.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：噬乾胏，得金矢，利艱貞，吉。",
        "am_han_viet": "Cửu Tứ: Phệ can tỉ, đắc kim thỉ, lợi gian trinh, cát.",
        "dich_nghia": "Cắn miếng thịt khô có lẫn xương cứng, tìm được mũi tên vàng quý giá, có lợi trong sự gian nan giữ lòng chính bền, tốt lành.",
        "tieu_tuong": "Tượng viết: Lợi gian trinh cát, vị quang dã.",
        "luan_giai": "Gặp phải vụ án hóc búa nan giải, nhưng nhờ có bản lĩnh cương trực sáng suốt như mũi tên vàng, dốc lòng điều tra làm sáng tỏ chân tướng, giành thắng lợi vẻ vang.",
        "loi_khuyen": "Kiên trì đối mặt với những thử thách cam go nhất trong công việc, sự liêm chính và kiên định sẽ giúp tìm ra giải pháp vàng đột phá.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：噬乾肉，得黃金，貞厲，無咎。",
        "am_han_viet": "Lục Ngũ: Phệ can nhục, đắc hoàng kim, trinh lệ, vô cữu.",
        "dich_nghia": "Cắn miếng thịt khô, tìm được vàng ròng quý báu, giữ đạo chính bền dẫu biết nguy hiểm, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Trinh lệ vô cữu, đắc đương dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, phân xử các vụ việc phức tạp bằng đức tính công minh trung hậu như vàng ròng, đem lại sự an hòa cho xã hội.",
        "loi_khuyen": "Giữ vững sự công tâm và lòng nhân ái khi giải quyết các mâu thuẫn lớn, phần thưởng quý giá nhất là niềm tin yêu của tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：何校滅耳，凶。",
        "am_han_viet": "Thượng Cửu: Hà giáo diệt nhĩ, hung.",
        "dich_nghia": "Mang gông cùm nặng nề lên cổ làm che lấp cả hai tai không nghe được lời khuyên can, hung hiểm tột cùng.",
        "tieu_tuong": "Tượng viết: Hà giáo diệt nhĩ, thông bất thính dã.",
        "luan_giai": "Tội ác tày trời tích tụ đến cùng cực, ngoan cố bịt tai không chịu nghe lời khuyên thiện lương, cuối cùng chuốc lấy hình phạt nặng nề nhất của pháp luật.",
        "loi_khuyen": "Lắng nghe lời can gián chân thành của mọi người xung quanh, tuyệt đối không bảo thủ mù quáng lún sâu vào con đường sai lầm.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "22": {
    "id": 22,
    "code": "101001",
    "name": "Sơn Hỏa Bí",
    "alias": "Sơn Hỏa Bí",
    "chinese": "賁",
    "pinyin": "Bì",
    "short_meaning": "Trang sức văn vẻ, chú trọng nét đẹp hình thức lẫn thực chất",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 7.7,
    "score": 7.7,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "賁：亨。小利有攸往。",
      "am_han_viet": "Bí: Hanh. Tiểu lợi hữu du vãng.",
      "dich_nghia": "Quẻ Bí hanh thông. Có chút lợi nhỏ cho việc tiến hành công việc.",
      "thoan_truyen": "Thoán viết: Bí hanh, nhu lai nhi văn cương cố hanh, phân cương thượng nhi văn nhu cố tiểu lợi hữu du vãng. Thiên văn dã, văn minh dĩ chỉ, nhân văn dã. Quan hồ thiên văn dĩ sát thời biến, quan hồ nhân văn dĩ hóa thành thiên hạ."
    },
    "thuan_tu": "Quẻ Bí hanh thông. Có chút lợi nhỏ cho việc tiến hành công việc.",
    "thuan_truyen": "Thoán viết: Bí hanh, nhu lai nhi văn cương cố hanh, phân cương thượng nhi văn nhu cố tiểu lợi hữu du vãng. Thiên văn dã, văn minh dĩ chỉ, nhân văn dã. Quan hồ thiên văn dĩ sát thời biến, quan hồ nhân văn dĩ hóa thành thiên hạ.",
    "dai_tuong": "Tượng viết: Sơn hạ hữu hỏa, bí, quân tử dĩ minh thứ chính, vô cảm chiết ngục. (Dưới chân núi có ngọn lửa sáng rực chiếu rọi là quẻ Bí, người quân tử noi theo đó mà làm sáng tỏ các chính sự thứ yếu, nhưng không dám dùng sự trang sức bề ngoài để định đoạt việc hình ngục).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Bí đề cao vẻ đẹp văn hóa, hình thức thẩm mỹ và văn minh nhân văn. Cần kết hợp hài hòa giữa hình thức đẹp đẽ bên ngoài và chất lượng thực chất bên trong, tránh sự màu mè sáo rỗng.",
      "su_nghiep": "Rất thuận lợi cho các ngành nghề thiết kế, quảng cáo, truyền thông thương hiệu, nghệ thuật và xuất bản. Cần chăm chút bao bì sản phẩm và hình ảnh nhận diện chuyên nghiệp.",
      "tai_chinh": "Chi tiêu cho việc xây dựng hình ảnh thương hiệu và nâng cấp cơ sở vật chất đem lại hiệu quả marketing tốt. Tuy nhiên cần kiểm soát ngân sách, tránh vung tay chi phí xa xỉ vô ích.",
      "tinh_cam": "Tình yêu lãng mạn thi vị, đôi lứa chăm chút ngoại hình và tặng nhau những món quà tinh tế. Cần bồi đắp sự gắn kết tâm hồn sâu sắc bên cạnh sức hút ngoại hình ban đầu.",
      "thoi_van": "Chú ý chăm sóc sắc đẹp, làn da và diện mạo bên ngoài. Giữ tinh thần thanh lịch tao nhã giúp thu hút nhiều mối nhân duyên tốt lành."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Bí đề cao vẻ đẹp văn hóa, hình thức thẩm mỹ và văn minh nhân văn. Cần kết hợp hài hòa giữa hình thức đẹp đẽ bên ngoài và chất lượng thực chất bên trong, tránh sự màu mè sáo rỗng.",
      "su_nghiep": "Rất thuận lợi cho các ngành nghề thiết kế, quảng cáo, truyền thông thương hiệu, nghệ thuật và xuất bản. Cần chăm chút bao bì sản phẩm và hình ảnh nhận diện chuyên nghiệp.",
      "tai_chinh": "Chi tiêu cho việc xây dựng hình ảnh thương hiệu và nâng cấp cơ sở vật chất đem lại hiệu quả marketing tốt. Tuy nhiên cần kiểm soát ngân sách, tránh vung tay chi phí xa xỉ vô ích.",
      "tinh_cam": "Tình yêu lãng mạn thi vị, đôi lứa chăm chút ngoại hình và tặng nhau những món quà tinh tế. Cần bồi đắp sự gắn kết tâm hồn sâu sắc bên cạnh sức hút ngoại hình ban đầu.",
      "thoi_van": "Chú ý chăm sóc sắc đẹp, làn da và diện mạo bên ngoài. Giữ tinh thần thanh lịch tao nhã giúp thu hút nhiều mối nhân duyên tốt lành."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：賁其趾，捨車而徒。",
        "am_han_viet": "Sơ Cửu: Bí kỳ chỉ, xả xa nhi đồ.",
        "dich_nghia": "Trang sức cho ngón chân của mình bằng sự trong sạch, thà bỏ xe sang trọng mà đi bộ trên đôi chân của mình.",
        "tieu_tuong": "Tượng viết: Xả xa nhi đồ, nghĩa phất thừa dã.",
        "luan_giai": "Hào sơ giữ phẩm giá thanh cao thà đi bộ chân đất chứ không chịu ngồi xe do người bất chính ban cho. Vẻ đẹp đạo đức trong sáng đáng quý hơn gấm lụa.",
        "loi_khuyen": "Giữ vững khí tiết thanh liêm trong sạch, không nhận những bổng lộc hay tiện nghi bất chính làm tổn hại đến phẩm giá của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：賁其須。",
        "am_han_viet": "Lục Nhị: Bí kỳ tu.",
        "dich_nghia": "Trang sức cho chòm râu ở cằm, râu phải phụ thuộc vào cằm mà cử động.",
        "tieu_tuong": "Tượng viết: Bí kỳ tu, dữ thượng hưng dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, biết tùy thuận đi theo hào Cửu Tam cương chính ở trên để cùng tỏa sáng văn vẻ, như râu nương theo cằm mà làm đẹp diện mạo.",
        "loi_khuyen": "Hợp tác và tôn vinh những người cộng sự xuất sắc, biết đặt mình vào vị trí hỗ trợ để cùng tạo nên thành công chung rạng rỡ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：賁如濡如，永貞吉。",
        "am_han_viet": "Cửu Tam: Bí như nhu như, vĩnh trinh cát.",
        "dich_nghia": "Trang sức bóng bẩy tươi thắm nhuần nhị, giữ lòng chính bền mãi mãi thì tốt lành.",
        "tieu_tuong": "Tượng viết: Vĩnh trinh chi cát, chung mạc chi lăng dã.",
        "luan_giai": "Ở đỉnh cao ánh sáng rực rỡ của quẻ Ly, văn vẻ rạng ngời được mọi người ái mộ. Nhưng phải giữ lòng kiên định đạo đức muôn đời thì mới không bị suy đồi lăng nhục.",
        "loi_khuyen": "Dù được tán dương ca ngợi về tài năng và ngoại hình, luôn giữ vững đạo đức nội tâm trong sáng để duy trì sức hút bền lâu.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：賁如皤如，白馬翰如，匪寇婚媾。",
        "am_han_viet": "Lục Tứ: Bí như phả như, bạch mã hàn như, phỉ khấu hôn cấu.",
        "dich_nghia": "Trang sức bằng sự mộc mạc trắng tinh khôi, cưỡi ngựa trắng bay vút nhanh như chim, chẳng phải giặc cướp mà là người đến cầu hôn kết duyên.",
        "tieu_tuong": "Tượng viết: Lục tứ đương vị, nghi dã. Phỉ khấu hôn cấu, chung vô vưu dã.",
        "luan_giai": "Bỏ qua những trang sức màu mè sặc sỡ bên ngoài để trở về với vẻ đẹp thanh khiết mộc mạc màu trắng, chân thành kết giao lương duyên tốt đẹp.",
        "loi_khuyen": "Trở về với sự chân thật mộc mạc trong giao tiếp, sự giản dị thanh tao sẽ tạo dựng niềm tin yêu sâu sắc và lâu bền nhất.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：賁于丘園，束帛戔戔，吝，終吉。",
        "am_han_viet": "Lục Ngũ: Bí vu khâu viên, thúc bạch tiễn tiễn, lận, chung cát.",
        "dich_nghia": "Trang sức cho nơi vườn tược gò đồi thanh nhã, lễ vật cầu hiền chỉ có bó lụa mỏng đơn sơ, tuy có chút ngượng ngùng đắn đo nhưng rốt cuộc tốt lành lớn.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Ngôi chí tôn nhu thuận đắc trung, giản dị tiết kiệm, dùng lễ vật thanh đạm chân thành cầu bậc hiền sĩ nơi ẩn dật, được người hiền tài dốc lòng phò tá.",
        "loi_khuyen": "Coi trọng tấm lòng chân thành hơn là giá trị vật chất của quà tặng, sự mộc mạc khiêm cung sẽ chiêu mộ được những bậc hiền tài đích thực.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：白賁，無咎。",
        "am_han_viet": "Thượng Cửu: Bạch bí, vô cữu.",
        "dich_nghia": "Trang sức bằng sắc trắng thuần khiết không màu mè, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bạch bí vô cữu, thượng đắc chí dã.",
        "luan_giai": "Ở đỉnh cao của nghệ thuật trang sức, đỉnh cao của cái đẹp là sự trở về với bản tính tự nhiên mộc mạc không son phấn, thuần khiết tột cùng.",
        "loi_khuyen": "Đạt tới sự giản dị tối thượng trong lối sống và suy nghĩ, vứt bỏ mọi sự giả tạo hình thức để sống trọn vẹn với con người thật của mình.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：賁其趾，捨車而徒。",
        "am_han_viet": "Sơ Cửu: Bí kỳ chỉ, xả xa nhi đồ.",
        "dich_nghia": "Trang sức cho ngón chân của mình bằng sự trong sạch, thà bỏ xe sang trọng mà đi bộ trên đôi chân của mình.",
        "tieu_tuong": "Tượng viết: Xả xa nhi đồ, nghĩa phất thừa dã.",
        "luan_giai": "Hào sơ giữ phẩm giá thanh cao thà đi bộ chân đất chứ không chịu ngồi xe do người bất chính ban cho. Vẻ đẹp đạo đức trong sáng đáng quý hơn gấm lụa.",
        "loi_khuyen": "Giữ vững khí tiết thanh liêm trong sạch, không nhận những bổng lộc hay tiện nghi bất chính làm tổn hại đến phẩm giá của bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：賁其須。",
        "am_han_viet": "Lục Nhị: Bí kỳ tu.",
        "dich_nghia": "Trang sức cho chòm râu ở cằm, râu phải phụ thuộc vào cằm mà cử động.",
        "tieu_tuong": "Tượng viết: Bí kỳ tu, dữ thượng hưng dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, biết tùy thuận đi theo hào Cửu Tam cương chính ở trên để cùng tỏa sáng văn vẻ, như râu nương theo cằm mà làm đẹp diện mạo.",
        "loi_khuyen": "Hợp tác và tôn vinh những người cộng sự xuất sắc, biết đặt mình vào vị trí hỗ trợ để cùng tạo nên thành công chung rạng rỡ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：賁如濡如，永貞吉。",
        "am_han_viet": "Cửu Tam: Bí như nhu như, vĩnh trinh cát.",
        "dich_nghia": "Trang sức bóng bẩy tươi thắm nhuần nhị, giữ lòng chính bền mãi mãi thì tốt lành.",
        "tieu_tuong": "Tượng viết: Vĩnh trinh chi cát, chung mạc chi lăng dã.",
        "luan_giai": "Ở đỉnh cao ánh sáng rực rỡ của quẻ Ly, văn vẻ rạng ngời được mọi người ái mộ. Nhưng phải giữ lòng kiên định đạo đức muôn đời thì mới không bị suy đồi lăng nhục.",
        "loi_khuyen": "Dù được tán dương ca ngợi về tài năng và ngoại hình, luôn giữ vững đạo đức nội tâm trong sáng để duy trì sức hút bền lâu.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：賁如皤如，白馬翰如，匪寇婚媾。",
        "am_han_viet": "Lục Tứ: Bí như phả như, bạch mã hàn như, phỉ khấu hôn cấu.",
        "dich_nghia": "Trang sức bằng sự mộc mạc trắng tinh khôi, cưỡi ngựa trắng bay vút nhanh như chim, chẳng phải giặc cướp mà là người đến cầu hôn kết duyên.",
        "tieu_tuong": "Tượng viết: Lục tứ đương vị, nghi dã. Phỉ khấu hôn cấu, chung vô vưu dã.",
        "luan_giai": "Bỏ qua những trang sức màu mè sặc sỡ bên ngoài để trở về với vẻ đẹp thanh khiết mộc mạc màu trắng, chân thành kết giao lương duyên tốt đẹp.",
        "loi_khuyen": "Trở về với sự chân thật mộc mạc trong giao tiếp, sự giản dị thanh tao sẽ tạo dựng niềm tin yêu sâu sắc và lâu bền nhất.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：賁于丘園，束帛戔戔，吝，終吉。",
        "am_han_viet": "Lục Ngũ: Bí vu khâu viên, thúc bạch tiễn tiễn, lận, chung cát.",
        "dich_nghia": "Trang sức cho nơi vườn tược gò đồi thanh nhã, lễ vật cầu hiền chỉ có bó lụa mỏng đơn sơ, tuy có chút ngượng ngùng đắn đo nhưng rốt cuộc tốt lành lớn.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Ngôi chí tôn nhu thuận đắc trung, giản dị tiết kiệm, dùng lễ vật thanh đạm chân thành cầu bậc hiền sĩ nơi ẩn dật, được người hiền tài dốc lòng phò tá.",
        "loi_khuyen": "Coi trọng tấm lòng chân thành hơn là giá trị vật chất của quà tặng, sự mộc mạc khiêm cung sẽ chiêu mộ được những bậc hiền tài đích thực.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：白賁，無咎。",
        "am_han_viet": "Thượng Cửu: Bạch bí, vô cữu.",
        "dich_nghia": "Trang sức bằng sắc trắng thuần khiết không màu mè, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bạch bí vô cữu, thượng đắc chí dã.",
        "luan_giai": "Ở đỉnh cao của nghệ thuật trang sức, đỉnh cao của cái đẹp là sự trở về với bản tính tự nhiên mộc mạc không son phấn, thuần khiết tột cùng.",
        "loi_khuyen": "Đạt tới sự giản dị tối thượng trong lối sống và suy nghĩ, vứt bỏ mọi sự giả tạo hình thức để sống trọn vẹn với con người thật của mình.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "23": {
    "id": 23,
    "code": "000001",
    "name": "Sơn Địa Bác",
    "alias": "Sơn Địa Bác",
    "chinese": "剝",
    "pinyin": "Bō",
    "short_meaning": "Bào mòn tiêu điều, âm thịnh dương suy, giữ gìn gốc rễ",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 2.8,
    "score": 2.8,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "剝：不利有攸往。",
      "am_han_viet": "Bác: Bất lợi hữu du vãng.",
      "dich_nghia": "Quẻ Bác không có lợi cho việc tiến hành bất cứ hành động nào.",
      "thoan_truyen": "Thoán viết: Bác, lạc dã, nhu biến cương dã. Bất lợi hữu du vãng, tiểu nhân đạo trường dã. Thuận nhi chỉ chi, quan tượng dã. Quân tử thượng tiêu tức doanh hư, thiên hành dã."
    },
    "thuan_tu": "Quẻ Bác không có lợi cho việc tiến hành bất cứ hành động nào.",
    "thuan_truyen": "Thoán viết: Bác, lạc dã, nhu biến cương dã. Bất lợi hữu du vãng, tiểu nhân đạo trường dã. Thuận nhi chỉ chi, quan tượng dã. Quân tử thượng tiêu tức doanh hư, thiên hành dã.",
    "dai_tuong": "Tượng viết: Sơn phụ vu địa, bác, thượng dĩ hậu hạ an trạch. (Núi sạt lở tựa vào mặt đất là quẻ Bác, người trên noi theo đó mà hậu đãi nuôi dưỡng người dưới để làm yên ổn nhà cửa quốc gia).",
    "ung_dung": {
      "tong_quat": "Thời kỳ khí âm trỗi dậy mạnh mẽ bào mòn khí dương từ dưới lên, chỉ còn một hào dương duy nhất trên đỉnh núi chênh vênh. Tuyệt đối không manh động tiến bước; cần thu mình phòng thủ bảo toàn gốc rễ.",
      "su_nghiep": "Doanh nghiệp đối mặt với làn sóng sa thải, cắt giảm quy mô hoặc khủng hoảng cơ cấu nghiêm trọng. Cần hậu đãi nhân viên cốt cán và giữ gìn các giá trị cốt lõi vượt qua bão giông.",
      "tai_chinh": "Tài sản bị hao hụt sụt giảm nghiêm trọng, rủi ro sụp đổ thị trường. Tránh xa mọi hoạt động đầu tư rủi ro; ưu tiên thanh khoản và bảo toàn số vốn còn lại.",
      "tinh_cam": "Mối quan hệ bị xói mòn lòng tin do những rạn nứt âm thầm từ trước. Cần bình tĩnh kiên nhẫn bồi đắp lại tình cảm từ gốc rễ, không nên đổ lỗi chì chiết lẫn nhau.",
      "thoi_van": "Sức khỏe suy kiệt, thể lực hao mòn sụt giảm. Cần bồi dưỡng tạng phủ bằng chế độ dinh dưỡng bồi bổ, tĩnh dưỡng tinh thần và tránh lao lực quá độ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ khí âm trỗi dậy mạnh mẽ bào mòn khí dương từ dưới lên, chỉ còn một hào dương duy nhất trên đỉnh núi chênh vênh. Tuyệt đối không manh động tiến bước; cần thu mình phòng thủ bảo toàn gốc rễ.",
      "su_nghiep": "Doanh nghiệp đối mặt với làn sóng sa thải, cắt giảm quy mô hoặc khủng hoảng cơ cấu nghiêm trọng. Cần hậu đãi nhân viên cốt cán và giữ gìn các giá trị cốt lõi vượt qua bão giông.",
      "tai_chinh": "Tài sản bị hao hụt sụt giảm nghiêm trọng, rủi ro sụp đổ thị trường. Tránh xa mọi hoạt động đầu tư rủi ro; ưu tiên thanh khoản và bảo toàn số vốn còn lại.",
      "tinh_cam": "Mối quan hệ bị xói mòn lòng tin do những rạn nứt âm thầm từ trước. Cần bình tĩnh kiên nhẫn bồi đắp lại tình cảm từ gốc rễ, không nên đổ lỗi chì chiết lẫn nhau.",
      "thoi_van": "Sức khỏe suy kiệt, thể lực hao mòn sụt giảm. Cần bồi dưỡng tạng phủ bằng chế độ dinh dưỡng bồi bổ, tĩnh dưỡng tinh thần và tránh lao lực quá độ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：剝床以足，蔑貞凶。",
        "am_han_viet": "Sơ Lục: Bác sàng dĩ túc, miệt trinh hung.",
        "dich_nghia": "Bào mòn làm gãy chân giường nằm, hủy hoại đạo chính bền tất gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ túc, dĩ diệt hạ dã.",
        "luan_giai": "Khí âm tiểu nhân bắt đầu xâm lấn từ chân giường bên dưới, ngấm ngầm phá hoại nền tảng. Nếu không cảnh giác ngăn chặn kịp thời sẽ dẫn đến sụp đổ.",
        "loi_khuyen": "Cảnh giác cao độ trước những dấu hiệu xói mòn kỷ luật và suy thoái đạo đức từ cấp cơ sở, kịp thời chấn chỉnh ngay.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：剝床以辨，蔑貞凶。",
        "am_han_viet": "Lục Nhị: Bác sàng dĩ biện, miệt trinh hung.",
        "dich_nghia": "Bào mòn lên đến thành giát giường nằm, hủy hoại đạo chính bền tất gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ biện, vị hữu dữ dã.",
        "luan_giai": "Sự phá hoại đã lan dần lên phần thân giường, tình thế nguy cấp ngày càng cận kề người nằm mà không có ai tương trợ, hung hiểm khôn cùng.",
        "loi_khuyen": "Nhận thức rõ mức độ nghiêm trọng của cuộc khủng hoảng đang lan rộng, không chủ quan lơ là mà phải tìm phương án ứng phó khẩn cấp.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：剝之，無咎。",
        "am_han_viet": "Lục Tam: Bác chi, vô cữu.",
        "dich_nghia": "Ở giữa đám âm nhu bào mòn mà biết tách mình ra hướng về hào dương chính trực ở trên, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bác chi vô cữu, thất thượng hạ dã.",
        "luan_giai": "Tuy ở trong hoàn cảnh tiêu cực nhưng giữ trọn tấm lòng hướng thiện, không hùa theo bè lũ tiểu nhân làm điều xằng bậy, giữ mình trong sạch.",
        "loi_khuyen": "Dũng cảm tách mình khỏi đám đông tiêu cực bè phái, giữ vững lương tâm và phẩm hạnh hướng về lẽ phải công lý.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：剝床以膚，凶。",
        "am_han_viet": "Lục Tứ: Bác sàng dĩ phu, hung.",
        "dich_nghia": "Bào mòn sụp đổ giường nằm phạm đến da thịt thân thể người nằm, đại hung hiểm cận kề.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ phu, thiết cận tai dã.",
        "luan_giai": "Sự xâm hại đã chạm trực tiếp đến tính mạng thân thể, tai họa ập đến trước mắt không còn đường lùi, tình thế vô cùng bi thảm.",
        "loi_khuyen": "Nhanh chóng rời khỏi vùng nguy hiểm ngay lập tức, chấp nhận từ bỏ tài sản để bảo toàn tính mạng và sự an toàn của bản thân.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貫魚，以宮人寵，無不利。",
        "am_han_viet": "Lục Ngũ: Quán ngư, dĩ cung nhân sủng, vô bất lợi.",
        "dich_nghia": "Xâu chuỗi cá lại thành đàn dẫn đầu các cung nhân quy phục chịu sự sủng ái của quân vương, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Dĩ cung nhân sủng, chung vô vưu dã.",
        "luan_giai": "Lãnh đạo các hào âm nhu biết phục tùng hào Thượng Cửu dương cương tài đức, biến sự đối đầu thành quy phục hòa thuận, hóa giải được đại họa tiêu điều.",
        "loi_khuyen": "Dẫn dắt tập thể quy phục và lắng nghe sự chỉ đạo của người lãnh đạo tài đức cao nhất, lấy sự phục tùng trật tự làm kế an toàn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：碩果不食，君子得輿，小人剝廬。",
        "am_han_viet": "Thượng Cửu: Thạc quả bất thực, quân tử đắc dư, tiểu nhân bác lư.",
        "dich_nghia": "Quả lớn còn sót lại trên cành cây chưa bị rụng hái, người quân tử được nhân dân chở che nâng đỡ như xe lớn, kẻ tiểu nhân tự phá sập túp lều của chính mình.",
        "tieu_tuong": "Tượng viết: Quân tử đắc dư, dân sở tái dã. Tiểu nhân bác lư, chung bất khả dụng dã.",
        "luan_giai": "Hào dương duy nhất còn sót lại đại diện cho hạt mầm của sự tái sinh. Người quân tử giữ trọn đạo nghĩa được lòng dân ủng hộ sẽ phục hưng cơ đồ, kẻ phá hoại tự diệt vong.",
        "loi_khuyen": "Bảo vệ hạt giống niềm tin và giá trị cốt lõi đến cùng, mùa đông sắp tàn nhường chỗ cho mùa xuân phục hưng đâm chồi nảy lộc.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：剝床以足，蔑貞凶。",
        "am_han_viet": "Sơ Lục: Bác sàng dĩ túc, miệt trinh hung.",
        "dich_nghia": "Bào mòn làm gãy chân giường nằm, hủy hoại đạo chính bền tất gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ túc, dĩ diệt hạ dã.",
        "luan_giai": "Khí âm tiểu nhân bắt đầu xâm lấn từ chân giường bên dưới, ngấm ngầm phá hoại nền tảng. Nếu không cảnh giác ngăn chặn kịp thời sẽ dẫn đến sụp đổ.",
        "loi_khuyen": "Cảnh giác cao độ trước những dấu hiệu xói mòn kỷ luật và suy thoái đạo đức từ cấp cơ sở, kịp thời chấn chỉnh ngay.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：剝床以辨，蔑貞凶。",
        "am_han_viet": "Lục Nhị: Bác sàng dĩ biện, miệt trinh hung.",
        "dich_nghia": "Bào mòn lên đến thành giát giường nằm, hủy hoại đạo chính bền tất gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ biện, vị hữu dữ dã.",
        "luan_giai": "Sự phá hoại đã lan dần lên phần thân giường, tình thế nguy cấp ngày càng cận kề người nằm mà không có ai tương trợ, hung hiểm khôn cùng.",
        "loi_khuyen": "Nhận thức rõ mức độ nghiêm trọng của cuộc khủng hoảng đang lan rộng, không chủ quan lơ là mà phải tìm phương án ứng phó khẩn cấp.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：剝之，無咎。",
        "am_han_viet": "Lục Tam: Bác chi, vô cữu.",
        "dich_nghia": "Ở giữa đám âm nhu bào mòn mà biết tách mình ra hướng về hào dương chính trực ở trên, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bác chi vô cữu, thất thượng hạ dã.",
        "luan_giai": "Tuy ở trong hoàn cảnh tiêu cực nhưng giữ trọn tấm lòng hướng thiện, không hùa theo bè lũ tiểu nhân làm điều xằng bậy, giữ mình trong sạch.",
        "loi_khuyen": "Dũng cảm tách mình khỏi đám đông tiêu cực bè phái, giữ vững lương tâm và phẩm hạnh hướng về lẽ phải công lý.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：剝床以膚，凶。",
        "am_han_viet": "Lục Tứ: Bác sàng dĩ phu, hung.",
        "dich_nghia": "Bào mòn sụp đổ giường nằm phạm đến da thịt thân thể người nằm, đại hung hiểm cận kề.",
        "tieu_tuong": "Tượng viết: Bác sàng dĩ phu, thiết cận tai dã.",
        "luan_giai": "Sự xâm hại đã chạm trực tiếp đến tính mạng thân thể, tai họa ập đến trước mắt không còn đường lùi, tình thế vô cùng bi thảm.",
        "loi_khuyen": "Nhanh chóng rời khỏi vùng nguy hiểm ngay lập tức, chấp nhận từ bỏ tài sản để bảo toàn tính mạng và sự an toàn của bản thân.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貫魚，以宮人寵，無不利。",
        "am_han_viet": "Lục Ngũ: Quán ngư, dĩ cung nhân sủng, vô bất lợi.",
        "dich_nghia": "Xâu chuỗi cá lại thành đàn dẫn đầu các cung nhân quy phục chịu sự sủng ái của quân vương, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Dĩ cung nhân sủng, chung vô vưu dã.",
        "luan_giai": "Lãnh đạo các hào âm nhu biết phục tùng hào Thượng Cửu dương cương tài đức, biến sự đối đầu thành quy phục hòa thuận, hóa giải được đại họa tiêu điều.",
        "loi_khuyen": "Dẫn dắt tập thể quy phục và lắng nghe sự chỉ đạo của người lãnh đạo tài đức cao nhất, lấy sự phục tùng trật tự làm kế an toàn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：碩果不食，君子得輿，小人剝廬。",
        "am_han_viet": "Thượng Cửu: Thạc quả bất thực, quân tử đắc dư, tiểu nhân bác lư.",
        "dich_nghia": "Quả lớn còn sót lại trên cành cây chưa bị rụng hái, người quân tử được nhân dân chở che nâng đỡ như xe lớn, kẻ tiểu nhân tự phá sập túp lều của chính mình.",
        "tieu_tuong": "Tượng viết: Quân tử đắc dư, dân sở tái dã. Tiểu nhân bác lư, chung bất khả dụng dã.",
        "luan_giai": "Hào dương duy nhất còn sót lại đại diện cho hạt mầm của sự tái sinh. Người quân tử giữ trọn đạo nghĩa được lòng dân ủng hộ sẽ phục hưng cơ đồ, kẻ phá hoại tự diệt vong.",
        "loi_khuyen": "Bảo vệ hạt giống niềm tin và giá trị cốt lõi đến cùng, mùa đông sắp tàn nhường chỗ cho mùa xuân phục hưng đâm chồi nảy lộc.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "24": {
    "id": 24,
    "code": "100000",
    "name": "Địa Lôi Phục",
    "alias": "Địa Lôi Phục",
    "chinese": "復",
    "pinyin": "Fù",
    "short_meaning": "Trở lại phục hưng, mầm sống bừng dậy sau mùa đông dài",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 9.0,
    "score": 9.0,
    "cat_hung": "Đại Cát",
    "thoan_tu": {
      "han": "復：亨。出入無疾，朋來無咎。反復其道，七日來復，利有攸往。",
      "am_han_viet": "Phục: Hanh. Xuất nhập vô tật, bằng lai vô cữu. Phản phục kỳ đạo, thất nhật lai phục, lợi hữu du vãng.",
      "dich_nghia": "Quẻ Phục hanh thông. Ra vào không gặp bệnh tật tai ương, bạn bè cùng đến giúp sức không có lỗi. Vận hành theo đúng chu kỳ đạo trời đất, bảy ngày quay trở lại phục sinh, có lợi cho việc tiến hành công việc.",
      "thoan_truyen": "Thoán viết: Phục hanh, cương phản, động nhi dĩ thuận hành, thị dĩ xuất nhập vô tật bằng lai vô cữu. Phản phục kỳ đạo thất nhật lai phục, thiên hành dã. Lợi hữu du vãng, cương trường dã. Phục kỳ kiến thiên địa chi tâm hồ."
    },
    "thuan_tu": "Quẻ Phục hanh thông. Ra vào không gặp bệnh tật tai ương, bạn bè cùng đến giúp sức không có lỗi. Vận hành theo đúng chu kỳ đạo trời đất, bảy ngày quay trở lại phục sinh, có lợi cho việc tiến hành công việc.",
    "thuan_truyen": "Thoán viết: Phục hanh, cương phản, động nhi dĩ thuận hành, thị dĩ xuất nhập vô tật bằng lai vô cữu. Phản phục kỳ đạo thất nhật lai phục, thiên hành dã. Lợi hữu du vãng, cương trường dã. Phục kỳ kiến thiên địa chi tâm hồ.",
    "dai_tuong": "Tượng viết: Lôi tại địa trung, phục, tiên vương dĩ chí nhật bế quan, thương lữ bất hành, hậu bất tỉnh phương. (Sấm chấn động trong lòng đất là quẻ Phục, các bậc tiên vương noi theo đó mà vào ngày Đông chí đóng chặt cửa ải, lái buôn không đi lại, vua chúa không đi tuần phương xa để dưỡng khí mầm sống).",
    "ung_dung": {
      "tong_quat": "Thời kỳ phục hưng bắt đầu, một hào dương sinh ra ở dưới đáy lòng đất sau tiết Đông chí, mầm sống hồi sinh mạnh mẽ sau chu kỳ băng giá tiêu điều. Cần dưỡng sức bồi đắp nâng niu mầm non mới nhú.",
      "su_nghiep": "Dấu hiệu phục hồi kinh doanh xuất hiện rõ nét sau thời gian dài trì trệ. Các dự án mới bắt đầu khởi động, nên triển khai từng bước thận trọng để mầm mống phát triển tự nhiên.",
      "tai_chinh": "Dòng tiền bắt đầu quay trở lại tài khoản, các khoản đầu tư có tín hiệu sinh lời trở lại. Nên tái đầu tư có chọn lọc vào các lĩnh vực cốt lõi có tiềm năng tăng trưởng cao.",
      "tinh_cam": "Gương vỡ lại lành, người yêu cũ hoặc vợ chồng hàn gắn lại tình cảm sau thời gian xa cách hiểu lầm. Sự tha thứ và làm mới lại tình yêu đem lại niềm vui ngập tràn.",
      "thoi_van": "Sức khỏe hồi phục rõ rệt sau trận ốm nặng, sinh lực hồi sinh. Cần giữ ấm cơ thể, ăn uống tẩm bổ nhẹ nhàng để phục hồi công năng các tạng phủ."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ phục hưng bắt đầu, một hào dương sinh ra ở dưới đáy lòng đất sau tiết Đông chí, mầm sống hồi sinh mạnh mẽ sau chu kỳ băng giá tiêu điều. Cần dưỡng sức bồi đắp nâng niu mầm non mới nhú.",
      "su_nghiep": "Dấu hiệu phục hồi kinh doanh xuất hiện rõ nét sau thời gian dài trì trệ. Các dự án mới bắt đầu khởi động, nên triển khai từng bước thận trọng để mầm mống phát triển tự nhiên.",
      "tai_chinh": "Dòng tiền bắt đầu quay trở lại tài khoản, các khoản đầu tư có tín hiệu sinh lời trở lại. Nên tái đầu tư có chọn lọc vào các lĩnh vực cốt lõi có tiềm năng tăng trưởng cao.",
      "tinh_cam": "Gương vỡ lại lành, người yêu cũ hoặc vợ chồng hàn gắn lại tình cảm sau thời gian xa cách hiểu lầm. Sự tha thứ và làm mới lại tình yêu đem lại niềm vui ngập tràn.",
      "thoi_van": "Sức khỏe hồi phục rõ rệt sau trận ốm nặng, sinh lực hồi sinh. Cần giữ ấm cơ thể, ăn uống tẩm bổ nhẹ nhàng để phục hồi công năng các tạng phủ."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：不遠復，無祇悔，元吉。",
        "am_han_viet": "Sơ Cửu: Bất viễn phục, vô chỉ hối, nguyên cát.",
        "dich_nghia": "Đi chưa xa đã biết quay trở lại con đường chính đạo, không đến nỗi phải ăn năn hối hận lớn, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Bất viễn chi phục, dĩ tu thân dã.",
        "luan_giai": "Hào dương phục sinh đầu tiên, người có trí tuệ vừa thấy manh nha sai lệch đã lập tức sửa mình quay về với lẽ phải chân chính, công đức viên mãn.",
        "loi_khuyen": "Kịp thời nhận ra sai lầm để sửa chữa ngay lập tức, quay về với chuẩn mực đạo đức ban đầu để đón nhận phúc báo tốt lành.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：休復，吉。",
        "am_han_viet": "Lục Nhị: Hưu phục, cát.",
        "dich_nghia": "Sự quay trở lại phục hưng tốt đẹp êm ái, tốt lành.",
        "tieu_tuong": "Tượng viết: Hưu phục chi cát, dĩ hạ nhân dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, gần gũi và vui vẻ hạ mình đi theo hào Sơ Cửu chí thiện chí nhân, cùng nhau phục hồi chính đạo trong sự an lành.",
        "loi_khuyen": "Noi gương và đồng hành cùng những người có phẩm đức tốt, sự khiêm nhường học hỏi điều thiện sẽ mang lại may mắn và bình an.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：頻復，厲無咎。",
        "am_han_viet": "Lục Tam: Tần phục, lệ vô cữu.",
        "dich_nghia": "Nhiều lần sai lầm rồi lại nhiều lần quay trở lại sửa chữa, dẫu nguy hiểm nhưng rốt cuộc không có lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Tần phục chi lệ, nghĩa vô cữu dã.",
        "luan_giai": "Ý chí chưa vững vàng nên hay ngã lòng mắc lỗi, nhưng điểm đáng quý là mỗi khi vấp ngã đều biết hối hận quay đầu làm lại, không buông xuôi bỏ cuộc.",
        "loi_khuyen": "Kiên trì rèn luyện ý chí, dù có vấp ngã nhiều lần cũng không nản lòng, quyết tâm đứng dậy sửa mình thì sẽ vượt qua thử thách.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：中行獨復。",
        "am_han_viet": "Lục Tứ: Trung hành độc phục.",
        "dich_nghia": "Đi giữa đám đông bè bạn nhưng một mình dũng cảm quay trở lại con đường chính đạo.",
        "tieu_tuong": "Tượng viết: Trung hành độc phục, dĩ tòng đạo dã.",
        "luan_giai": "Ở giữa các hào âm nhu nhưng có lòng hướng về hào Sơ Cửu minh triết ở dưới. Dũng cảm tách khỏi thói hư tật xấu của đám đông để đi theo lý tưởng cao đẹp.",
        "loi_khuyen": "Giữ vững chính kiến độc lập của bản thân, không a dua theo thói quen xấu của đám đông, dũng cảm chọn con đường chính đạo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：敦復，無悔。",
        "am_han_viet": "Lục Ngũ: Đôn phục, vô hối.",
        "dich_nghia": "Lấy tấm lòng đôn hậu chân thật sâu sắc mà quay trở về với đạo lý, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Đôn phục vô hối, trung dĩ tự khảo dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, tự giác kiểm điểm soi xét lại tâm tính bản thân một cách đôn hậu thành thật, phục hồi nhân cách hoàn hảo vẻ vang.",
        "loi_khuyen": "Thực lòng ăn năn sửa chữa khuyết điểm với thái độ chân thành nhất, sự tự giác hoàn thiện bản thân sẽ đem lại thanh thản và tôn kính.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：迷復，凶，有災眚。用行師，終有大敗，以其國君，凶。至于十年不克征。",
        "am_han_viet": "Thượng Lục: Mê phục, hung, hữu tai sảnh. Dụng hành sư, chung hữu đại bại, dĩ kỳ quốc quân, hung. Chí vu thập niên bất khắc chinh.",
        "dich_nghia": "Mê muội lạc lối không biết quay đầu trở lại, hung hiểm, gặp tai ương họa hại từ bên ngoài lẫn bên trong. Nếu đem quân xuất chinh ắt chuốc lấy đại bại, làm lụy đến quốc quân bị hung, suốt mười năm không gượng dậy nổi.",
        "tieu_tuong": "Tượng viết: Mê phục chi hung, phản quân đạo dã.",
        "luan_giai": "Ở tột cùng u mê ngoan cố, không chịu nghe lời khuyên răn thức tỉnh, cố chấp đâm đầu vào chỗ chết, chuốc lấy thảm họa hủy diệt kéo dài muôn đời.",
        "loi_khuyen": "Tuyệt đối không cố chấp lún sâu vào sai lầm khi đã được cảnh báo, phải lập tức dừng ngay các hành động phiêu lưu mạo hiểm để tránh đại họa.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：不遠復，無祇悔，元吉。",
        "am_han_viet": "Sơ Cửu: Bất viễn phục, vô chỉ hối, nguyên cát.",
        "dich_nghia": "Đi chưa xa đã biết quay trở lại con đường chính đạo, không đến nỗi phải ăn năn hối hận lớn, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Bất viễn chi phục, dĩ tu thân dã.",
        "luan_giai": "Hào dương phục sinh đầu tiên, người có trí tuệ vừa thấy manh nha sai lệch đã lập tức sửa mình quay về với lẽ phải chân chính, công đức viên mãn.",
        "loi_khuyen": "Kịp thời nhận ra sai lầm để sửa chữa ngay lập tức, quay về với chuẩn mực đạo đức ban đầu để đón nhận phúc báo tốt lành.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：休復，吉。",
        "am_han_viet": "Lục Nhị: Hưu phục, cát.",
        "dich_nghia": "Sự quay trở lại phục hưng tốt đẹp êm ái, tốt lành.",
        "tieu_tuong": "Tượng viết: Hưu phục chi cát, dĩ hạ nhân dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, gần gũi và vui vẻ hạ mình đi theo hào Sơ Cửu chí thiện chí nhân, cùng nhau phục hồi chính đạo trong sự an lành.",
        "loi_khuyen": "Noi gương và đồng hành cùng những người có phẩm đức tốt, sự khiêm nhường học hỏi điều thiện sẽ mang lại may mắn và bình an.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：頻復，厲無咎。",
        "am_han_viet": "Lục Tam: Tần phục, lệ vô cữu.",
        "dich_nghia": "Nhiều lần sai lầm rồi lại nhiều lần quay trở lại sửa chữa, dẫu nguy hiểm nhưng rốt cuộc không có lỗi lầm lớn.",
        "tieu_tuong": "Tượng viết: Tần phục chi lệ, nghĩa vô cữu dã.",
        "luan_giai": "Ý chí chưa vững vàng nên hay ngã lòng mắc lỗi, nhưng điểm đáng quý là mỗi khi vấp ngã đều biết hối hận quay đầu làm lại, không buông xuôi bỏ cuộc.",
        "loi_khuyen": "Kiên trì rèn luyện ý chí, dù có vấp ngã nhiều lần cũng không nản lòng, quyết tâm đứng dậy sửa mình thì sẽ vượt qua thử thách.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：中行獨復。",
        "am_han_viet": "Lục Tứ: Trung hành độc phục.",
        "dich_nghia": "Đi giữa đám đông bè bạn nhưng một mình dũng cảm quay trở lại con đường chính đạo.",
        "tieu_tuong": "Tượng viết: Trung hành độc phục, dĩ tòng đạo dã.",
        "luan_giai": "Ở giữa các hào âm nhu nhưng có lòng hướng về hào Sơ Cửu minh triết ở dưới. Dũng cảm tách khỏi thói hư tật xấu của đám đông để đi theo lý tưởng cao đẹp.",
        "loi_khuyen": "Giữ vững chính kiến độc lập của bản thân, không a dua theo thói quen xấu của đám đông, dũng cảm chọn con đường chính đạo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：敦復，無悔。",
        "am_han_viet": "Lục Ngũ: Đôn phục, vô hối.",
        "dich_nghia": "Lấy tấm lòng đôn hậu chân thật sâu sắc mà quay trở về với đạo lý, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Đôn phục vô hối, trung dĩ tự khảo dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, tự giác kiểm điểm soi xét lại tâm tính bản thân một cách đôn hậu thành thật, phục hồi nhân cách hoàn hảo vẻ vang.",
        "loi_khuyen": "Thực lòng ăn năn sửa chữa khuyết điểm với thái độ chân thành nhất, sự tự giác hoàn thiện bản thân sẽ đem lại thanh thản và tôn kính.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：迷復，凶，有災眚。用行師，終有大敗，以其國君，凶。至于十年不克征。",
        "am_han_viet": "Thượng Lục: Mê phục, hung, hữu tai sảnh. Dụng hành sư, chung hữu đại bại, dĩ kỳ quốc quân, hung. Chí vu thập niên bất khắc chinh.",
        "dich_nghia": "Mê muội lạc lối không biết quay đầu trở lại, hung hiểm, gặp tai ương họa hại từ bên ngoài lẫn bên trong. Nếu đem quân xuất chinh ắt chuốc lấy đại bại, làm lụy đến quốc quân bị hung, suốt mười năm không gượng dậy nổi.",
        "tieu_tuong": "Tượng viết: Mê phục chi hung, phản quân đạo dã.",
        "luan_giai": "Ở tột cùng u mê ngoan cố, không chịu nghe lời khuyên răn thức tỉnh, cố chấp đâm đầu vào chỗ chết, chuốc lấy thảm họa hủy diệt kéo dài muôn đời.",
        "loi_khuyen": "Tuyệt đối không cố chấp lún sâu vào sai lầm khi đã được cảnh báo, phải lập tức dừng ngay các hành động phiêu lưu mạo hiểm để tránh đại họa.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "25": {
    "id": 25,
    "code": "100111",
    "name": "Thiên Lôi Vô Vọng",
    "alias": "Thiên Lôi Vô Vọng",
    "chinese": "無妄",
    "pinyin": "Wú wàng",
    "short_meaning": "Chân thật ngay thẳng, không càn bậy, thuận theo tự nhiên",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.3,
    "score": 8.3,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "無妄：元亨，利貞。其匪正有眚，不利有攸往。",
      "am_han_viet": "Vô Vọng: Nguyên hanh, lợi trinh. Kỳ phỉ chính hữu sảnh, bất lợi hữu du vãng.",
      "dich_nghia": "Quẻ Vô Vọng khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực. Nếu hành vi không chính đính ắt mắc tai họa, không có lợi cho việc tiến hành công việc.",
      "thoan_truyen": "Thoán viết: Vô vọng, cương tự ngoại lai nhi vi chủ vu nội, động nhi kiện, cương trung nhi ứng, đại hanh dĩ chính, thiên chi mệnh dã. Kỳ phỉ chính hữu sảnh bất lợi hữu du vãng, vô vọng chi vãng hà chi hĩ, thiên mệnh bất hựu hành hĩ tai."
    },
    "thuan_tu": "Quẻ Vô Vọng khởi đầu hanh thông lớn lao, có lợi cho sự bền vững chính trực. Nếu hành vi không chính đính ắt mắc tai họa, không có lợi cho việc tiến hành công việc.",
    "thuan_truyen": "Thoán viết: Vô vọng, cương tự ngoại lai nhi vi chủ vu nội, động nhi kiện, cương trung nhi ứng, đại hanh dĩ chính, thiên chi mệnh dã. Kỳ phỉ chính hữu sảnh bất lợi hữu du vãng, vô vọng chi vãng hà chi hĩ, thiên mệnh bất hựu hành hĩ tai.",
    "dai_tuong": "Tượng viết: Thiên hạ lôi hành, vật dữ vô vọng, tiên vương dĩ mậu đối thời dục vạn vật. (Dưới trời sấm chuyển động làm muôn vật sinh sôi tự nhiên không càn bậy là quẻ Vô Vọng, các bậc tiên vương noi theo đó mà thuận theo mùa thời tiết mà nuôi dưỡng muôn loài).",
    "ung_dung": {
      "tong_quat": "Thời vận đòi hỏi sự chân thật, minh bạch tuyệt đối, thuận theo quy luật tự nhiên, không toan tính mưu mô xảo quyệt. Sống và làm việc ngay thẳng thì phúc lộc tự nhiên tìm đến.",
      "su_nghiep": "Cần tập trung vào giá trị thực chất của sản phẩm và dịch vụ, minh bạch hóa các điều khoản thương mại. Tránh các chiêu trò tiếp thị thổi phồng quá sự thật.",
      "tai_chinh": "Nguồn thu nhập chính đáng từ sức lao động chân chính rất bền vững. Tuyệt đối không tham gia các hoạt động đầu cơ cờ bạc, lừa đảo tài chính hoặc buôn lậu.",
      "tinh_cam": "Tình yêu chân thành mộc mạc không vụ lợi, đối xử với nhau bằng tấm lòng son sắt thật thà. Tránh những lời hứa hẹn suông làm tổn thương niềm tin đôi bên.",
      "thoi_van": "Tâm hồn trong sáng thanh thản không lo nghĩ toan tính, giúp tinh thần luôn sảng khoái an nhiên. Tránh xa những chốn thị phi tranh đoạt để bảo dưỡng chính khí."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận đòi hỏi sự chân thật, minh bạch tuyệt đối, thuận theo quy luật tự nhiên, không toan tính mưu mô xảo quyệt. Sống và làm việc ngay thẳng thì phúc lộc tự nhiên tìm đến.",
      "su_nghiep": "Cần tập trung vào giá trị thực chất của sản phẩm và dịch vụ, minh bạch hóa các điều khoản thương mại. Tránh các chiêu trò tiếp thị thổi phồng quá sự thật.",
      "tai_chinh": "Nguồn thu nhập chính đáng từ sức lao động chân chính rất bền vững. Tuyệt đối không tham gia các hoạt động đầu cơ cờ bạc, lừa đảo tài chính hoặc buôn lậu.",
      "tinh_cam": "Tình yêu chân thành mộc mạc không vụ lợi, đối xử với nhau bằng tấm lòng son sắt thật thà. Tránh những lời hứa hẹn suông làm tổn thương niềm tin đôi bên.",
      "thoi_van": "Tâm hồn trong sáng thanh thản không lo nghĩ toan tính, giúp tinh thần luôn sảng khoái an nhiên. Tránh xa những chốn thị phi tranh đoạt để bảo dưỡng chính khí."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：無妄，往吉。",
        "am_han_viet": "Sơ Cửu: Vô vọng, vãng cát.",
        "dich_nghia": "Giữ lòng chân thật không càn bậy, tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Vô vọng chi vãng, đắc chí dã.",
        "luan_giai": "Hào sơ dương cương ở đầu quẻ, bản tính thuần chân vô tà, xuất phát từ động cơ trong sáng thiện lương mà hành động ắt được toại nguyện ý chí.",
        "loi_khuyen": "Hành động xuất phát từ tâm địa trong sáng và thiện lương, tự tin tiến bước triển khai các kế hoạch đã ấp ủ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：不耕獲，不葘畬，則利有攸往。",
        "am_han_viet": "Lục Nhị: Bất canh hoạch, bất tri dư, tắc lợi hữu du vãng.",
        "dich_nghia": "Không cày bừa mà chỉ mong gặt lúa, không khai phá đất hoang mà đòi mùa màng bội thu, phải biết thuận theo tự nhiên làm việc chăm chỉ không tính toán vụ lợi trước mắt thì mới có lợi khi tiến bước.",
        "tieu_tuong": "Tượng viết: Bất canh hoạch, vị phú dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, làm việc hết lòng tận tụy vì nghĩa vụ chứ không toan tính so đo lợi ích cá nhân trước mắt, phúc báo tự nhiên sẽ đến trọn vẹn.",
        "loi_khuyen": "Tập trung làm thật tốt công việc chuyên môn của mình với tinh thần cống hiến, không nên quá sốt ruột đòi hỏi thành quả tức thì.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：無妄之災，或繫之牛，行人之得，邑人之災。",
        "am_han_viet": "Lục Tam: Vô vọng chi tai, hoặc hệ chi ngưu, hành nhân chi đắc, ấp nhân chi tai.",
        "dich_nghia": "Tai họa bất ngờ từ trên trời rơi xuống chẳng do lỗi lầm của mình, như người buộc con bò ở đầu làng, người đi đường dắt trộm mất, người trong làng phải chịu vạ lây bồi thường.",
        "tieu_tuong": "Tượng viết: Hành nhân đắc ngưu, ấp nhân tai dã.",
        "luan_giai": "Gặp phải tai bay vạ gió bất ngờ ngoài ý muốn do sự gian xảo của kẻ khác gây ra. Cần giữ bình tĩnh, chấp nhận thiệt hại như một bài học rèn luyện tâm tính.",
        "loi_khuyen": "Bình thản đón nhận những rủi ro bất ngờ ngoài tầm kiểm soát, không oán trời trách người, cẩn trọng bảo vệ tài sản chu đáo hơn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：可貞，無咎。",
        "am_han_viet": "Cửu Tứ: Khả trinh, vô cữu.",
        "dich_nghia": "Có thể giữ vững đạo chính bền, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Khả trinh vô cữu, cố hữu chi dã.",
        "luan_giai": "Hào dương cương ở ngoại quái gần gũi minh quân, kiên định giữ vững bản chất chân thật thiện lương, không bị thói đời hư danh làm hoen ố tâm hồn.",
        "loi_khuyen": "Kiên định giữ vững các nguyên tắc đạo đức và tính liêm chính trong công việc, sự kiên định sẽ bảo vệ bạn an toàn trước mọi sóng gió.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：無妄之疾，勿藥有喜。",
        "am_han_viet": "Cửu Ngũ: Vô vọng chi tật, vật dược hữu hỷ.",
        "dich_nghia": "Mắc phải căn bệnh bất ngờ ngoài ý muốn nhưng không phải do lỗi lầm hư hại thân thể, chớ nên dùng thuốc bừa bãi ắt sẽ tự khỏi và có niềm vui mừng.",
        "tieu_tuong": "Tượng viết: Vô vọng chi dược, bất khả thí dã.",
        "luan_giai": "Ngôi chí tôn trung chính, gặp chút trục trặc bất ngờ hoặc hiểu lầm nhỏ, bản chất vốn trong sạch khỏe mạnh nên cứ để tự nhiên giải tỏa, can thiệp bừa bãi chỉ làm rối thêm.",
        "loi_khuyen": "Đối với những hiểu lầm hoặc trục trặc nhỏ tự nhiên phát sinh, hãy để thời gian chứng minh sự trong sạch, không nên hấp tấp giải thích vụng về.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：無妄，窮之災也。",
        "am_han_viet": "Thượng Cửu: Vô vọng, hành hữu sảnh, vô du lợi.",
        "dich_nghia": "Thời Vô Vọng đã đến cùng cực, nếu cứ cố chấp hành động mù quáng ắt gặp tai họa, chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Vô vọng chi hành, cùng chi tai dã.",
        "luan_giai": "Ở vị trí chót cùng của quẻ, thời thế đã đổi thay, nếu vẫn cứ khư khư cố chấp hành động thiếu thực tế thì dù có lòng tốt cũng biến thành tai họa.",
        "loi_khuyen": "Biết dừng lại đúng lúc khi hoàn cảnh khách quan không còn phù hợp, kiên nhẫn an phận giữ mình chờ đợi chu kỳ mới.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：無妄，往吉。",
        "am_han_viet": "Sơ Cửu: Vô vọng, vãng cát.",
        "dich_nghia": "Giữ lòng chân thật không càn bậy, tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Vô vọng chi vãng, đắc chí dã.",
        "luan_giai": "Hào sơ dương cương ở đầu quẻ, bản tính thuần chân vô tà, xuất phát từ động cơ trong sáng thiện lương mà hành động ắt được toại nguyện ý chí.",
        "loi_khuyen": "Hành động xuất phát từ tâm địa trong sáng và thiện lương, tự tin tiến bước triển khai các kế hoạch đã ấp ủ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：不耕獲，不葘畬，則利有攸往。",
        "am_han_viet": "Lục Nhị: Bất canh hoạch, bất tri dư, tắc lợi hữu du vãng.",
        "dich_nghia": "Không cày bừa mà chỉ mong gặt lúa, không khai phá đất hoang mà đòi mùa màng bội thu, phải biết thuận theo tự nhiên làm việc chăm chỉ không tính toán vụ lợi trước mắt thì mới có lợi khi tiến bước.",
        "tieu_tuong": "Tượng viết: Bất canh hoạch, vị phú dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, làm việc hết lòng tận tụy vì nghĩa vụ chứ không toan tính so đo lợi ích cá nhân trước mắt, phúc báo tự nhiên sẽ đến trọn vẹn.",
        "loi_khuyen": "Tập trung làm thật tốt công việc chuyên môn của mình với tinh thần cống hiến, không nên quá sốt ruột đòi hỏi thành quả tức thì.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：無妄之災，或繫之牛，行人之得，邑人之災。",
        "am_han_viet": "Lục Tam: Vô vọng chi tai, hoặc hệ chi ngưu, hành nhân chi đắc, ấp nhân chi tai.",
        "dich_nghia": "Tai họa bất ngờ từ trên trời rơi xuống chẳng do lỗi lầm của mình, như người buộc con bò ở đầu làng, người đi đường dắt trộm mất, người trong làng phải chịu vạ lây bồi thường.",
        "tieu_tuong": "Tượng viết: Hành nhân đắc ngưu, ấp nhân tai dã.",
        "luan_giai": "Gặp phải tai bay vạ gió bất ngờ ngoài ý muốn do sự gian xảo của kẻ khác gây ra. Cần giữ bình tĩnh, chấp nhận thiệt hại như một bài học rèn luyện tâm tính.",
        "loi_khuyen": "Bình thản đón nhận những rủi ro bất ngờ ngoài tầm kiểm soát, không oán trời trách người, cẩn trọng bảo vệ tài sản chu đáo hơn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：可貞，無咎。",
        "am_han_viet": "Cửu Tứ: Khả trinh, vô cữu.",
        "dich_nghia": "Có thể giữ vững đạo chính bền, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Khả trinh vô cữu, cố hữu chi dã.",
        "luan_giai": "Hào dương cương ở ngoại quái gần gũi minh quân, kiên định giữ vững bản chất chân thật thiện lương, không bị thói đời hư danh làm hoen ố tâm hồn.",
        "loi_khuyen": "Kiên định giữ vững các nguyên tắc đạo đức và tính liêm chính trong công việc, sự kiên định sẽ bảo vệ bạn an toàn trước mọi sóng gió.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：無妄之疾，勿藥有喜。",
        "am_han_viet": "Cửu Ngũ: Vô vọng chi tật, vật dược hữu hỷ.",
        "dich_nghia": "Mắc phải căn bệnh bất ngờ ngoài ý muốn nhưng không phải do lỗi lầm hư hại thân thể, chớ nên dùng thuốc bừa bãi ắt sẽ tự khỏi và có niềm vui mừng.",
        "tieu_tuong": "Tượng viết: Vô vọng chi dược, bất khả thí dã.",
        "luan_giai": "Ngôi chí tôn trung chính, gặp chút trục trặc bất ngờ hoặc hiểu lầm nhỏ, bản chất vốn trong sạch khỏe mạnh nên cứ để tự nhiên giải tỏa, can thiệp bừa bãi chỉ làm rối thêm.",
        "loi_khuyen": "Đối với những hiểu lầm hoặc trục trặc nhỏ tự nhiên phát sinh, hãy để thời gian chứng minh sự trong sạch, không nên hấp tấp giải thích vụng về.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：無妄，窮之災也。",
        "am_han_viet": "Thượng Cửu: Vô vọng, hành hữu sảnh, vô du lợi.",
        "dich_nghia": "Thời Vô Vọng đã đến cùng cực, nếu cứ cố chấp hành động mù quáng ắt gặp tai họa, chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Vô vọng chi hành, cùng chi tai dã.",
        "luan_giai": "Ở vị trí chót cùng của quẻ, thời thế đã đổi thay, nếu vẫn cứ khư khư cố chấp hành động thiếu thực tế thì dù có lòng tốt cũng biến thành tai họa.",
        "loi_khuyen": "Biết dừng lại đúng lúc khi hoàn cảnh khách quan không còn phù hợp, kiên nhẫn an phận giữ mình chờ đợi chu kỳ mới.",
        "cat_hung": "Hung"
      }
    ]
  },
  "26": {
    "id": 26,
    "code": "111001",
    "name": "Sơn Thiên Đại Súc",
    "alias": "Sơn Thiên Đại Súc",
    "chinese": "大畜",
    "pinyin": "Dà xù",
    "short_meaning": "Chứa giữ lớn lao, tài đức viên mãn, làm nên sự nghiệp vĩ đại",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 9.5,
    "score": 9.5,
    "cat_hung": "Thượng Cát",
    "thoan_tu": {
      "han": "大畜：利貞。不家食吉，利涉大川。",
      "am_han_viet": "Đại Súc: Lợi trinh. Bất gia thực cát, lợi thiệp đại xuyên.",
      "dich_nghia": "Quẻ Đại Súc có lợi cho sự bền vững chính trực. Không ăn cơm nhà mà ăn lộc triều đình phụng sự đất nước thì tốt lành, có lợi cho việc lội qua sông lớn.",
      "thoan_truyen": "Thoán viết: Đại súc, cương kiện đôn đốc quang minh thông biến, nhật tân kỳ đức. Cương thượng nhi thượng hiền, năng chỉ kiện, đại chính dã. Bất gia thực cát, dưỡng hiền dã. Lợi thiệp đại xuyên, ứng hồ thiên dã."
    },
    "thuan_tu": "Quẻ Đại Súc có lợi cho sự bền vững chính trực. Không ăn cơm nhà mà ăn lộc triều đình phụng sự đất nước thì tốt lành, có lợi cho việc lội qua sông lớn.",
    "thuan_truyen": "Thoán viết: Đại súc, cương kiện đôn đốc quang minh thông biến, nhật tân kỳ đức. Cương thượng nhi thượng hiền, năng chỉ kiện, đại chính dã. Bất gia thực cát, dưỡng hiền dã. Lợi thiệp đại xuyên, ứng hồ thiên dã.",
    "dai_tuong": "Tượng viết: Thiên tại sơn trung, đại súc, quân tử dĩ đa thức tiền ngôn vãng hạnh, dĩ súc kỳ đức. (Bầu trời bao la nằm gọn trong lòng núi cao là quẻ Đại Súc, người quân tử noi theo đó mà ghi nhớ nhiều lời dạy và hành vi đức độ của tiền nhân để tích lũy phẩm đức của mình).",
    "ung_dung": {
      "tong_quat": "Thời vận chứa giữ và tích lũy quy mô to lớn cả về tài sản, kiến thức lẫn nhân tài. Núi sâu bao bọc sức mạnh của trời, nội lực thâm hậu vững chắc, là thời điểm lý tưởng để thi thố tài năng lập đại nghiệp.",
      "su_nghiep": "Được bổ nhiệm vào các vị trí lãnh đạo then chốt, đại diện cho quốc gia hoặc tổ chức lớn gánh vác các dự án vĩ mô. Tài năng được trọng dụng và đãi ngộ xứng đáng.",
      "tai_chinh": "Tích lũy tài sản khổng lồ, nguồn vốn dồi dào vững chắc. Cơ hội đầu tư vào các dự án hạ tầng lớn hoặc thâu tóm doanh nghiệp mang lại lợi ích chiến lược lâu dài.",
      "tinh_cam": "Gia phong nề nếp gia giáo, con cái thành đạt hiếu thảo. Tình cảm vợ chồng sâu đậm được xây dựng trên nền tảng tri thức và văn hóa gia đình vững chắc.",
      "thoi_van": "Thể chất cường tráng, năng lượng tràn đầy, tinh thần thâm trầm vững chãi như núi non. Cần chú ý điều hòa tỳ vị và giữ lối sống lành mạnh."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận chứa giữ và tích lũy quy mô to lớn cả về tài sản, kiến thức lẫn nhân tài. Núi sâu bao bọc sức mạnh của trời, nội lực thâm hậu vững chắc, là thời điểm lý tưởng để thi thố tài năng lập đại nghiệp.",
      "su_nghiep": "Được bổ nhiệm vào các vị trí lãnh đạo then chốt, đại diện cho quốc gia hoặc tổ chức lớn gánh vác các dự án vĩ mô. Tài năng được trọng dụng và đãi ngộ xứng đáng.",
      "tai_chinh": "Tích lũy tài sản khổng lồ, nguồn vốn dồi dào vững chắc. Cơ hội đầu tư vào các dự án hạ tầng lớn hoặc thâu tóm doanh nghiệp mang lại lợi ích chiến lược lâu dài.",
      "tinh_cam": "Gia phong nề nếp gia giáo, con cái thành đạt hiếu thảo. Tình cảm vợ chồng sâu đậm được xây dựng trên nền tảng tri thức và văn hóa gia đình vững chắc.",
      "thoi_van": "Thể chất cường tráng, năng lượng tràn đầy, tinh thần thâm trầm vững chãi như núi non. Cần chú ý điều hòa tỳ vị và giữ lối sống lành mạnh."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：有厲，利已。",
        "am_han_viet": "Sơ Cửu: Hữu lệ, lợi dĩ.",
        "dich_nghia": "Có điều nguy hiểm phía trước, có lợi ở chỗ biết dừng lại không tiến.",
        "tieu_tuong": "Tượng viết: Hữu lệ lợi dĩ, bất phạm tai dã.",
        "luan_giai": "Hào dương cương ở dưới cùng hăm hở muốn tiến nhưng gặp hào Lục Tứ ngăn chặn. Biết dừng lại đúng lúc để tránh tai họa sứt đầu mẻ trán.",
        "loi_khuyen": "Tạm dừng kế hoạch hành động khi nhận thấy rào cản phía trước quá lớn, kiên nhẫn tích lũy thêm nguồn lực và hoàn thiện kỹ năng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：輿說輧。",
        "am_han_viet": "Cửu Nhị: Dư thoát bành.",
        "dich_nghia": "Xe tự tháo rời đòn trục xe ra để dừng lại không đi.",
        "tieu_tuong": "Tượng viết: Dư thoát bành, trung vô vưu dã.",
        "luan_giai": "Đắc trung cương kiện, tự mình chủ động tháo trục xe dừng lại nghỉ ngơi, tự giác tuân thủ trật tự ngăn giữ của quẻ Cấn, không hề có chút oán trách.",
        "loi_khuyen": "Chủ động tạm ngưng các hoạt động mở rộng khi thời cơ chưa chín muồi, kiểm tra và bảo dưỡng lại toàn bộ hệ thống vận hành nội bộ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：良馬逐，利艱貞。日閑輿衛，利有攸往。",
        "am_han_viet": "Cửu Tam: Lương mã trục, lợi gian trinh. Nhật nhàn dư vệ, lợi hữu du vãng.",
        "dich_nghia": "Ngựa tốt phi nhanh đuổi theo nhau, có lợi trong sự gian nan giữ lòng chính bền. Hàng ngày rèn luyện tập dượt việc đánh xe và phòng vệ, có lợi cho việc tiến bước.",
        "tieu_tuong": "Tượng viết: Lợi hữu du vãng, thượng hợp chí dã.",
        "luan_giai": "Tài năng xuất chúng như tuấn mã phi nhanh, cùng hào Thượng Cửu ở trên đồng tâm hiệp lực. Thường xuyên rèn luyện kỷ luật và phòng thủ chu đáo thì mưu đại sự tất thành.",
        "loi_khuyen": "Rèn luyện kỹ năng chuyên môn mỗi ngày, xây dựng phương án phòng thủ vững chắc trước khi tiến hành các chiến dịch lớn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：童牛之牿，元吉。",
        "am_han_viet": "Lục Tứ: Đồng ngưu chi cốc, nguyên cát.",
        "dich_nghia": "Buộc thanh gỗ chắn ngang trán con bò tót con khi sừng mới nhú chưa bén nhọn, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Lục tứ nguyên cát, hữu khánh dã.",
        "luan_giai": "Biết ngăn chặn tính hung hăng bạo ngược ngay từ khi mới manh nha thời thơ ấu, uốn nắn giáo dục con trẻ từ nhỏ thì gia đình đại phúc đại cát.",
        "loi_khuyen": "Kiểm soát và ngăn ngừa các nguy cơ rủi ro ngay từ trong trứng nước, uốn nắn và đào tạo nhân sự trẻ ngay từ những ngày đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：豮豕之牙，吉。",
        "am_han_viet": "Lục Ngũ: Phần thỉ chi nha, cát.",
        "dich_nghia": "Thiến con lợn rừng đực hung dữ làm cho nanh nhọn của nó mất đi tính hung bạo, tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Ở ngôi chí tôn đắc trung, biết dùng biện pháp mềm dẻo khéo léo triệt tiêu tận gốc tính hung hãn của kẻ xấu mà không cần dùng vũ lực đao kiếm tốn hao xương máu.",
        "loi_khuyen": "Tìm giải pháp hóa giải tận gốc nguyên nhân của mâu thuẫn thay vì đối đầu bạo lực, dùng trí tuệ để chuyển hóa kẻ chống đối thành người phục tùng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：何天之衢，亨。",
        "am_han_viet": "Thượng Cửu: Hà thiên chi cù, hanh.",
        "dich_nghia": "Được thênh thang bước đi trên đại lộ quang minh của trời xanh, hanh thông tột bực.",
        "tieu_tuong": "Tượng viết: Hà thiên chi cù, đạo đại hành dã.",
        "luan_giai": "Thời kỳ tích lũy ngăn giữ đã hoàn thành viên mãn, mở toang đại lộ thênh thang cho tài đức của bậc hiền tài thi thố khắp thiên hạ, công đức sáng ngời.",
        "loi_khuyen": "Tự tin bước ra vũ đài lớn để cống hiến trọn vẹn tài năng và tri thức đã tích lũy bấy lâu, đại lộ vinh quang đang rộng mở chào đón bạn.",
        "cat_hung": "Thượng Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：有厲，利已。",
        "am_han_viet": "Sơ Cửu: Hữu lệ, lợi dĩ.",
        "dich_nghia": "Có điều nguy hiểm phía trước, có lợi ở chỗ biết dừng lại không tiến.",
        "tieu_tuong": "Tượng viết: Hữu lệ lợi dĩ, bất phạm tai dã.",
        "luan_giai": "Hào dương cương ở dưới cùng hăm hở muốn tiến nhưng gặp hào Lục Tứ ngăn chặn. Biết dừng lại đúng lúc để tránh tai họa sứt đầu mẻ trán.",
        "loi_khuyen": "Tạm dừng kế hoạch hành động khi nhận thấy rào cản phía trước quá lớn, kiên nhẫn tích lũy thêm nguồn lực và hoàn thiện kỹ năng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：輿說輧。",
        "am_han_viet": "Cửu Nhị: Dư thoát bành.",
        "dich_nghia": "Xe tự tháo rời đòn trục xe ra để dừng lại không đi.",
        "tieu_tuong": "Tượng viết: Dư thoát bành, trung vô vưu dã.",
        "luan_giai": "Đắc trung cương kiện, tự mình chủ động tháo trục xe dừng lại nghỉ ngơi, tự giác tuân thủ trật tự ngăn giữ của quẻ Cấn, không hề có chút oán trách.",
        "loi_khuyen": "Chủ động tạm ngưng các hoạt động mở rộng khi thời cơ chưa chín muồi, kiểm tra và bảo dưỡng lại toàn bộ hệ thống vận hành nội bộ.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：良馬逐，利艱貞。日閑輿衛，利有攸往。",
        "am_han_viet": "Cửu Tam: Lương mã trục, lợi gian trinh. Nhật nhàn dư vệ, lợi hữu du vãng.",
        "dich_nghia": "Ngựa tốt phi nhanh đuổi theo nhau, có lợi trong sự gian nan giữ lòng chính bền. Hàng ngày rèn luyện tập dượt việc đánh xe và phòng vệ, có lợi cho việc tiến bước.",
        "tieu_tuong": "Tượng viết: Lợi hữu du vãng, thượng hợp chí dã.",
        "luan_giai": "Tài năng xuất chúng như tuấn mã phi nhanh, cùng hào Thượng Cửu ở trên đồng tâm hiệp lực. Thường xuyên rèn luyện kỷ luật và phòng thủ chu đáo thì mưu đại sự tất thành.",
        "loi_khuyen": "Rèn luyện kỹ năng chuyên môn mỗi ngày, xây dựng phương án phòng thủ vững chắc trước khi tiến hành các chiến dịch lớn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：童牛之牿，元吉。",
        "am_han_viet": "Lục Tứ: Đồng ngưu chi cốc, nguyên cát.",
        "dich_nghia": "Buộc thanh gỗ chắn ngang trán con bò tót con khi sừng mới nhú chưa bén nhọn, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Lục tứ nguyên cát, hữu khánh dã.",
        "luan_giai": "Biết ngăn chặn tính hung hăng bạo ngược ngay từ khi mới manh nha thời thơ ấu, uốn nắn giáo dục con trẻ từ nhỏ thì gia đình đại phúc đại cát.",
        "loi_khuyen": "Kiểm soát và ngăn ngừa các nguy cơ rủi ro ngay từ trong trứng nước, uốn nắn và đào tạo nhân sự trẻ ngay từ những ngày đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：豮豕之牙，吉。",
        "am_han_viet": "Lục Ngũ: Phần thỉ chi nha, cát.",
        "dich_nghia": "Thiến con lợn rừng đực hung dữ làm cho nanh nhọn của nó mất đi tính hung bạo, tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Ở ngôi chí tôn đắc trung, biết dùng biện pháp mềm dẻo khéo léo triệt tiêu tận gốc tính hung hãn của kẻ xấu mà không cần dùng vũ lực đao kiếm tốn hao xương máu.",
        "loi_khuyen": "Tìm giải pháp hóa giải tận gốc nguyên nhân của mâu thuẫn thay vì đối đầu bạo lực, dùng trí tuệ để chuyển hóa kẻ chống đối thành người phục tùng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：何天之衢，亨。",
        "am_han_viet": "Thượng Cửu: Hà thiên chi cù, hanh.",
        "dich_nghia": "Được thênh thang bước đi trên đại lộ quang minh của trời xanh, hanh thông tột bực.",
        "tieu_tuong": "Tượng viết: Hà thiên chi cù, đạo đại hành dã.",
        "luan_giai": "Thời kỳ tích lũy ngăn giữ đã hoàn thành viên mãn, mở toang đại lộ thênh thang cho tài đức của bậc hiền tài thi thố khắp thiên hạ, công đức sáng ngời.",
        "loi_khuyen": "Tự tin bước ra vũ đài lớn để cống hiến trọn vẹn tài năng và tri thức đã tích lũy bấy lâu, đại lộ vinh quang đang rộng mở chào đón bạn.",
        "cat_hung": "Thượng Cát"
      }
    ]
  },
  "27": {
    "id": 27,
    "code": "100001",
    "name": "Sơn Lôi Di",
    "alias": "Sơn Lôi Di",
    "chinese": "頤",
    "pinyin": "Yí",
    "short_meaning": "Nuôi dưỡng chăm sóc, cẩn trọng lời ăn tiếng nói tu thân dưỡng tính",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 7.6,
    "score": 7.6,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "頤：貞吉。觀頤，自求口實。",
      "am_han_viet": "Di: Trinh cát. Quan di, tự cầu khẩu thực.",
      "dich_nghia": "Quẻ Di giữ đạo chính bền thì tốt lành. Quan sát cách thức nuôi dưỡng người khác và cách tự tìm kiếm thức ăn nuôi sống bản thân mình.",
      "thoan_truyen": "Thoán viết: Di trinh cát, dưỡng chính tắc cát dã. Quan di, quan kỳ sở dưỡng dã. Tự cầu khẩu thực, quan kỳ tự dưỡng dã. Thiên địa dưỡng vạn vật, thánh nhân dưỡng hiền dĩ cập vạn dân, di chi thời nghĩa đại tai."
    },
    "thuan_tu": "Quẻ Di giữ đạo chính bền thì tốt lành. Quan sát cách thức nuôi dưỡng người khác và cách tự tìm kiếm thức ăn nuôi sống bản thân mình.",
    "thuan_truyen": "Thoán viết: Di trinh cát, dưỡng chính tắc cát dã. Quan di, quan kỳ sở dưỡng dã. Tự cầu khẩu thực, quan kỳ tự dưỡng dã. Thiên địa dưỡng vạn vật, thánh nhân dưỡng hiền dĩ cập vạn dân, di chi thời nghĩa đại tai.",
    "dai_tuong": "Tượng viết: Sơn hạ hữu lôi, di, quân tử dĩ thận ngôn ngữ, tiết ẩm thực. (Dưới chân núi có sấm chấn động là quẻ Di, người quân tử noi theo đó mà cẩn trọng lời ăn tiếng nói và tiết độ trong việc ăn uống).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Di tượng trưng cho việc nuôi dưỡng cả về thể chất lẫn tinh thần, như hình dáng quẻ giống như chiếc miệng mở ra. Cần tu dưỡng đạo đức, cẩn trọng trong phát ngôn và chăm sóc sức khỏe dinh dưỡng điều độ.",
      "su_nghiep": "Thích hợp cho các lĩnh vực giáo dục đào tạo, y tế chăm sóc sức khỏe, ngành ẩm thực nhà hàng và bảo hiểm. Chăm lo đời sống phúc lợi cho nhân viên giúp củng cố sự gắn kết.",
      "tai_chinh": "Chi tiêu cho việc học tập nâng cao trình độ và bảo vệ sức khỏe là khoản đầu tư thông minh nhất. Tránh xa các thói quen tiêu xài xa xỉ lãng phí vào tiệc tùng vô bổ.",
      "tinh_cam": "Nuôi dưỡng tình cảm bằng sự quan tâm chăm sóc chân thành hàng ngày qua bữa cơm ấm cúng. Tránh những lời nói vô tình thiếu cẩn trọng làm tổn thương lòng tự ái của bạn đời.",
      "thoi_van": "Chú ý đặc biệt đến chế độ dinh dưỡng, vệ sinh an toàn thực phẩm và chăm sóc răng miệng. Tiết chế rượu bia chất kích thích để duy trì thể trạng khỏe mạnh."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Di tượng trưng cho việc nuôi dưỡng cả về thể chất lẫn tinh thần, như hình dáng quẻ giống như chiếc miệng mở ra. Cần tu dưỡng đạo đức, cẩn trọng trong phát ngôn và chăm sóc sức khỏe dinh dưỡng điều độ.",
      "su_nghiep": "Thích hợp cho các lĩnh vực giáo dục đào tạo, y tế chăm sóc sức khỏe, ngành ẩm thực nhà hàng và bảo hiểm. Chăm lo đời sống phúc lợi cho nhân viên giúp củng cố sự gắn kết.",
      "tai_chinh": "Chi tiêu cho việc học tập nâng cao trình độ và bảo vệ sức khỏe là khoản đầu tư thông minh nhất. Tránh xa các thói quen tiêu xài xa xỉ lãng phí vào tiệc tùng vô bổ.",
      "tinh_cam": "Nuôi dưỡng tình cảm bằng sự quan tâm chăm sóc chân thành hàng ngày qua bữa cơm ấm cúng. Tránh những lời nói vô tình thiếu cẩn trọng làm tổn thương lòng tự ái của bạn đời.",
      "thoi_van": "Chú ý đặc biệt đến chế độ dinh dưỡng, vệ sinh an toàn thực phẩm và chăm sóc răng miệng. Tiết chế rượu bia chất kích thích để duy trì thể trạng khỏe mạnh."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：捨爾靈龜，觀我朵頤，凶。",
        "am_han_viet": "Sơ Cửu: Xả nhĩ linh quy, quan ngã đóa di, hung.",
        "dich_nghia": "Bỏ quên con rùa thiêng quý giá của mình có thể nhịn ăn mà sống thọ, lại thèm thuồng nhìn người khác nhai nuốt đồ ăn ngon miệng, hung hiểm.",
        "tieu_tuong": "Tượng viết: Quan ngã đóa di, diệc bất túc quý dã.",
        "luan_giai": "Bản thân có sẵn tài năng và phẩm hạnh cao quý như rùa thiêng, nhưng lại tham lam nhìn ngó bổng lộc của người khác mà đánh mất chính mình, tự chuốc lấy tai họa.",
        "loi_khuyen": "Trân trọng giá trị và năng lực vốn có của bản thân, không ghen tị hay thèm muốn bổng lộc của người khác mà đánh mất nhân phẩm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：顛頤，拂經，于丘頤，征凶。",
        "am_han_viet": "Lục Nhị: Điên di, phất kinh, vu khâu di, chinh hung.",
        "dich_nghia": "Điên đảo trong việc tìm kiếm nuôi dưỡng, làm trái đạo lý thường thường, hướng lên gò cao cầu ăn xin lộc, tiến bước thì gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Lục nhị chinh hung, hành thất loại dã.",
        "luan_giai": "Âm nhu bất tài không tự nuôi sống nổi mình, cầu xin hào Sơ Cửu ở dưới không được lại quay lên cầu xin hào Thượng Cửu ở trên, hành vi lộn xộn trái lẽ.",
        "loi_khuyen": "Tự lực cánh sinh tìm kiếm nguồn thu nhập chính đáng bằng sức lao động của mình, không luồn cúi dựa dẫm vào sự bố thí của người khác.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：拂頤，貞凶，十年勿用，無攸利。",
        "am_han_viet": "Lục Tam: Phất di, trinh hung, thập niên vật dụng, vô du lợi.",
        "dich_nghia": "Làm trái ngược hoàn toàn đạo nuôi dưỡng chính đáng, dẫu giữ bền cũng gặp hung, mười năm không dùng được vào việc gì, chẳng có chút ích lợi nào.",
        "tieu_tuong": "Tượng viết: Thập niên vật dụng, đạo đại bối dã.",
        "luan_giai": "Bất trung bất chính, ham muốn dục vọng ăn uống khoái lạc quá độ làm bại hoại thân thể và đạo đức, trở thành kẻ phế nhân vô dụng bị xã hội đào thải.",
        "loi_khuyen": "Từ bỏ ngay các thói quen ăn chơi trác táng và dục vọng bất chính, nghiêm túc tu thân dưỡng tính để làm lại cuộc đời.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：顛頤，吉。虎視眈眈，其欲逐逐，無咎。",
        "am_han_viet": "Lục Tứ: Điên di, cát. Hổ thị đam đam, kỳ dục trục trục, vô cữu.",
        "dich_nghia": "Hạ mình xuống cầu hiền tài để nuôi dưỡng nhân dân, tốt lành. Như cọp nhìn đăm đăm chăm chú vào con mồi, khao khát cầu hiền cháy bỏng dồn dập, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Điên di chi cát, thượng thi quang dã.",
        "luan_giai": "Ở ngôi vị cao của ngoại quái, hạ mình cầu hiền tài Sơ Cửu để chăm lo đời sống cho muôn dân, tinh thần cầu thị tha thiết mãnh liệt như cọp săn mồi vì đại nghĩa.",
        "loi_khuyen": "Hạ mình tha thiết chiêu mộ những cộng sự tài giỏi để cùng chung tay chăm lo phát triển sự nghiệp chung của tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：拂經，居貞吉，不可涉大川。",
        "am_han_viet": "Lục Ngũ: Phất kinh, cư trinh cát, bất khả thiệp đại xuyên.",
        "dich_nghia": "Làm trái lẽ thường là bề trên mà phải nương tựa vào hào Thượng Cửu để nuôi dưỡng dân chúng, an lòng giữ đạo chính bền thì tốt lành, chớ nên mạo hiểm lội qua sông lớn.",
        "tieu_tuong": "Tượng viết: Cư trinh chi cát, thuận dĩ tòng thượng dã.",
        "luan_giai": "Ở ngôi chí tôn nhu thuận đắc trung, biết lượng sức mình không đủ cáng đáng nên nương tựa vào bậc đại hiền Thượng Cửu phò tá, giữ vững thế ổn định bình an.",
        "loi_khuyen": "Tôn trọng và nương tựa vào sự cố vấn của các chuyên gia hàng đầu, duy trì sự ổn định hiện tại và tránh các quyết định mạo hiểm vượt quá khả năng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：由頤，厲吉，利涉大川。",
        "am_han_viet": "Thượng Cửu: Do di, lệ cát, lợi thiệp đại xuyên.",
        "dich_nghia": "Mọi sự nuôi dưỡng trong thiên hạ đều bắt nguồn từ đức độ và tài năng của mình, biết lo âu thận trọng thì tốt lành, có lợi cho việc lội qua sông lớn.",
        "tieu_tuong": "Tượng viết: Do di lệ cát, đại hữu khánh dã.",
        "luan_giai": "Bậc thầy đại trí đại đức gánh vác việc nuôi dưỡng cả thiên hạ về tri thức và đạo đức. Trách nhiệm vô cùng nặng nề nhưng giữ lòng cẩn trọng thì lập nên công nghiệp vĩ đại.",
        "loi_khuyen": "Dũng cảm nhận lãnh sứ mệnh phụng sự và đào tạo thế hệ tương lai, đem hết tài đức nuôi dưỡng sự phát triển của cộng đồng xã hội.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：捨爾靈龜，觀我朵頤，凶。",
        "am_han_viet": "Sơ Cửu: Xả nhĩ linh quy, quan ngã đóa di, hung.",
        "dich_nghia": "Bỏ quên con rùa thiêng quý giá của mình có thể nhịn ăn mà sống thọ, lại thèm thuồng nhìn người khác nhai nuốt đồ ăn ngon miệng, hung hiểm.",
        "tieu_tuong": "Tượng viết: Quan ngã đóa di, diệc bất túc quý dã.",
        "luan_giai": "Bản thân có sẵn tài năng và phẩm hạnh cao quý như rùa thiêng, nhưng lại tham lam nhìn ngó bổng lộc của người khác mà đánh mất chính mình, tự chuốc lấy tai họa.",
        "loi_khuyen": "Trân trọng giá trị và năng lực vốn có của bản thân, không ghen tị hay thèm muốn bổng lộc của người khác mà đánh mất nhân phẩm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：顛頤，拂經，于丘頤，征凶。",
        "am_han_viet": "Lục Nhị: Điên di, phất kinh, vu khâu di, chinh hung.",
        "dich_nghia": "Điên đảo trong việc tìm kiếm nuôi dưỡng, làm trái đạo lý thường thường, hướng lên gò cao cầu ăn xin lộc, tiến bước thì gặp hung hiểm.",
        "tieu_tuong": "Tượng viết: Lục nhị chinh hung, hành thất loại dã.",
        "luan_giai": "Âm nhu bất tài không tự nuôi sống nổi mình, cầu xin hào Sơ Cửu ở dưới không được lại quay lên cầu xin hào Thượng Cửu ở trên, hành vi lộn xộn trái lẽ.",
        "loi_khuyen": "Tự lực cánh sinh tìm kiếm nguồn thu nhập chính đáng bằng sức lao động của mình, không luồn cúi dựa dẫm vào sự bố thí của người khác.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：拂頤，貞凶，十年勿用，無攸利。",
        "am_han_viet": "Lục Tam: Phất di, trinh hung, thập niên vật dụng, vô du lợi.",
        "dich_nghia": "Làm trái ngược hoàn toàn đạo nuôi dưỡng chính đáng, dẫu giữ bền cũng gặp hung, mười năm không dùng được vào việc gì, chẳng có chút ích lợi nào.",
        "tieu_tuong": "Tượng viết: Thập niên vật dụng, đạo đại bối dã.",
        "luan_giai": "Bất trung bất chính, ham muốn dục vọng ăn uống khoái lạc quá độ làm bại hoại thân thể và đạo đức, trở thành kẻ phế nhân vô dụng bị xã hội đào thải.",
        "loi_khuyen": "Từ bỏ ngay các thói quen ăn chơi trác táng và dục vọng bất chính, nghiêm túc tu thân dưỡng tính để làm lại cuộc đời.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：顛頤，吉。虎視眈眈，其欲逐逐，無咎。",
        "am_han_viet": "Lục Tứ: Điên di, cát. Hổ thị đam đam, kỳ dục trục trục, vô cữu.",
        "dich_nghia": "Hạ mình xuống cầu hiền tài để nuôi dưỡng nhân dân, tốt lành. Như cọp nhìn đăm đăm chăm chú vào con mồi, khao khát cầu hiền cháy bỏng dồn dập, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Điên di chi cát, thượng thi quang dã.",
        "luan_giai": "Ở ngôi vị cao của ngoại quái, hạ mình cầu hiền tài Sơ Cửu để chăm lo đời sống cho muôn dân, tinh thần cầu thị tha thiết mãnh liệt như cọp săn mồi vì đại nghĩa.",
        "loi_khuyen": "Hạ mình tha thiết chiêu mộ những cộng sự tài giỏi để cùng chung tay chăm lo phát triển sự nghiệp chung của tổ chức.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：拂經，居貞吉，不可涉大川。",
        "am_han_viet": "Lục Ngũ: Phất kinh, cư trinh cát, bất khả thiệp đại xuyên.",
        "dich_nghia": "Làm trái lẽ thường là bề trên mà phải nương tựa vào hào Thượng Cửu để nuôi dưỡng dân chúng, an lòng giữ đạo chính bền thì tốt lành, chớ nên mạo hiểm lội qua sông lớn.",
        "tieu_tuong": "Tượng viết: Cư trinh chi cát, thuận dĩ tòng thượng dã.",
        "luan_giai": "Ở ngôi chí tôn nhu thuận đắc trung, biết lượng sức mình không đủ cáng đáng nên nương tựa vào bậc đại hiền Thượng Cửu phò tá, giữ vững thế ổn định bình an.",
        "loi_khuyen": "Tôn trọng và nương tựa vào sự cố vấn của các chuyên gia hàng đầu, duy trì sự ổn định hiện tại và tránh các quyết định mạo hiểm vượt quá khả năng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：由頤，厲吉，利涉大川。",
        "am_han_viet": "Thượng Cửu: Do di, lệ cát, lợi thiệp đại xuyên.",
        "dich_nghia": "Mọi sự nuôi dưỡng trong thiên hạ đều bắt nguồn từ đức độ và tài năng của mình, biết lo âu thận trọng thì tốt lành, có lợi cho việc lội qua sông lớn.",
        "tieu_tuong": "Tượng viết: Do di lệ cát, đại hữu khánh dã.",
        "luan_giai": "Bậc thầy đại trí đại đức gánh vác việc nuôi dưỡng cả thiên hạ về tri thức và đạo đức. Trách nhiệm vô cùng nặng nề nhưng giữ lòng cẩn trọng thì lập nên công nghiệp vĩ đại.",
        "loi_khuyen": "Dũng cảm nhận lãnh sứ mệnh phụng sự và đào tạo thế hệ tương lai, đem hết tài đức nuôi dưỡng sự phát triển của cộng đồng xã hội.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "28": {
    "id": 28,
    "code": "011110",
    "name": "Trạch Phong Đại Quá",
    "alias": "Trạch Phong Đại Quá",
    "chinese": "大過",
    "pinyin": "Dà guò",
    "short_meaning": "Gánh nặng quá sức, cột cái cong oằn, cần sự tương trợ giải cứu",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 4.0,
    "score": 4.0,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "大過：棟橈，利有攸往，亨。",
      "am_han_viet": "Đại Quá: Đống nạo, lợi hữu du vãng, hanh.",
      "dich_nghia": "Quẻ Đại Quá rường cột nhà cong oằn vì gánh nặng quá tải, có lợi cho việc nhanh chóng tiến hành hành động cứu vãn, hanh thông.",
      "thoan_truyen": "Thoán viết: Đại quá, đại giả quá dã. Đống nạo, bản mạt nhược dã. Cương quá nhi trung, tốn nhi duyệt hành, lợi hữu du vãng, nãi hanh. Đại quá chi thời nghĩa đại tai."
    },
    "thuan_tu": "Quẻ Đại Quá rường cột nhà cong oằn vì gánh nặng quá tải, có lợi cho việc nhanh chóng tiến hành hành động cứu vãn, hanh thông.",
    "thuan_truyen": "Thoán viết: Đại quá, đại giả quá dã. Đống nạo, bản mạt nhược dã. Cương quá nhi trung, tốn nhi duyệt hành, lợi hữu du vãng, nãi hanh. Đại quá chi thời nghĩa đại tai.",
    "dai_tuong": "Tượng viết: Trạch diệt mộc, đại quá, quân tử dĩ độc lập bất cụ, độn thế vô muộn. (Nước đầm dâng cao nhấn chìm cả cây cối là quẻ Đại Quá, người quân tử noi theo đó mà đứng vững một mình không hề sợ hãi, dù phải lánh đời ẩn dật cũng chẳng buồn phiền).",
    "ung_dung": {
      "tong_quat": "Thời kỳ quá tải nghiêm trọng, áp lực công việc và trách nhiệm đè nặng như cột nhà bị uốn cong sắp gãy. Cần hành động quyết đoán phi thường để gia cố chống đỡ, tránh sự sụp đổ đổ vỡ.",
      "su_nghiep": "Dự án gặp khủng hoảng quá tải về tiến độ và nguồn lực. Cần nhanh chóng tìm kiếm sự chi viện khẩn cấp, san sẻ bớt gánh nặng và tái cấu trúc lại bộ máy vận hành.",
      "tai_chinh": "Gánh nặng nợ nần hoặc đòn bẩy tài chính quá mức đe dọa khả năng thanh toán. Cần tái cơ cấu nợ ngay lập tức, thanh lý bớt tài sản phụ để giải tỏa áp lực trả nợ.",
      "tinh_cam": "Áp lực cuộc sống và những kỳ vọng quá lớn đang đè nặng lên mối quan hệ hai người. Cần chia sẻ chân thành gánh nặng với nhau để cùng nhau vượt qua khủng hoảng.",
      "thoi_van": "Cột sống, xương khớp và hệ thần kinh bị căng thẳng quá mức. Cần nghỉ ngơi giảm tải áp lực ngay lập tức để tránh tình trạng kiệt sức đột quỵ nguy hiểm."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời kỳ quá tải nghiêm trọng, áp lực công việc và trách nhiệm đè nặng như cột nhà bị uốn cong sắp gãy. Cần hành động quyết đoán phi thường để gia cố chống đỡ, tránh sự sụp đổ đổ vỡ.",
      "su_nghiep": "Dự án gặp khủng hoảng quá tải về tiến độ và nguồn lực. Cần nhanh chóng tìm kiếm sự chi viện khẩn cấp, san sẻ bớt gánh nặng và tái cấu trúc lại bộ máy vận hành.",
      "tai_chinh": "Gánh nặng nợ nần hoặc đòn bẩy tài chính quá mức đe dọa khả năng thanh toán. Cần tái cơ cấu nợ ngay lập tức, thanh lý bớt tài sản phụ để giải tỏa áp lực trả nợ.",
      "tinh_cam": "Áp lực cuộc sống và những kỳ vọng quá lớn đang đè nặng lên mối quan hệ hai người. Cần chia sẻ chân thành gánh nặng với nhau để cùng nhau vượt qua khủng hoảng.",
      "thoi_van": "Cột sống, xương khớp và hệ thần kinh bị căng thẳng quá mức. Cần nghỉ ngơi giảm tải áp lực ngay lập tức để tránh tình trạng kiệt sức đột quỵ nguy hiểm."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：藉用白茅，無咎。",
        "am_han_viet": "Sơ Lục: Tạ dụng bạch mao, vô cữu.",
        "dich_nghia": "Lót vật quý bằng lớp cỏ tranh trắng mịn màng cẩn thận, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tạ dụng bạch mao, nhu tại hạ dã.",
        "luan_giai": "Ở bước khởi đầu thời kỳ gánh nặng hiểm nguy, biết hành sự cẩn trọng tỉ mỉ từng chi tiết nhỏ nhất như lót cỏ tranh dưới đồ lễ quý, giữ được sự an toàn tuyệt đối.",
        "loi_khuyen": "Hành sự hết sức cẩn trọng và chu đáo trong từng khâu chuẩn bị nhỏ nhất, sự thận trọng sẽ giúp tránh được những rủi ro bất ngờ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：枯楊生稊，老夫得其女妻，無不利。",
        "am_han_viet": "Cửu Nhị: Khô dương sinh đễ, lão phu đắc kỳ nữ thê, vô bất lợi.",
        "dich_nghia": "Cây liễu khô cằn bỗng đâm chồi nảy lộc non tơ, ông già lấy được người vợ trẻ đẹp, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Lão phu nữ thê, quá dĩ tương dữ dã.",
        "luan_giai": "Đắc trung cương kiện ở nội quái kết hợp với hào âm Sơ Lục ở dưới, hồi sinh sức sống mãnh liệt trong hoàn cảnh ngỡ như đã tàn tạ, biến nguy thành an.",
        "loi_khuyen": "Mở rộng liên kết với những nguồn lực trẻ trung sáng tạo để hồi sinh lại các dự án cũ đang bế tắc, tìm thấy sức sống mới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：棟橈，凶。",
        "am_han_viet": "Cửu Tam: Đống nạo, hung.",
        "dich_nghia": "Cột cái của ngôi nhà bị uốn cong sắp gãy sụp, hung hiểm tột cùng.",
        "tieu_tuong": "Tượng viết: Đống nạo chi hung, bất khả dĩ hữu phụ dã.",
        "luan_giai": "Cương cường quá mức ở vị trí hiểm, gánh vác quá tải mà không có người đỡ đầu hai đầu âm nhu yếu ớt, cột gãy nhà tan, tự chuốc lấy thất bại thảm khốc.",
        "loi_khuyen": "Dừng ngay các hành vi ôm đồm quá sức, nếu không có sự tương trợ kịp thời thì nhà sụp người tan, phải chia sẻ gánh nặng ngay.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：棟隆，吉。有它，吝。",
        "am_han_viet": "Cửu Tứ: Đống long, cát. Hữu tha, lận.",
        "dich_nghia": "Cột cái được nâng cao lên vững chắc, tốt lành. Nhưng nếu có ý đồ riêng tư phụ bạc thì đáng tiếc ân hận.",
        "tieu_tuong": "Tượng viết: Đống long chi cát, bất nạo hạ dã.",
        "luan_giai": "Cương nhu tương tế, gánh vác được trọng trách chống đỡ ngôi nhà lớn vượt qua khủng hoảng. Nhưng phải công tâm vô tư, nếu tư lợi bè phái sẽ làm mất đi sự tốt lành.",
        "loi_khuyen": "Tự tin gánh vác trách nhiệm giải cứu tập thể, giữ tâm địa công minh vô tư và không màng lợi ích riêng tư.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：枯楊生華，老婦得其士夫，無咎無譽。",
        "am_han_viet": "Cửu Ngũ: Khô dương sinh hoa, lão phụ đắc kỳ sĩ phu, vô cữu vô dự.",
        "dich_nghia": "Cây liễu khô nở hoa rực rỡ nhưng khó kết trái, bà già lấy được chàng trai trẻ làm chồng, không có lỗi lầm gì mà cũng chẳng có tiếng thơm khen ngợi.",
        "tieu_tuong": "Tượng viết: Khô dương sinh hoa, hà khả cửu dã. Lão phụ sĩ phu, diệc khả xú dã.",
        "luan_giai": "Hưng thịnh giả tạo bên ngoài chốc lát như hoa nở trên cành cây khô, sự kết hợp gượng ép không hợp lẽ tự nhiên, khó duy trì được thành quả dài lâu.",
        "loi_khuyen": "Không nên theo đuổi những giải pháp mang tính đối phó bề nổi hào nhoáng nhất thời, cần tập trung giải quyết vấn đề từ gốc rễ thực chất.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：過涉滅頂，凶，無咎。",
        "am_han_viet": "Thượng Lục: Quá thiệp diệt đính, hung, vô cữu.",
        "dich_nghia": "Dũng cảm lội qua sông lớn nước sâu ngập lút cả đỉnh đầu, dẫu gặp nạn hung hiểm nhưng giữ trọn khí tiết đại nghĩa thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quá thiệp chi hung, bất khả cữu dã.",
        "luan_giai": "Bậc liệt sĩ dũng cảm hy sinh thân mình vì đại nghĩa cứu nạn cho đời, dẫu biết nguy hiểm ngập đầu vẫn xông pha không lùi bước, chết vinh còn hơn sống nhục.",
        "loi_khuyen": "Khi hoàn cảnh đòi hỏi sự hy sinh vì đại nghĩa, hãy giữ trọn khí tiết kiên cường và lòng trung nghĩa, danh thơm sẽ lưu truyền muôn đời.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：藉用白茅，無咎。",
        "am_han_viet": "Sơ Lục: Tạ dụng bạch mao, vô cữu.",
        "dich_nghia": "Lót vật quý bằng lớp cỏ tranh trắng mịn màng cẩn thận, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tạ dụng bạch mao, nhu tại hạ dã.",
        "luan_giai": "Ở bước khởi đầu thời kỳ gánh nặng hiểm nguy, biết hành sự cẩn trọng tỉ mỉ từng chi tiết nhỏ nhất như lót cỏ tranh dưới đồ lễ quý, giữ được sự an toàn tuyệt đối.",
        "loi_khuyen": "Hành sự hết sức cẩn trọng và chu đáo trong từng khâu chuẩn bị nhỏ nhất, sự thận trọng sẽ giúp tránh được những rủi ro bất ngờ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：枯楊生稊，老夫得其女妻，無不利。",
        "am_han_viet": "Cửu Nhị: Khô dương sinh đễ, lão phu đắc kỳ nữ thê, vô bất lợi.",
        "dich_nghia": "Cây liễu khô cằn bỗng đâm chồi nảy lộc non tơ, ông già lấy được người vợ trẻ đẹp, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Lão phu nữ thê, quá dĩ tương dữ dã.",
        "luan_giai": "Đắc trung cương kiện ở nội quái kết hợp với hào âm Sơ Lục ở dưới, hồi sinh sức sống mãnh liệt trong hoàn cảnh ngỡ như đã tàn tạ, biến nguy thành an.",
        "loi_khuyen": "Mở rộng liên kết với những nguồn lực trẻ trung sáng tạo để hồi sinh lại các dự án cũ đang bế tắc, tìm thấy sức sống mới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：棟橈，凶。",
        "am_han_viet": "Cửu Tam: Đống nạo, hung.",
        "dich_nghia": "Cột cái của ngôi nhà bị uốn cong sắp gãy sụp, hung hiểm tột cùng.",
        "tieu_tuong": "Tượng viết: Đống nạo chi hung, bất khả dĩ hữu phụ dã.",
        "luan_giai": "Cương cường quá mức ở vị trí hiểm, gánh vác quá tải mà không có người đỡ đầu hai đầu âm nhu yếu ớt, cột gãy nhà tan, tự chuốc lấy thất bại thảm khốc.",
        "loi_khuyen": "Dừng ngay các hành vi ôm đồm quá sức, nếu không có sự tương trợ kịp thời thì nhà sụp người tan, phải chia sẻ gánh nặng ngay.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：棟隆，吉。有它，吝。",
        "am_han_viet": "Cửu Tứ: Đống long, cát. Hữu tha, lận.",
        "dich_nghia": "Cột cái được nâng cao lên vững chắc, tốt lành. Nhưng nếu có ý đồ riêng tư phụ bạc thì đáng tiếc ân hận.",
        "tieu_tuong": "Tượng viết: Đống long chi cát, bất nạo hạ dã.",
        "luan_giai": "Cương nhu tương tế, gánh vác được trọng trách chống đỡ ngôi nhà lớn vượt qua khủng hoảng. Nhưng phải công tâm vô tư, nếu tư lợi bè phái sẽ làm mất đi sự tốt lành.",
        "loi_khuyen": "Tự tin gánh vác trách nhiệm giải cứu tập thể, giữ tâm địa công minh vô tư và không màng lợi ích riêng tư.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：枯楊生華，老婦得其士夫，無咎無譽。",
        "am_han_viet": "Cửu Ngũ: Khô dương sinh hoa, lão phụ đắc kỳ sĩ phu, vô cữu vô dự.",
        "dich_nghia": "Cây liễu khô nở hoa rực rỡ nhưng khó kết trái, bà già lấy được chàng trai trẻ làm chồng, không có lỗi lầm gì mà cũng chẳng có tiếng thơm khen ngợi.",
        "tieu_tuong": "Tượng viết: Khô dương sinh hoa, hà khả cửu dã. Lão phụ sĩ phu, diệc khả xú dã.",
        "luan_giai": "Hưng thịnh giả tạo bên ngoài chốc lát như hoa nở trên cành cây khô, sự kết hợp gượng ép không hợp lẽ tự nhiên, khó duy trì được thành quả dài lâu.",
        "loi_khuyen": "Không nên theo đuổi những giải pháp mang tính đối phó bề nổi hào nhoáng nhất thời, cần tập trung giải quyết vấn đề từ gốc rễ thực chất.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：過涉滅頂，凶，無咎。",
        "am_han_viet": "Thượng Lục: Quá thiệp diệt đính, hung, vô cữu.",
        "dich_nghia": "Dũng cảm lội qua sông lớn nước sâu ngập lút cả đỉnh đầu, dẫu gặp nạn hung hiểm nhưng giữ trọn khí tiết đại nghĩa thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Quá thiệp chi hung, bất khả cữu dã.",
        "luan_giai": "Bậc liệt sĩ dũng cảm hy sinh thân mình vì đại nghĩa cứu nạn cho đời, dẫu biết nguy hiểm ngập đầu vẫn xông pha không lùi bước, chết vinh còn hơn sống nhục.",
        "loi_khuyen": "Khi hoàn cảnh đòi hỏi sự hy sinh vì đại nghĩa, hãy giữ trọn khí tiết kiên cường và lòng trung nghĩa, danh thơm sẽ lưu truyền muôn đời.",
        "cat_hung": "Hung"
      }
    ]
  },
  "29": {
    "id": 29,
    "code": "010010",
    "name": "Thuần Khảm",
    "alias": "Khảm Vi Thủy",
    "chinese": "坎",
    "pinyin": "Kǎn",
    "short_meaning": "Hiểm nạn trùng trùng, nước sâu vực thẳm, giữ lòng chí thành",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 3.0,
    "score": 3.0,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "坎：習坎，有孚，維心亨，行有尚。",
      "am_han_viet": "Khảm: Tập khảm, hữu phu, duy tâm hanh, hành hữu thượng.",
      "dich_nghia": "Quẻ Khảm hiểm nạn trùng trùng nối tiếp nhau, nhưng giữ được lòng thành tín vững chắc trong tâm khảm thì hanh thông, hành động vượt hiểm ắt được tôn sùng coi trọng.",
      "thoan_truyen": "Thoán viết: Tập khảm, trùng hiểm dã. Thủy lưu bất doanh, hành hiểm bất thất kỳ tín. Duy tâm hanh, nãi dĩ cương trung dã. Hành hữu thượng, vãng hữu công dã. Thiên hiểm bất khả thăng dã, địa hiểm sơn xuyên khâu lăng dã, vương công thiết hiểm dĩ bảo kỳ quốc. Khảm chi thời dụng đại tai."
    },
    "thuan_tu": "Quẻ Khảm hiểm nạn trùng trùng nối tiếp nhau, nhưng giữ được lòng thành tín vững chắc trong tâm khảm thì hanh thông, hành động vượt hiểm ắt được tôn sùng coi trọng.",
    "thuan_truyen": "Thoán viết: Tập khảm, trùng hiểm dã. Thủy lưu bất doanh, hành hiểm bất thất kỳ tín. Duy tâm hanh, nãi dĩ cương trung dã. Hành hữu thượng, vãng hữu công dã. Thiên hiểm bất khả thăng dã, địa hiểm sơn xuyên khâu lăng dã, vương công thiết hiểm dĩ bảo kỳ quốc. Khảm chi thời dụng đại tai.",
    "dai_tuong": "Tượng viết: Thủy thuyên chí, tập khảm, quân tử dĩ thường đức hạnh, tập giáo sự. (Nước chảy dồn dập nối tiếp nhau vượt qua vực hiểm là quẻ Khảm, người quân tử noi theo đó mà duy trì đức hạnh thường hằng không đổi và rèn luyện thành thục công việc giáo hóa).",
    "ung_dung": {
      "tong_quat": "Thời vận gặp muôn vàn trắc trở gian nan như rơi vào vực sâu hiểm độc. Tuyệt đối không hoang mang sợ hãi, phải giữ vững lòng thành tín và đạo đức trung chính, lấy sự kiên trì vượt khó làm đầu.",
      "su_nghiep": "Doanh nghiệp đối diện với các khủng hoảng liên hoàn về thị trường, đối tác và pháp lý. Cần giữ bình tĩnh, rà soát từng nút thắt và từng bước giải quyết dứt điểm các vướng mắc.",
      "tai_chinh": "Dòng tiền rơi vào tình trạng thâm hụt nghiêm trọng, nợ nần bủa vây. Phải thực hiện chính sách thắt lưng buộc bụng nghiêm ngặt, bảo toàn nguồn sống cốt lõi.",
      "tinh_cam": "Tình cảm trải qua giai đoạn thử thách nghiệt ngã nhất, sóng gió bủa vây. Chỉ có lòng thủy chung son sắt và sự sẻ chia chân thành mới giúp đôi lứa vượt qua bão giông.",
      "thoi_van": "Cẩn trọng các bệnh liên quan đến hệ tiết niệu, thận, máu huyết và nguy cơ tai nạn sông nước. Giữ tinh thần vững vàng, không để nỗi sợ hãi làm suy sụp ý chí."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận gặp muôn vàn trắc trở gian nan như rơi vào vực sâu hiểm độc. Tuyệt đối không hoang mang sợ hãi, phải giữ vững lòng thành tín và đạo đức trung chính, lấy sự kiên trì vượt khó làm đầu.",
      "su_nghiep": "Doanh nghiệp đối diện với các khủng hoảng liên hoàn về thị trường, đối tác và pháp lý. Cần giữ bình tĩnh, rà soát từng nút thắt và từng bước giải quyết dứt điểm các vướng mắc.",
      "tai_chinh": "Dòng tiền rơi vào tình trạng thâm hụt nghiêm trọng, nợ nần bủa vây. Phải thực hiện chính sách thắt lưng buộc bụng nghiêm ngặt, bảo toàn nguồn sống cốt lõi.",
      "tinh_cam": "Tình cảm trải qua giai đoạn thử thách nghiệt ngã nhất, sóng gió bủa vây. Chỉ có lòng thủy chung son sắt và sự sẻ chia chân thành mới giúp đôi lứa vượt qua bão giông.",
      "thoi_van": "Cẩn trọng các bệnh liên quan đến hệ tiết niệu, thận, máu huyết và nguy cơ tai nạn sông nước. Giữ tinh thần vững vàng, không để nỗi sợ hãi làm suy sụp ý chí."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：習坎，入于坎窞，凶。",
        "am_han_viet": "Sơ Lục: Tập khảm, nhập vu khảm đạm, hung.",
        "dich_nghia": "Hiểm nạn trùng trùng, rơi sâu vào hố sâu vực thẳm dưới đáy, hung hiểm.",
        "tieu_tuong": "Tượng viết: Tập khảm nhập khảm, thất đạo hung dã.",
        "luan_giai": "Âm nhu yếu đuối ở đáy sâu vực thẳm, mất phương hướng bị cuốn sâu vào cạm bẫy hiểm nguy, hung hiểm khôn cùng.",
        "loi_khuyen": "Giữ mình tĩnh lặng không vùng vẫy hoảng loạn khi mới rơi vào hoàn cảnh bất lợi, chờ đợi sự giúp đỡ của quý nhân.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：坎有險，求小得。",
        "am_han_viet": "Cửu Nhị: Khảm hữu hiểm, cầu tiểu đắc.",
        "dich_nghia": "Trong nơi hiểm nạn của quẻ Khảm, mưu cầu việc nhỏ thì đạt được kết quả.",
        "tieu_tuong": "Tượng viết: Cầu tiểu đắc, vị đại trung dã.",
        "luan_giai": "Dương cương đắc trung ở nội quái, có tài năng nhưng đang bị vây bọc giữa hiểm nguy, chưa thể giải thoát hoàn toàn nhưng giải quyết được từng bước việc nhỏ.",
        "loi_khuyen": "Tập trung giải quyết các bài toán nhỏ trước mắt để tháo gỡ từng phần khó khăn, không vội vàng mưu cầu đại sự trong lúc này.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：來之坎坎，險且枕，入于坎窞，勿用。",
        "am_han_viet": "Lục Tam: Lai chi khảm khảm, hiểm thả chẩm, nhập vu khảm đạm, vật dụng.",
        "dich_nghia": "Tiến hay lui đều gặp vực hiểm sâu thẳm gối đầu vào nhau, rơi sâu vào hố tối tăm, chớ nên hành động gì.",
        "tieu_tuong": "Tượng viết: Lai chi khảm khảm, chung vô công dã.",
        "luan_giai": "Tiến thoái lưỡng nan, trước sau đều là hố sâu cạm bẫy. Lúc này mọi hành động manh động chỉ làm lún sâu thêm vào bùn lầy tai họa.",
        "loi_khuyen": "Đứng yên bất động bảo toàn sinh lực, không đưa ra bất kỳ quyết định vội vã nào khi đang ở vào thế bế tắc tứ bề.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：樽酒，簋貳，用缶，納約自牖，終無咎。",
        "am_han_viet": "Lục Tứ: Tôn tửu, quỹ nhị, dụng phẫu, nạp ước tự dũ, chung vô cữu.",
        "dich_nghia": "Một chén rượu đơn sơ, hai mâm cơm đạm bạc, dùng đồ sành mộc mạc dâng lễ kết giao qua khung cửa sổ sổ sáng, rốt cuộc không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tôn tửu quỹ nhị, cương nhu tế dã.",
        "luan_giai": "Trong hoàn cảnh gian nan hiểm nghèo, dùng sự mộc mạc chân thành nhất để kết nối với quân vương Cửu Ngũ, tìm thấy ánh sáng hy vọng giải thoát hiểm nguy.",
        "loi_khuyen": "Dùng sự chân thành và giản dị mộc mạc nhất để cầu viện sự giúp đỡ của cấp trên, mở ra con đường sáng thoát khỏi bế tắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：坎不盈，祇既平，無咎。",
        "am_han_viet": "Cửu Ngũ: Khảm bất doanh, kỳ ký bình, vô cữu.",
        "dich_nghia": "Nước trong vực hiểm không tràn đầy ra ngoài, đã chảy êm đềm bằng phẳng mặt sông, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Khảm bất doanh, trung vị đại dã.",
        "luan_giai": "Ở ngôi chí tôn đắc trung đắc chính, dòng nước xiết đã chảy qua chỗ gập ghềnh hiểm trở bắt đầu êm đềm bằng phẳng, khó khăn gian nan sắp được giải tỏa hoàn toàn.",
        "loi_khuyen": "Kiên trì giữ vững sự điềm tĩnh và chính trực, sóng gió hiểm nguy đã bắt đầu lắng dịu, bình an sắp quay trở lại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：係用徽纆，寘于叢棘，三歲不得，凶。",
        "am_han_viet": "Thượng Lục: Hệ dụng huy mặc, trí vu tùng kích, tam tuế bất đắc, hung.",
        "dich_nghia": "Bị trói buộc bằng dây thừng đen nhiều tao, giam cầm trong chốn bụi gai ngục tù tăm tối, suốt ba năm không thoát ra được, hung hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Thượng lục thất đạo, hung tam tuế dã.",
        "luan_giai": "Ở tột cùng của quẻ Khảm, âm nhu tăm tối mê muội đi vào con đường cùng quẫn, phạm pháp bị giam cầm chốn lao tù ngục tối, bi thảm tột bậc.",
        "loi_khuyen": "Tuân thủ pháp luật và đạo đức nghiêm ngặt, tuyệt đối không bước chân vào con đường phạm pháp để tránh vướng vào vòng lao lý ngục tù.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：習坎，入于坎窞，凶。",
        "am_han_viet": "Sơ Lục: Tập khảm, nhập vu khảm đạm, hung.",
        "dich_nghia": "Hiểm nạn trùng trùng, rơi sâu vào hố sâu vực thẳm dưới đáy, hung hiểm.",
        "tieu_tuong": "Tượng viết: Tập khảm nhập khảm, thất đạo hung dã.",
        "luan_giai": "Âm nhu yếu đuối ở đáy sâu vực thẳm, mất phương hướng bị cuốn sâu vào cạm bẫy hiểm nguy, hung hiểm khôn cùng.",
        "loi_khuyen": "Giữ mình tĩnh lặng không vùng vẫy hoảng loạn khi mới rơi vào hoàn cảnh bất lợi, chờ đợi sự giúp đỡ của quý nhân.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：坎有險，求小得。",
        "am_han_viet": "Cửu Nhị: Khảm hữu hiểm, cầu tiểu đắc.",
        "dich_nghia": "Trong nơi hiểm nạn của quẻ Khảm, mưu cầu việc nhỏ thì đạt được kết quả.",
        "tieu_tuong": "Tượng viết: Cầu tiểu đắc, vị đại trung dã.",
        "luan_giai": "Dương cương đắc trung ở nội quái, có tài năng nhưng đang bị vây bọc giữa hiểm nguy, chưa thể giải thoát hoàn toàn nhưng giải quyết được từng bước việc nhỏ.",
        "loi_khuyen": "Tập trung giải quyết các bài toán nhỏ trước mắt để tháo gỡ từng phần khó khăn, không vội vàng mưu cầu đại sự trong lúc này.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：來之坎坎，險且枕，入于坎窞，勿用。",
        "am_han_viet": "Lục Tam: Lai chi khảm khảm, hiểm thả chẩm, nhập vu khảm đạm, vật dụng.",
        "dich_nghia": "Tiến hay lui đều gặp vực hiểm sâu thẳm gối đầu vào nhau, rơi sâu vào hố tối tăm, chớ nên hành động gì.",
        "tieu_tuong": "Tượng viết: Lai chi khảm khảm, chung vô công dã.",
        "luan_giai": "Tiến thoái lưỡng nan, trước sau đều là hố sâu cạm bẫy. Lúc này mọi hành động manh động chỉ làm lún sâu thêm vào bùn lầy tai họa.",
        "loi_khuyen": "Đứng yên bất động bảo toàn sinh lực, không đưa ra bất kỳ quyết định vội vã nào khi đang ở vào thế bế tắc tứ bề.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：樽酒，簋貳，用缶，納約自牖，終無咎。",
        "am_han_viet": "Lục Tứ: Tôn tửu, quỹ nhị, dụng phẫu, nạp ước tự dũ, chung vô cữu.",
        "dich_nghia": "Một chén rượu đơn sơ, hai mâm cơm đạm bạc, dùng đồ sành mộc mạc dâng lễ kết giao qua khung cửa sổ sổ sáng, rốt cuộc không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Tôn tửu quỹ nhị, cương nhu tế dã.",
        "luan_giai": "Trong hoàn cảnh gian nan hiểm nghèo, dùng sự mộc mạc chân thành nhất để kết nối với quân vương Cửu Ngũ, tìm thấy ánh sáng hy vọng giải thoát hiểm nguy.",
        "loi_khuyen": "Dùng sự chân thành và giản dị mộc mạc nhất để cầu viện sự giúp đỡ của cấp trên, mở ra con đường sáng thoát khỏi bế tắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：坎不盈，祇既平，無咎。",
        "am_han_viet": "Cửu Ngũ: Khảm bất doanh, kỳ ký bình, vô cữu.",
        "dich_nghia": "Nước trong vực hiểm không tràn đầy ra ngoài, đã chảy êm đềm bằng phẳng mặt sông, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Khảm bất doanh, trung vị đại dã.",
        "luan_giai": "Ở ngôi chí tôn đắc trung đắc chính, dòng nước xiết đã chảy qua chỗ gập ghềnh hiểm trở bắt đầu êm đềm bằng phẳng, khó khăn gian nan sắp được giải tỏa hoàn toàn.",
        "loi_khuyen": "Kiên trì giữ vững sự điềm tĩnh và chính trực, sóng gió hiểm nguy đã bắt đầu lắng dịu, bình an sắp quay trở lại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：係用徽纆，寘于叢棘，三歲不得，凶。",
        "am_han_viet": "Thượng Lục: Hệ dụng huy mặc, trí vu tùng kích, tam tuế bất đắc, hung.",
        "dich_nghia": "Bị trói buộc bằng dây thừng đen nhiều tao, giam cầm trong chốn bụi gai ngục tù tăm tối, suốt ba năm không thoát ra được, hung hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Thượng lục thất đạo, hung tam tuế dã.",
        "luan_giai": "Ở tột cùng của quẻ Khảm, âm nhu tăm tối mê muội đi vào con đường cùng quẫn, phạm pháp bị giam cầm chốn lao tù ngục tối, bi thảm tột bậc.",
        "loi_khuyen": "Tuân thủ pháp luật và đạo đức nghiêm ngặt, tuyệt đối không bước chân vào con đường phạm pháp để tránh vướng vào vòng lao lý ngục tù.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "30": {
    "id": 30,
    "code": "101101",
    "name": "Thuần Ly",
    "alias": "Ly Vi Hỏa",
    "chinese": "離",
    "pinyin": "Lí",
    "short_meaning": "Sáng chói nương tựa, ngọn lửa văn minh giữ đạo trung chính",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 8.6,
    "score": 8.6,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "離：利貞，亨。畜牝牛，吉。",
      "am_han_viet": "Ly: Lợi trinh, hanh. Súc tẫn ngưu, cát.",
      "dich_nghia": "Quẻ Ly có lợi cho sự bền vững chính trực, hanh thông. Nuôi dưỡng loài bò cái hiền lành nhu thuận thì tốt lành.",
      "thoan_truyen": "Thoán viết: Ly, lệ dã. Nhật nguyệt lệ hồ thiên, bách cốc thảo mộc lệ hồ thổ. Trùng minh dĩ lệ hồ chính, nãi hóa thành thiên hạ. Nhu lệ hồ trung chính, cố hanh, thị dĩ súc tẫn ngưu cát dã."
    },
    "thuan_tu": "Quẻ Ly có lợi cho sự bền vững chính trực, hanh thông. Nuôi dưỡng loài bò cái hiền lành nhu thuận thì tốt lành.",
    "thuan_truyen": "Thoán viết: Ly, lệ dã. Nhật nguyệt lệ hồ thiên, bách cốc thảo mộc lệ hồ thổ. Trùng minh dĩ lệ hồ chính, nãi hóa thành thiên hạ. Nhu lệ hồ trung chính, cố hanh, thị dĩ súc tẫn ngưu cát dã.",
    "dai_tuong": "Tượng viết: Minh lưỡng tác, ly, đại nhân dĩ kế minh chiếu vu tứ phương. (Ánh sáng ngọn lửa bừng lên hai lần tiếp nối nhau rực rỡ là quẻ Ly, bậc đại nhân noi theo đó mà kế thừa ánh sáng trí tuệ chiếu rọi soi tỏ khắp bốn phương).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Ly tượng trưng cho ánh sáng văn minh, trí tuệ rực rỡ và sự gắn kết nương tựa vào lẽ phải. Lửa tuy sáng nhưng cần có nhiên liệu và đạo nhu thuận trung chính nâng đỡ thì mới cháy sáng lâu bền.",
      "su_nghiep": "Sự nghiệp thăng hoa rực rỡ trong các lĩnh vực văn hóa, truyền thông, công nghệ năng lượng, giáo dục và nghiên cứu khoa học. Được xã hội tôn vinh và trọng vọng.",
      "tai_chinh": "Tài chính quang minh minh bạch, doanh thu tăng trưởng tốt từ các sản phẩm trí tuệ và công nghệ cao. Cần quản lý chi tiêu hợp lý, tránh sự bốc đồng xa hoa nhất thời.",
      "tinh_cam": "Tình cảm nồng nàn say đắm như ngọn lửa bừng cháy. Đôi bên cần rèn luyện tính nhu thuận nhường nhịn như đức của loài bò cái để giữ ngọn lửa ấm gia đình không bị thiêu rụi.",
      "thoi_van": "Cần chú ý giữ gìn đôi mắt, điều hòa huyết áp và tim mạch, tránh nóng trong người. Giữ tâm trí thanh tịnh giúp duy trì nguồn năng lượng sáng tạo dồi dào."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Ly tượng trưng cho ánh sáng văn minh, trí tuệ rực rỡ và sự gắn kết nương tựa vào lẽ phải. Lửa tuy sáng nhưng cần có nhiên liệu và đạo nhu thuận trung chính nâng đỡ thì mới cháy sáng lâu bền.",
      "su_nghiep": "Sự nghiệp thăng hoa rực rỡ trong các lĩnh vực văn hóa, truyền thông, công nghệ năng lượng, giáo dục và nghiên cứu khoa học. Được xã hội tôn vinh và trọng vọng.",
      "tai_chinh": "Tài chính quang minh minh bạch, doanh thu tăng trưởng tốt từ các sản phẩm trí tuệ và công nghệ cao. Cần quản lý chi tiêu hợp lý, tránh sự bốc đồng xa hoa nhất thời.",
      "tinh_cam": "Tình cảm nồng nàn say đắm như ngọn lửa bừng cháy. Đôi bên cần rèn luyện tính nhu thuận nhường nhịn như đức của loài bò cái để giữ ngọn lửa ấm gia đình không bị thiêu rụi.",
      "thoi_van": "Cần chú ý giữ gìn đôi mắt, điều hòa huyết áp và tim mạch, tránh nóng trong người. Giữ tâm trí thanh tịnh giúp duy trì nguồn năng lượng sáng tạo dồi dào."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：履錯然，敬之無咎。",
        "am_han_viet": "Sơ Cửu: Lý thác nhiên, kính chi vô cữu.",
        "dich_nghia": "Bước chân đi đan xen bỡ ngỡ lúc ban đầu, biết giữ lòng cung kính thận trọng thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Lý thác chi kính, dĩ tị cữu dã.",
        "luan_giai": "Mới bước chân vào việc tìm kiếm ánh sáng chân lý, ban đầu còn nhiều bỡ ngỡ đan xen. Biết giữ thái độ khiêm cẩn kính trọng học hỏi thì tránh được sai sót.",
        "loi_khuyen": "Giữ thái độ cẩn trọng và khiêm cung khi tiếp cận công việc hoặc môi trường mới, sự kính nghiệp sẽ giúp bạn vững bước.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：黃離，元吉。",
        "am_han_viet": "Lục Nhị: Hoàng ly, nguyên cát.",
        "dich_nghia": "Ngọn lửa vàng trung chính rực rỡ của đất mẹ, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Hoàng ly nguyên cát, đắc trung đạo dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, ánh sáng màu vàng biểu trưng cho đức trung dung sáng suốt, văn đức ôn hòa rực rỡ soi sáng cho muôn người, đại phúc đại cát.",
        "loi_khuyen": "Giữ vững tinh thần trung đạo ôn hòa trong mọi quyết định, sự sáng suốt và đức độ công minh sẽ đem lại thành công viên mãn nhất.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：日昃之離，不鼓缶而歌，則大耋之嗟，凶。",
        "am_han_viet": "Cửu Tam: Nhật trắc chi ly, bất cổ phẫu nhi ca, tắc đại điệt chi ta, hung.",
        "dich_nghia": "Ánh mặt trời buổi chiều tà sắp lặn, nếu không biết gõ vò sành mà vui ca tận hưởng đời, thì sẽ phải than thở buồn bã lúc tuổi già bóng xế, hung hiểm.",
        "tieu_tuong": "Tượng viết: Nhật trắc chi ly, hà khả cửu dã.",
        "luan_giai": "Ở điểm chuyển giao giữa ngày và đêm, tuổi xế chiều của một thời kỳ. Người sáng suốt biết thuận theo lẽ tuần hoàn an nhiên vui vẻ, kẻ bi quan thở vắn than dài tự làm khổ mình.",
        "loi_khuyen": "Học cách chấp nhận quy luật thịnh suy tự nhiên của cuộc đời, giữ tâm thế lạc quan yêu đời trong mọi giai đoạn của cuộc sống.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：突如其來如，焚如，死如，棄如。",
        "am_han_viet": "Cửu Tứ: Đột như kỳ lai như, phần như, tử như, khí như.",
        "dich_nghia": "Ngọn lửa hung hãn bùng lên đột ngột như thiêu đốt thiêu cháy mọi vật, chết chóc tàn lụi, bị mọi người ruồng bỏ.",
        "tieu_tuong": "Tượng viết: Đột như kỳ lai như, vô sở dung dã.",
        "luan_giai": "Cương cường nóng nảy quá độ bốc hỏa dữ dội, hiếu thắng tranh giành quyền lực như lửa thiêu đốt rừng rậm, nhanh chóng bùng lên rồi nhanh chóng lụi tàn bị ruồng bỏ.",
        "loi_khuyen": "Kiểm soát triệt để tính nóng nảy và tham vọng bốc đồng, không nên dùng bạo lực hay thủ đoạn khốc liệt kẻo tự thiêu rụi tương lai.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：出涕沱若，戚嗟若，吉。",
        "am_han_viet": "Lục Ngũ: Xuất thế đà nhược, thích ta nhược, cát.",
        "dich_nghia": "Nước mắt tuôn rơi ràn rụa, than thở lo âu cho đại cuộc, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, ly vương công dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, biết lo trước cái lo của thiên hạ, thương xót nỗi đau của muôn dân. Tấm lòng từ bi ưu quốc ưu dân hóa giải được mọi hiểm họa.",
        "loi_khuyen": "Luôn đồng cảm với nỗi vất vả của cấp dưới và nhân dân, tấm lòng nhân ái chân thành sẽ giúp người lãnh đạo vượt qua mọi thử thách.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：王用出征，用嘉折首，獲匪其醜，無咎。",
        "am_han_viet": "Thượng Cửu: Vương dụng xuất chinh, dụng gia chiết thủ, hoạch phỉ kỳ xú, vô cữu.",
        "dich_nghia": "Nhà vua đem quân xuất chinh dẹp loạn, chém đầu kẻ cầm đầu đầu sỏ ngoan cố, tha bổng cho những kẻ bị ép buộc đi theo, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Vương dụng xuất chinh, dĩ chính bang dã.",
        "luan_giai": "Dùng ánh sáng công lý trừng phạt kẻ đầu sỏ làm điều ác nhưng bao dung khoan hồng cho người lầm lỡ. Sáng suốt phân minh thấu tình đạt lý, lập lại trật tự thái bình.",
        "loi_khuyen": "Xử lý nghiêm khắc kẻ chủ mưu phá hoại nhưng khoan dung độ lượng với những người lỡ bước theo đuôi, đem lại sự ổn định và nhân văn cho tổ chức.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：履錯然，敬之無咎。",
        "am_han_viet": "Sơ Cửu: Lý thác nhiên, kính chi vô cữu.",
        "dich_nghia": "Bước chân đi đan xen bỡ ngỡ lúc ban đầu, biết giữ lòng cung kính thận trọng thì không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Lý thác chi kính, dĩ tị cữu dã.",
        "luan_giai": "Mới bước chân vào việc tìm kiếm ánh sáng chân lý, ban đầu còn nhiều bỡ ngỡ đan xen. Biết giữ thái độ khiêm cẩn kính trọng học hỏi thì tránh được sai sót.",
        "loi_khuyen": "Giữ thái độ cẩn trọng và khiêm cung khi tiếp cận công việc hoặc môi trường mới, sự kính nghiệp sẽ giúp bạn vững bước.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：黃離，元吉。",
        "am_han_viet": "Lục Nhị: Hoàng ly, nguyên cát.",
        "dich_nghia": "Ngọn lửa vàng trung chính rực rỡ của đất mẹ, được điều lành lớn nhất.",
        "tieu_tuong": "Tượng viết: Hoàng ly nguyên cát, đắc trung đạo dã.",
        "luan_giai": "Đắc trung đắc chính ở nội quái, ánh sáng màu vàng biểu trưng cho đức trung dung sáng suốt, văn đức ôn hòa rực rỡ soi sáng cho muôn người, đại phúc đại cát.",
        "loi_khuyen": "Giữ vững tinh thần trung đạo ôn hòa trong mọi quyết định, sự sáng suốt và đức độ công minh sẽ đem lại thành công viên mãn nhất.",
        "cat_hung": "Thượng Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：日昃之離，不鼓缶而歌，則大耋之嗟，凶。",
        "am_han_viet": "Cửu Tam: Nhật trắc chi ly, bất cổ phẫu nhi ca, tắc đại điệt chi ta, hung.",
        "dich_nghia": "Ánh mặt trời buổi chiều tà sắp lặn, nếu không biết gõ vò sành mà vui ca tận hưởng đời, thì sẽ phải than thở buồn bã lúc tuổi già bóng xế, hung hiểm.",
        "tieu_tuong": "Tượng viết: Nhật trắc chi ly, hà khả cửu dã.",
        "luan_giai": "Ở điểm chuyển giao giữa ngày và đêm, tuổi xế chiều của một thời kỳ. Người sáng suốt biết thuận theo lẽ tuần hoàn an nhiên vui vẻ, kẻ bi quan thở vắn than dài tự làm khổ mình.",
        "loi_khuyen": "Học cách chấp nhận quy luật thịnh suy tự nhiên của cuộc đời, giữ tâm thế lạc quan yêu đời trong mọi giai đoạn của cuộc sống.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：突如其來如，焚如，死如，棄如。",
        "am_han_viet": "Cửu Tứ: Đột như kỳ lai như, phần như, tử như, khí như.",
        "dich_nghia": "Ngọn lửa hung hãn bùng lên đột ngột như thiêu đốt thiêu cháy mọi vật, chết chóc tàn lụi, bị mọi người ruồng bỏ.",
        "tieu_tuong": "Tượng viết: Đột như kỳ lai như, vô sở dung dã.",
        "luan_giai": "Cương cường nóng nảy quá độ bốc hỏa dữ dội, hiếu thắng tranh giành quyền lực như lửa thiêu đốt rừng rậm, nhanh chóng bùng lên rồi nhanh chóng lụi tàn bị ruồng bỏ.",
        "loi_khuyen": "Kiểm soát triệt để tính nóng nảy và tham vọng bốc đồng, không nên dùng bạo lực hay thủ đoạn khốc liệt kẻo tự thiêu rụi tương lai.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：出涕沱若，戚嗟若，吉。",
        "am_han_viet": "Lục Ngũ: Xuất thế đà nhược, thích ta nhược, cát.",
        "dich_nghia": "Nước mắt tuôn rơi ràn rụa, than thở lo âu cho đại cuộc, rốt cuộc tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, ly vương công dã.",
        "luan_giai": "Ở ngôi vị tôn quý nhu thuận đắc trung, biết lo trước cái lo của thiên hạ, thương xót nỗi đau của muôn dân. Tấm lòng từ bi ưu quốc ưu dân hóa giải được mọi hiểm họa.",
        "loi_khuyen": "Luôn đồng cảm với nỗi vất vả của cấp dưới và nhân dân, tấm lòng nhân ái chân thành sẽ giúp người lãnh đạo vượt qua mọi thử thách.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：王用出征，用嘉折首，獲匪其醜，無咎。",
        "am_han_viet": "Thượng Cửu: Vương dụng xuất chinh, dụng gia chiết thủ, hoạch phỉ kỳ xú, vô cữu.",
        "dich_nghia": "Nhà vua đem quân xuất chinh dẹp loạn, chém đầu kẻ cầm đầu đầu sỏ ngoan cố, tha bổng cho những kẻ bị ép buộc đi theo, không có lỗi lầm.",
        "tieu_tuong": "Tượng viết: Vương dụng xuất chinh, dĩ chính bang dã.",
        "luan_giai": "Dùng ánh sáng công lý trừng phạt kẻ đầu sỏ làm điều ác nhưng bao dung khoan hồng cho người lầm lỡ. Sáng suốt phân minh thấu tình đạt lý, lập lại trật tự thái bình.",
        "loi_khuyen": "Xử lý nghiêm khắc kẻ chủ mưu phá hoại nhưng khoan dung độ lượng với những người lỡ bước theo đuôi, đem lại sự ổn định và nhân văn cho tổ chức.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "31": {
    "id": 31,
    "code": "001110",
    "name": "Trạch Sơn Hàm",
    "alias": "Trạch Sơn Hàm",
    "chinese": "咸",
    "pinyin": "Xián",
    "short_meaning": "Giao cảm tự nhiên, lòng thành kết giao hôn nhân hạnh phúc",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 9.6,
    "score": 9.6,
    "cat_hung": "Thượng Cát",
    "thoan_tu": {
      "han": "咸：亨，利貞。取女吉。",
      "am_han_viet": "Hàm: Hanh, lợi trinh. Thủ nữ cát.",
      "dich_nghia": "Quẻ Hàm hanh thông, có lợi cho sự bền vững chính trực. Cưới gả phụ nữ kết duyên hôn nhân thì tốt lành lớn.",
      "thoan_truyen": "Thoán viết: Hàm, cảm dã. Nhu thượng nhi cương hạ, nhị khí cảm ứng dĩ tương dữ, chỉ nhi duyệt, nam hạ nữ, thị dĩ hanh lợi trinh thủ nữ cát dã. Thiên địa cảm nhi vạn vật hóa sinh, thánh nhân cảm nhân tâm nhi thiên hạ hòa bình. Quan kỳ sở cảm nhi thiên địa vạn vật chi tình khả kiến hĩ."
    },
    "thuan_tu": "Quẻ Hàm hanh thông, có lợi cho sự bền vững chính trực. Cưới gả phụ nữ kết duyên hôn nhân thì tốt lành lớn.",
    "thuan_truyen": "Thoán viết: Hàm, cảm dã. Nhu thượng nhi cương hạ, nhị khí cảm ứng dĩ tương dữ, chỉ nhi duyệt, nam hạ nữ, thị dĩ hanh lợi trinh thủ nữ cát dã. Thiên địa cảm nhi vạn vật hóa sinh, thánh nhân cảm nhân tâm nhi thiên hạ hòa bình. Quan kỳ sở cảm nhi thiên địa vạn vật chi tình khả kiến hĩ.",
    "dai_tuong": "Tượng viết: Sơn thượng hữu trạch, hàm, quân tử dĩ hư thụ nhân. (Trên đỉnh núi cao có đầm nước sâu nuôi dưỡng nhau là quẻ Hàm, người quân tử noi theo đó mà giữ lòng hư tĩnh trống rỗng để đón nhận người hiền tài).",
    "ung_dung": {
      "tong_quat": "Thời vận giao cảm tự nhiên xuất phát từ đáy lòng chân thật, không gượng ép toan tính, như tình yêu đôi lứa đơm hoa kết trái. Lấy lòng thành cảm hóa nhân tâm, vạn sự hanh thông.",
      "su_nghiep": "Hợp tác kinh doanh diễn ra suôn sẻ nhờ sự đồng điệu về quan điểm và giá trị sống. Dễ dàng thuyết phục khách hàng và đối tác bằng sự chân thành cởi mở.",
      "tai_chinh": "Tài chính lưu thông thuận lợi, ký kết các hợp đồng thương mại lớn trong sự đồng thuận vui vẻ của đôi bên. Nguồn thu nhập dồi dào từ các dự án cộng tác chung.",
      "tinh_cam": "Quẻ đại cát cho tình yêu và hôn nhân đại sự. Tình cảm đôi lứa thăng hoa, tâm đầu ý hợp, sớm tiến tới hôn nhân hạnh phúc viên mãn trăm năm gắn kết.",
      "thoi_van": "Tâm hồn phơi phới lạc quan, khí huyết lưu thông điều hòa, diện mạo rạng rỡ tươi vui. Thể chất khỏe khoắn tràn đầy nhựa sống."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận giao cảm tự nhiên xuất phát từ đáy lòng chân thật, không gượng ép toan tính, như tình yêu đôi lứa đơm hoa kết trái. Lấy lòng thành cảm hóa nhân tâm, vạn sự hanh thông.",
      "su_nghiep": "Hợp tác kinh doanh diễn ra suôn sẻ nhờ sự đồng điệu về quan điểm và giá trị sống. Dễ dàng thuyết phục khách hàng và đối tác bằng sự chân thành cởi mở.",
      "tai_chinh": "Tài chính lưu thông thuận lợi, ký kết các hợp đồng thương mại lớn trong sự đồng thuận vui vẻ của đôi bên. Nguồn thu nhập dồi dào từ các dự án cộng tác chung.",
      "tinh_cam": "Quẻ đại cát cho tình yêu và hôn nhân đại sự. Tình cảm đôi lứa thăng hoa, tâm đầu ý hợp, sớm tiến tới hôn nhân hạnh phúc viên mãn trăm năm gắn kết.",
      "thoi_van": "Tâm hồn phơi phới lạc quan, khí huyết lưu thông điều hòa, diện mạo rạng rỡ tươi vui. Thể chất khỏe khoắn tràn đầy nhựa sống."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：咸其拇。",
        "am_han_viet": "Sơ Lục: Hàm kỳ mẫu.",
        "dich_nghia": "Cảm động rung động mới chỉ ở ngón chân cái bên ngoài.",
        "tieu_tuong": "Tượng viết: Hàm kỳ mẫu, chí tại ngoại dã.",
        "luan_giai": "Sự rung động ban đầu mới chớm ở nơi thấp nhất, ý muốn hướng ngoại nhưng chưa hành động cụ thể, giữ lòng trong sáng chưa có gì sai lầm.",
        "loi_khuyen": "Khi mới chớm có cảm tình hoặc ý tưởng mới, hãy quan sát lắng nghe thêm, chưa nên vội vã đưa ra quyết định hành động ngay.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：咸其腓，凶，居吉。",
        "am_han_viet": "Lục Nhị: Hàm kỳ phì, hung, cư cát.",
        "dich_nghia": "Cảm động rung động ở bắp chân, nếu hấp tấp manh động chạy theo người khác thì gặp hung, an lòng ở yên giữ đạo chính thì tốt lành.",
        "tieu_tuong": "Tượng viết: Tuy hung cư cát, thuận bất hại dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, bắp chân cử động theo chân, nếu vội vã chạy theo cảm xúc nhất thời sẽ chuốc lấy rắc rối. Giữ mình an tĩnh thì tốt đẹp.",
        "loi_khuyen": "Kiềm chế cảm xúc bốc đồng nhất thời, giữ sự bình tĩnh và lập trường vững vàng, không chạy theo phong trào mù quáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：咸其股，執其隨，往吝。",
        "am_han_viet": "Cửu Tam: Hàm kỳ cổ, chấp kỳ tùy, vãng lận.",
        "dich_nghia": "Cảm động rung động ở bắp đùi, chỉ biết đi theo sự thúc đẩy của người khác mà không có chủ kiến, nếu cứ tiến tới ắt gặp điều ân hận đáng tiếc.",
        "tieu_tuong": "Tượng viết: Hàm kỳ cổ, diệc bất xử dã. Chí tại tùy nhân, sở chấp hạ dã.",
        "luan_giai": "Ở vị trí chót quẻ Cấn chỉ biết cử động chạy theo người ngoài, thiếu bản lĩnh tự chủ, dễ bị người khác thao túng cảm xúc chuốc lấy thất bại.",
        "loi_khuyen": "Giữ vững sự độc lập tự chủ trong suy nghĩ và hành động, không để người khác chi phối cảm xúc và quyết định của cuộc đời mình.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉，悔亡。憧憧往來，朋從爾思。",
        "am_han_viet": "Cửu Tứ: Trinh cát, hối vong. Sung sung vãng lai, bằng tòng nhĩ tư.",
        "dich_nghia": "Giữ đạo chính bền thì tốt lành, hối hận tiêu tan. Nhưng nếu tâm trí cứ bồn chồn qua lại toan tính hẹp hòi thì chỉ có bạn bè bè phái hẹp hòi đi theo suy nghĩ của mình mà thôi.",
        "tieu_tuong": "Tượng viết: Trinh cát hối vong, vị cảm hại dã. Sung sung vãng lai, vị quang đại dã.",
        "luan_giai": "Ở vị trí trái tim của quẻ Hàm, cảm hóa nhân tâm bằng sự vô tư quang minh chính đại thì cảm hóa được cả thiên hạ; nếu dùng toan tính vụ lợi thì chỉ thu hút được kẻ hẹp hòi.",
        "loi_khuyen": "Mở rộng tấm lòng chân thành và vô tư để cảm hóa mọi người xung quanh, tránh những toan tính nhỏ nhen vụn vặt.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：咸其晦，無悔。",
        "am_han_viet": "Cửu Ngũ: Hàm kỳ hối, vô hối.",
        "dich_nghia": "Cảm động rung động ở phần thịt dày nơi sống lưng, kiên định vững chãi không bị ngoại cảnh làm dao động, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Hàm kỳ hối, chí mạt dã.",
        "luan_giai": "Ngôi chí tôn trung chính, cảm ứng bằng sự điềm đạm trầm tĩnh nơi sống lưng vững chãi, không xốc nổi bề ngoài, đức độ thâm sâu khiến lòng người quy phục vững bền.",
        "loi_khuyen": "Giữ phong thái điềm đạm trầm tĩnh của người lãnh đạo, dùng sự vững chãi và đức độ sâu dày để tạo dựng niềm tin tuyệt đối nơi cấp dưới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：咸其輔，頰，舌。",
        "am_han_viet": "Thượng Lục: Hàm kỳ phụ, giáp, thiệt.",
        "dich_nghia": "Chỉ cảm động ở nơi má, hàm và đầu lưỡi bằng những lời nói đãi bôi đầu môi chót lưỡi.",
        "tieu_tuong": "Tượng viết: Hàm kỳ phụ giáp thiệt, đằng khẩu thuyết dã.",
        "luan_giai": "Ở tột cùng quẻ Đoài vui vẻ ăn nói, chỉ dùng lời lẽ ngọt ngào chót lưỡi đầu môi để mua chuộc tình cảm người khác mà không có tấm lòng chân thật, nông cạn hời hợt.",
        "loi_khuyen": "Tránh thói hứa hươu vượn đãi bôi ngoài miệng, hãy thể hiện tình cảm và trách nhiệm bằng những hành động thực tế chân thành.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：咸其拇。",
        "am_han_viet": "Sơ Lục: Hàm kỳ mẫu.",
        "dich_nghia": "Cảm động rung động mới chỉ ở ngón chân cái bên ngoài.",
        "tieu_tuong": "Tượng viết: Hàm kỳ mẫu, chí tại ngoại dã.",
        "luan_giai": "Sự rung động ban đầu mới chớm ở nơi thấp nhất, ý muốn hướng ngoại nhưng chưa hành động cụ thể, giữ lòng trong sáng chưa có gì sai lầm.",
        "loi_khuyen": "Khi mới chớm có cảm tình hoặc ý tưởng mới, hãy quan sát lắng nghe thêm, chưa nên vội vã đưa ra quyết định hành động ngay.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：咸其腓，凶，居吉。",
        "am_han_viet": "Lục Nhị: Hàm kỳ phì, hung, cư cát.",
        "dich_nghia": "Cảm động rung động ở bắp chân, nếu hấp tấp manh động chạy theo người khác thì gặp hung, an lòng ở yên giữ đạo chính thì tốt lành.",
        "tieu_tuong": "Tượng viết: Tuy hung cư cát, thuận bất hại dã.",
        "luan_giai": "Đắc trung nhu thuận ở nội quái, bắp chân cử động theo chân, nếu vội vã chạy theo cảm xúc nhất thời sẽ chuốc lấy rắc rối. Giữ mình an tĩnh thì tốt đẹp.",
        "loi_khuyen": "Kiềm chế cảm xúc bốc đồng nhất thời, giữ sự bình tĩnh và lập trường vững vàng, không chạy theo phong trào mù quáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：咸其股，執其隨，往吝。",
        "am_han_viet": "Cửu Tam: Hàm kỳ cổ, chấp kỳ tùy, vãng lận.",
        "dich_nghia": "Cảm động rung động ở bắp đùi, chỉ biết đi theo sự thúc đẩy của người khác mà không có chủ kiến, nếu cứ tiến tới ắt gặp điều ân hận đáng tiếc.",
        "tieu_tuong": "Tượng viết: Hàm kỳ cổ, diệc bất xử dã. Chí tại tùy nhân, sở chấp hạ dã.",
        "luan_giai": "Ở vị trí chót quẻ Cấn chỉ biết cử động chạy theo người ngoài, thiếu bản lĩnh tự chủ, dễ bị người khác thao túng cảm xúc chuốc lấy thất bại.",
        "loi_khuyen": "Giữ vững sự độc lập tự chủ trong suy nghĩ và hành động, không để người khác chi phối cảm xúc và quyết định của cuộc đời mình.",
        "cat_hung": "Lận"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉，悔亡。憧憧往來，朋從爾思。",
        "am_han_viet": "Cửu Tứ: Trinh cát, hối vong. Sung sung vãng lai, bằng tòng nhĩ tư.",
        "dich_nghia": "Giữ đạo chính bền thì tốt lành, hối hận tiêu tan. Nhưng nếu tâm trí cứ bồn chồn qua lại toan tính hẹp hòi thì chỉ có bạn bè bè phái hẹp hòi đi theo suy nghĩ của mình mà thôi.",
        "tieu_tuong": "Tượng viết: Trinh cát hối vong, vị cảm hại dã. Sung sung vãng lai, vị quang đại dã.",
        "luan_giai": "Ở vị trí trái tim của quẻ Hàm, cảm hóa nhân tâm bằng sự vô tư quang minh chính đại thì cảm hóa được cả thiên hạ; nếu dùng toan tính vụ lợi thì chỉ thu hút được kẻ hẹp hòi.",
        "loi_khuyen": "Mở rộng tấm lòng chân thành và vô tư để cảm hóa mọi người xung quanh, tránh những toan tính nhỏ nhen vụn vặt.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：咸其晦，無悔。",
        "am_han_viet": "Cửu Ngũ: Hàm kỳ hối, vô hối.",
        "dich_nghia": "Cảm động rung động ở phần thịt dày nơi sống lưng, kiên định vững chãi không bị ngoại cảnh làm dao động, không có gì phải ăn năn hối hận.",
        "tieu_tuong": "Tượng viết: Hàm kỳ hối, chí mạt dã.",
        "luan_giai": "Ngôi chí tôn trung chính, cảm ứng bằng sự điềm đạm trầm tĩnh nơi sống lưng vững chãi, không xốc nổi bề ngoài, đức độ thâm sâu khiến lòng người quy phục vững bền.",
        "loi_khuyen": "Giữ phong thái điềm đạm trầm tĩnh của người lãnh đạo, dùng sự vững chãi và đức độ sâu dày để tạo dựng niềm tin tuyệt đối nơi cấp dưới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：咸其輔，頰，舌。",
        "am_han_viet": "Thượng Lục: Hàm kỳ phụ, giáp, thiệt.",
        "dich_nghia": "Chỉ cảm động ở nơi má, hàm và đầu lưỡi bằng những lời nói đãi bôi đầu môi chót lưỡi.",
        "tieu_tuong": "Tượng viết: Hàm kỳ phụ giáp thiệt, đằng khẩu thuyết dã.",
        "luan_giai": "Ở tột cùng quẻ Đoài vui vẻ ăn nói, chỉ dùng lời lẽ ngọt ngào chót lưỡi đầu môi để mua chuộc tình cảm người khác mà không có tấm lòng chân thật, nông cạn hời hợt.",
        "loi_khuyen": "Tránh thói hứa hươu vượn đãi bôi ngoài miệng, hãy thể hiện tình cảm và trách nhiệm bằng những hành động thực tế chân thành.",
        "cat_hung": "Bình"
      }
    ]
  },
  "32": {
    "id": 32,
    "code": "011100",
    "name": "Lôi Phong Hằng",
    "alias": "Lôi Phong Hằng",
    "chinese": "恆",
    "pinyin": "Héng",
    "short_meaning": "Bền vững lâu dài, giữ đạo trường cửu thủy chung son sắt",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.8,
    "score": 8.8,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "恆：亨，無咎，利貞。利有攸往。",
      "am_han_viet": "Hằng: Hanh, vô cữu, lợi trinh. Lợi hữu du vãng.",
      "dich_nghia": "Quẻ Hằng hanh thông, không có lỗi lầm, có lợi cho sự bền vững chính trực. Có lợi cho việc kiên trì tiến hành công việc dài lâu.",
      "thoan_truyen": "Thoán viết: Hằng, cửu dã. Cương thượng nhi nhu hạ, lôi phong tương dữ, tốn nhi động, cương nhu giai ứng, hằng. Hằng hanh vô cữu lợi trinh, cửu vu kỳ đạo dã. Thiên địa chi đạo hằng cửu nhi bất dĩ dã. Lợi hữu du vãng, chung tắc hữu thủy dã. Nhật nguyệt đắc thiên nhi năng cửu chiếu, tứ thời biến hóa nhi năng cửu thành, thánh nhân cửu vu kỳ đạo nhi thiên hạ hóa thành. Quan kỳ sở hằng nhi thiên địa vạn vật chi tình khả kiến hĩ."
    },
    "thuan_tu": "Quẻ Hằng hanh thông, không có lỗi lầm, có lợi cho sự bền vững chính trực. Có lợi cho việc kiên trì tiến hành công việc dài lâu.",
    "thuan_truyen": "Thoán viết: Hằng, cửu dã. Cương thượng nhi nhu hạ, lôi phong tương dữ, tốn nhi động, cương nhu giai ứng, hằng. Hằng hanh vô cữu lợi trinh, cửu vu kỳ đạo dã. Thiên địa chi đạo hằng cửu nhi bất dĩ dã. Lợi hữu du vãng, chung tắc hữu thủy dã. Nhật nguyệt đắc thiên nhi năng cửu chiếu, tứ thời biến hóa nhi năng cửu thành, thánh nhân cửu vu kỳ đạo nhi thiên hạ hóa thành. Quan kỳ sở hằng nhi thiên địa vạn vật chi tình khả kiến hĩ.",
    "dai_tuong": "Tượng viết: Lôi phong hằng, quân tử dĩ lập bất dịch phương. (Sấm và gió cùng nương tựa nhau vận hành muôn đời là quẻ Hằng, người quân tử noi theo đó mà đứng vững không bao giờ thay đổi phương hướng lý tưởng).",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Hằng tượng trưng cho sự kiên trì, thủy chung và tính bền vững lâu dài của quy luật trời đất. Cần kiên định với mục tiêu đã chọn, không đứng núi này trông núi nọ, tích lũy bền bỉ ắt gặt hái thành tựu vĩ đại.",
      "su_nghiep": "Sự nghiệp phát triển vững chắc theo chiến lược dài hạn. Kiên định theo đuổi sứ mệnh cốt lõi của doanh nghiệp, không bị dao động trước những cám dỗ lợi nhuận ngắn hạn.",
      "tai_chinh": "Chiến lược đầu tư giá trị dài hạn đem lại nguồn lợi nhuận ổn định và an toàn. Tích lũy tài sản bền vững theo thời gian, tránh xa các bẫy đầu cơ lướt sóng.",
      "tinh_cam": "Đạo vợ chồng thủy chung son sắt nghĩa tình trọn vẹn, đầu bạc răng long. Gia đình êm ấm bền chặt, cùng nhau vượt qua mọi thăng trầm của cuộc đời.",
      "thoi_van": "Duy trì thói quen sinh hoạt và tập luyện thể thao lành mạnh một cách đều đặn mỗi ngày. Sức khỏe dẻo dai trường thọ, tinh thần an nhiên vững chãi."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Hằng tượng trưng cho sự kiên trì, thủy chung và tính bền vững lâu dài của quy luật trời đất. Cần kiên định với mục tiêu đã chọn, không đứng núi này trông núi nọ, tích lũy bền bỉ ắt gặt hái thành tựu vĩ đại.",
      "su_nghiep": "Sự nghiệp phát triển vững chắc theo chiến lược dài hạn. Kiên định theo đuổi sứ mệnh cốt lõi của doanh nghiệp, không bị dao động trước những cám dỗ lợi nhuận ngắn hạn.",
      "tai_chinh": "Chiến lược đầu tư giá trị dài hạn đem lại nguồn lợi nhuận ổn định và an toàn. Tích lũy tài sản bền vững theo thời gian, tránh xa các bẫy đầu cơ lướt sóng.",
      "tinh_cam": "Đạo vợ chồng thủy chung son sắt nghĩa tình trọn vẹn, đầu bạc răng long. Gia đình êm ấm bền chặt, cùng nhau vượt qua mọi thăng trầm của cuộc đời.",
      "thoi_van": "Duy trì thói quen sinh hoạt và tập luyện thể thao lành mạnh một cách đều đặn mỗi ngày. Sức khỏe dẻo dai trường thọ, tinh thần an nhiên vững chãi."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：浚恆，貞凶，無攸利。",
        "am_han_viet": "Sơ Lục: Tuấn hằng, trinh hung, vô du lợi.",
        "dich_nghia": "Mới bắt đầu đã đòi hỏi sự bền vững quá sâu xa vội vã, dẫu giữ đạo chính cũng gặp hung, chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Tuấn hằng chi hung, thủy cầu thâm dã.",
        "luan_giai": "Mới bắt đầu mối quan hệ hoặc công việc mà đã đòi hỏi sự gắn kết tuyệt đối sâu xa ngay tức khắc, nóng vội hấp tấp làm hỏng việc lớn.",
        "loi_khuyen": "Để mọi sự phát triển tuần tự tự nhiên, không nên vội vã đòi hỏi cam kết lâu dài khi chưa có đủ thời gian thử thách và thấu hiểu.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：悔亡。",
        "am_han_viet": "Cửu Nhị: Hối vong.",
        "dich_nghia": "Mọi sự ăn năn hối hận đều tan biến hết.",
        "tieu_tuong": "Tượng viết: Cửu nhị hối vong, năng cửu trung dã.",
        "luan_giai": "Cương đắc trung ở nội quái, kiên trì giữ vững đạo trung dung lâu dài không dời đổi, chuyển hóa nguy khó thành bình an tốt đẹp.",
        "loi_khuyen": "Kiên trì thực hiện đạo trung dung điều độ trong công việc hàng ngày, sự kiên định bền bỉ sẽ xóa tan mọi lo âu phiền muộn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：不恆其德，或承之羞，貞吝。",
        "am_han_viet": "Cửu Tam: Bất hằng kỳ đức, hoặc thừa chi tu, trinh lận.",
        "dich_nghia": "Không giữ được phẩm đức bền vững thường hằng, ắt phải chuốc lấy sự hổ thẹn xấu hổ, dẫu giữ chính cũng đáng tiếc.",
        "tieu_tuong": "Tượng viết: Bất hằng kỳ đức, vô sở dung dã.",
        "luan_giai": "Tính tình thay đổi thất thường đứng núi này trông núi nọ, sớm nắng chiều mưa khiến người khác mất niềm tin, tự chuốc lấy nhục nhã ê chề.",
        "loi_khuyen": "Giữ vững chữ tín và sự nhất quán trong lời nói lẫn hành động, từ bỏ tính khí thất thường đứng núi này trông núi nọ.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：田無禽。",
        "am_han_viet": "Cửu Tứ: Điền vô cầm.",
        "dich_nghia": "Đi săn trên đồng ruộng mà chẳng săn được con muông thú nào.",
        "tieu_tuong": "Tượng viết: Cửu phi kỳ vị, an đắc cầm dã.",
        "luan_giai": "Ở không đúng vị trí, kiên trì sai chỗ sai phương pháp như đi săn ở nơi không có thú, dốc sức nhọc nhằn mà chẳng thu được kết quả gì.",
        "loi_khuyen": "Xem xét lại phương pháp và vị trí hành động của mình, nếu nhận thấy sai định hướng thì phải điều chỉnh ngay thay vì cố chấp mù quáng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：恆其德，貞，婦人吉，夫子凶。",
        "am_han_viet": "Lục Ngũ: Hằng kỳ đức, trinh, phụ nhân cát, phu tử hung.",
        "dich_nghia": "Giữ bền đức tính nhu thuận mềm mỏng của mình, giữ đạo chính bền, người đàn bà thì tốt lành, người đàn ông trượng phu thì hung.",
        "tieu_tuong": "Tượng viết: Phụ nhân trinh cát, tòng nhất nhi chung dã. Phu tử chế nghĩa, tòng phụ dĩ hung dã.",
        "luan_giai": "Nhu thuận một lòng tùng phục trọn đời là đức tốt của người phụ nữ trong gia đình, nhưng người trượng phu lãnh đạo phải biết tùy thời biến thông quyết đoán, nếu chỉ biết răm rắp nhu nhược thì hỏng việc lớn.",
        "loi_khuyen": "Biết linh hoạt biến thông trong vai trò lãnh đạo, kết hợp sự kiên định nguyên tắc với sự quyết đoán sáng tạo theo hoàn cảnh.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：振恆，凶。",
        "am_han_viet": "Thượng Lục: Chấn hằng, hung.",
        "dich_nghia": "Dao động rung chuyển bất an không giữ được sự bền vững, hung hiểm.",
        "tieu_tuong": "Tượng viết: Chấn hằng tại thượng, đại vô công dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Hằng nhưng tâm thần bấn loạn, nóng vội thay đổi liên tục, không lúc nào yên ổn định tĩnh, chuốc lấy đại bại thất bại hoàn toàn.",
        "loi_khuyen": "Giữ tâm trí tĩnh lặng an định, không nóng vội thay đổi xáo trộn hệ thống khi chưa cần thiết để bảo toàn sự ổn định bền vững.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：浚恆，貞凶，無攸利。",
        "am_han_viet": "Sơ Lục: Tuấn hằng, trinh hung, vô du lợi.",
        "dich_nghia": "Mới bắt đầu đã đòi hỏi sự bền vững quá sâu xa vội vã, dẫu giữ đạo chính cũng gặp hung, chẳng có ích lợi gì.",
        "tieu_tuong": "Tượng viết: Tuấn hằng chi hung, thủy cầu thâm dã.",
        "luan_giai": "Mới bắt đầu mối quan hệ hoặc công việc mà đã đòi hỏi sự gắn kết tuyệt đối sâu xa ngay tức khắc, nóng vội hấp tấp làm hỏng việc lớn.",
        "loi_khuyen": "Để mọi sự phát triển tuần tự tự nhiên, không nên vội vã đòi hỏi cam kết lâu dài khi chưa có đủ thời gian thử thách và thấu hiểu.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：悔亡。",
        "am_han_viet": "Cửu Nhị: Hối vong.",
        "dich_nghia": "Mọi sự ăn năn hối hận đều tan biến hết.",
        "tieu_tuong": "Tượng viết: Cửu nhị hối vong, năng cửu trung dã.",
        "luan_giai": "Cương đắc trung ở nội quái, kiên trì giữ vững đạo trung dung lâu dài không dời đổi, chuyển hóa nguy khó thành bình an tốt đẹp.",
        "loi_khuyen": "Kiên trì thực hiện đạo trung dung điều độ trong công việc hàng ngày, sự kiên định bền bỉ sẽ xóa tan mọi lo âu phiền muộn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：不恆其德，或承之羞，貞吝。",
        "am_han_viet": "Cửu Tam: Bất hằng kỳ đức, hoặc thừa chi tu, trinh lận.",
        "dich_nghia": "Không giữ được phẩm đức bền vững thường hằng, ắt phải chuốc lấy sự hổ thẹn xấu hổ, dẫu giữ chính cũng đáng tiếc.",
        "tieu_tuong": "Tượng viết: Bất hằng kỳ đức, vô sở dung dã.",
        "luan_giai": "Tính tình thay đổi thất thường đứng núi này trông núi nọ, sớm nắng chiều mưa khiến người khác mất niềm tin, tự chuốc lấy nhục nhã ê chề.",
        "loi_khuyen": "Giữ vững chữ tín và sự nhất quán trong lời nói lẫn hành động, từ bỏ tính khí thất thường đứng núi này trông núi nọ.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：田無禽。",
        "am_han_viet": "Cửu Tứ: Điền vô cầm.",
        "dich_nghia": "Đi săn trên đồng ruộng mà chẳng săn được con muông thú nào.",
        "tieu_tuong": "Tượng viết: Cửu phi kỳ vị, an đắc cầm dã.",
        "luan_giai": "Ở không đúng vị trí, kiên trì sai chỗ sai phương pháp như đi săn ở nơi không có thú, dốc sức nhọc nhằn mà chẳng thu được kết quả gì.",
        "loi_khuyen": "Xem xét lại phương pháp và vị trí hành động của mình, nếu nhận thấy sai định hướng thì phải điều chỉnh ngay thay vì cố chấp mù quáng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：恆其德，貞，婦人吉，夫子凶。",
        "am_han_viet": "Lục Ngũ: Hằng kỳ đức, trinh, phụ nhân cát, phu tử hung.",
        "dich_nghia": "Giữ bền đức tính nhu thuận mềm mỏng của mình, giữ đạo chính bền, người đàn bà thì tốt lành, người đàn ông trượng phu thì hung.",
        "tieu_tuong": "Tượng viết: Phụ nhân trinh cát, tòng nhất nhi chung dã. Phu tử chế nghĩa, tòng phụ dĩ hung dã.",
        "luan_giai": "Nhu thuận một lòng tùng phục trọn đời là đức tốt của người phụ nữ trong gia đình, nhưng người trượng phu lãnh đạo phải biết tùy thời biến thông quyết đoán, nếu chỉ biết răm rắp nhu nhược thì hỏng việc lớn.",
        "loi_khuyen": "Biết linh hoạt biến thông trong vai trò lãnh đạo, kết hợp sự kiên định nguyên tắc với sự quyết đoán sáng tạo theo hoàn cảnh.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：振恆，凶。",
        "am_han_viet": "Thượng Lục: Chấn hằng, hung.",
        "dich_nghia": "Dao động rung chuyển bất an không giữ được sự bền vững, hung hiểm.",
        "tieu_tuong": "Tượng viết: Chấn hằng tại thượng, đại vô công dã.",
        "luan_giai": "Ở đỉnh cao của quẻ Hằng nhưng tâm thần bấn loạn, nóng vội thay đổi liên tục, không lúc nào yên ổn định tĩnh, chuốc lấy đại bại thất bại hoàn toàn.",
        "loi_khuyen": "Giữ tâm trí tĩnh lặng an định, không nóng vội thay đổi xáo trộn hệ thống khi chưa cần thiết để bảo toàn sự ổn định bền vững.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "33": {
    "id": 33,
    "code": "001111",
    "name": "Thiên Sơn Độn",
    "alias": "Thiên Sơn Độn",
    "chinese": "遯",
    "pinyin": "Dùn",
    "short_meaning": "Lùi bước để bảo toàn lực lượng, tránh hiểm họa tiểu nhân",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 4.0,
    "score": 4.0,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "遯：亨，小利貞。",
      "am_han_viet": "Độn: Hanh, tiểu lợi trinh.",
      "dich_nghia": "Quẻ Độn: Hanh thông, làm việc nhỏ thì giữ chính bền có lợi.",
      "thoan_truyen": "Thoán viết: Độn hanh, độn nhi hanh dã. Cương đương vị nhi ứng, dữ thời hành dã. Tiểu lợi trinh, tẩm nhi trường dã. Độn chi thời nghĩa đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Độn: Hanh thông, làm việc nhỏ thì giữ chính bền có lợi.",
    "thuan_truyen": "Thoán viết: Độn hanh, độn nhi hanh dã. Cương đương vị nhi ứng, dữ thời hành dã. Tiểu lợi trinh, tẩm nhi trường dã. Độn chi thời nghĩa đại hĩ tai!",
    "dai_tuong": "Tượng viết: Thiên hạ hữu sơn, Độn. Quân tử dĩ viễn tiểu nhân, bất ố nhi nghiêm.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Độn chỉ sự thoái lui chiến lược khi hoàn cảnh bất lợi, tiểu nhân đang thắng thế. Cần biết ẩn nhẫn giữ mình, tránh đối đầu trực diện.",
      "su_nghiep": "Sự nghiệp gặp cản trở lớn do thời cuộc hoặc nội bộ ganh ghét. Tạm ngưng mở rộng quy mô, rút lui vào thế thủ để bảo toàn thực lực.",
      "tai_chinh": "Tài chính dễ thất thoát do thị trường đi xuống hoặc đối tác bội tín. Không đầu tư mạo hiểm, thắt chặt chi tiêu và dự trữ vốn liếng.",
      "tinh_cam": "Tình cảm có khoảng cách và bất đồng quan điểm. Cần giữ khoảng cách chừng mực, không tranh cãi gay gắt để tránh rạn nứt sâu sắc hơn.",
      "thoi_van": "Vận khí đang suy thoái, âm khí tăng dần lấn át dương khí. Tỉnh táo nhường nhịn, lùi một bước biển rộng trời cao, chờ đợi cơ hội mới."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Độn chỉ sự thoái lui chiến lược khi hoàn cảnh bất lợi, tiểu nhân đang thắng thế. Cần biết ẩn nhẫn giữ mình, tránh đối đầu trực diện.",
      "su_nghiep": "Sự nghiệp gặp cản trở lớn do thời cuộc hoặc nội bộ ganh ghét. Tạm ngưng mở rộng quy mô, rút lui vào thế thủ để bảo toàn thực lực.",
      "tai_chinh": "Tài chính dễ thất thoát do thị trường đi xuống hoặc đối tác bội tín. Không đầu tư mạo hiểm, thắt chặt chi tiêu và dự trữ vốn liếng.",
      "tinh_cam": "Tình cảm có khoảng cách và bất đồng quan điểm. Cần giữ khoảng cách chừng mực, không tranh cãi gay gắt để tránh rạn nứt sâu sắc hơn.",
      "thoi_van": "Vận khí đang suy thoái, âm khí tăng dần lấn át dương khí. Tỉnh táo nhường nhịn, lùi một bước biển rộng trời cao, chờ đợi cơ hội mới."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：遯尾，厲，勿用有攸往。",
        "am_han_viet": "Sơ Lục: Độn vĩ, lệ, vật dụng hữu du vãng.",
        "dich_nghia": "Sơ Lục: Rút lui ở đuôi chót, nguy hiểm, chớ có hành động tiến tới đâu.",
        "tieu_tuong": "Tượng viết: Độn vĩ chi lệ, nghĩa bất vãng dã.",
        "luan_giai": "Ở vị trí cuối cùng trong cuộc rút lui, nguy cơ bị tổn thương rất cao nếu manh động.",
        "loi_khuyen": "Hãy nằm yên bất động, không manh động chạy theo sau kẻ khác để tránh bị gánh chịu hậu quả đầu tiên.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：執之用黃牛之革，莫之勝說。",
        "am_han_viet": "Lục Nhị: Chấp chi dụng hoàng ngưu chi cách, mạc chi thắng thoát.",
        "dich_nghia": "Lục Nhị: Giữ chặt bằng da bò vàng, không gì tháo cởi nổi.",
        "tieu_tuong": "Tượng viết: Chấp chi hoàng ngưu, cố chí dã.",
        "luan_giai": "Lục Nhị đắc trung đắc chính, giữ vững niềm tin và ý chí kiên định không gì lay chuyển.",
        "loi_khuyen": "Giữ chặt nguyên tắc đạo đức và cam kết trung tín, không dao động trước cám dỗ ngoại cảnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：係遯，有疾厲，畜臣妾吉。",
        "am_han_viet": "Cửu Tam: Hệ độn, hữu tật lệ, súc thần thiếp cát.",
        "dich_nghia": "Cửu Tam: Bị ràng buộc vướng víu khi rút lui, có bệnh tật nguy hại, chỉ tốt cho việc nuôi dưỡng tôi tớ.",
        "tieu_tuong": "Tượng viết: Hệ độn chi lệ, hữu tật bế dã. Súc thần thiếp cát, bất khả đại sự dã.",
        "luan_giai": "Muốn rút lui nhưng bị tình cảm hay lợi ích vụn vặt níu kéo, khó làm nên nghiệp lớn.",
        "loi_khuyen": "Dứt khoát cắt bỏ những vướng bận tình cảm cá nhân và lợi ích nhỏ nhen để giữ toàn mạng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：好遯，君子吉，小人否。",
        "am_han_viet": "Cửu Tứ: Hảo độn, quân tử cát, tiểu nhân bĩ.",
        "dich_nghia": "Cửu Tứ: Rút lui một cách thỏa đáng theo sở thích, người quân tử thì tốt, kẻ tiểu nhân thì bế tắc.",
        "tieu_tuong": "Tượng viết: Quân tử hảo độn, tiểu nhân phủ dã.",
        "luan_giai": "Người quân tử biết buông bỏ đúng lúc, không tiếc nuối hư danh bổng lộc nên thanh thản rút êm.",
        "loi_khuyen": "Chủ động rời khỏi vị trí quyền lực khi thời thế đổi thay, giữ cốt cách thanh cao để tâm an định.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：嘉遯，貞吉。",
        "am_han_viet": "Cửu Ngũ: Gia độn, trinh cát.",
        "dich_nghia": "Cửu Ngũ: Rút lui một cách tốt đẹp, giữ vững chính đạo thì tốt lành.",
        "tieu_tuong": "Tượng viết: Gia độn trinh cát, dĩ chính chí dã.",
        "luan_giai": "Cửu Ngũ ở ngôi chí tôn, rút lui đúng thời điểm với phong thái đĩnh đạc và sáng suốt.",
        "loi_khuyen": "Rút lui trong danh dự và trật tự, trao lại quyền hạn cho thế hệ sau một cách êm đẹp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：肥遯，無不利。",
        "am_han_viet": "Thượng Cửu: Phì độn, vô bất lợi.",
        "dich_nghia": "Thượng Cửu: Rút lui thong dong tự tại, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Phì độn, vô bất lợi, vô sở nghi dã.",
        "luan_giai": "Hoàn toàn thoát khỏi trần tục, ung dung tự tại như mây bay hạc lánh, phước lộc vô cùng.",
        "loi_khuyen": "Tận hưởng cuộc sống an nhàn, dứt hết mọi mưu cầu tranh đoạt ngoài đời để dưỡng tính tu thân.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：遯尾，厲，勿用有攸往。",
        "am_han_viet": "Sơ Lục: Độn vĩ, lệ, vật dụng hữu du vãng.",
        "dich_nghia": "Sơ Lục: Rút lui ở đuôi chót, nguy hiểm, chớ có hành động tiến tới đâu.",
        "tieu_tuong": "Tượng viết: Độn vĩ chi lệ, nghĩa bất vãng dã.",
        "luan_giai": "Ở vị trí cuối cùng trong cuộc rút lui, nguy cơ bị tổn thương rất cao nếu manh động.",
        "loi_khuyen": "Hãy nằm yên bất động, không manh động chạy theo sau kẻ khác để tránh bị gánh chịu hậu quả đầu tiên.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：執之用黃牛之革，莫之勝說。",
        "am_han_viet": "Lục Nhị: Chấp chi dụng hoàng ngưu chi cách, mạc chi thắng thoát.",
        "dich_nghia": "Lục Nhị: Giữ chặt bằng da bò vàng, không gì tháo cởi nổi.",
        "tieu_tuong": "Tượng viết: Chấp chi hoàng ngưu, cố chí dã.",
        "luan_giai": "Lục Nhị đắc trung đắc chính, giữ vững niềm tin và ý chí kiên định không gì lay chuyển.",
        "loi_khuyen": "Giữ chặt nguyên tắc đạo đức và cam kết trung tín, không dao động trước cám dỗ ngoại cảnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：係遯，有疾厲，畜臣妾吉。",
        "am_han_viet": "Cửu Tam: Hệ độn, hữu tật lệ, súc thần thiếp cát.",
        "dich_nghia": "Cửu Tam: Bị ràng buộc vướng víu khi rút lui, có bệnh tật nguy hại, chỉ tốt cho việc nuôi dưỡng tôi tớ.",
        "tieu_tuong": "Tượng viết: Hệ độn chi lệ, hữu tật bế dã. Súc thần thiếp cát, bất khả đại sự dã.",
        "luan_giai": "Muốn rút lui nhưng bị tình cảm hay lợi ích vụn vặt níu kéo, khó làm nên nghiệp lớn.",
        "loi_khuyen": "Dứt khoát cắt bỏ những vướng bận tình cảm cá nhân và lợi ích nhỏ nhen để giữ toàn mạng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：好遯，君子吉，小人否。",
        "am_han_viet": "Cửu Tứ: Hảo độn, quân tử cát, tiểu nhân bĩ.",
        "dich_nghia": "Cửu Tứ: Rút lui một cách thỏa đáng theo sở thích, người quân tử thì tốt, kẻ tiểu nhân thì bế tắc.",
        "tieu_tuong": "Tượng viết: Quân tử hảo độn, tiểu nhân phủ dã.",
        "luan_giai": "Người quân tử biết buông bỏ đúng lúc, không tiếc nuối hư danh bổng lộc nên thanh thản rút êm.",
        "loi_khuyen": "Chủ động rời khỏi vị trí quyền lực khi thời thế đổi thay, giữ cốt cách thanh cao để tâm an định.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：嘉遯，貞吉。",
        "am_han_viet": "Cửu Ngũ: Gia độn, trinh cát.",
        "dich_nghia": "Cửu Ngũ: Rút lui một cách tốt đẹp, giữ vững chính đạo thì tốt lành.",
        "tieu_tuong": "Tượng viết: Gia độn trinh cát, dĩ chính chí dã.",
        "luan_giai": "Cửu Ngũ ở ngôi chí tôn, rút lui đúng thời điểm với phong thái đĩnh đạc và sáng suốt.",
        "loi_khuyen": "Rút lui trong danh dự và trật tự, trao lại quyền hạn cho thế hệ sau một cách êm đẹp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：肥遯，無不利。",
        "am_han_viet": "Thượng Cửu: Phì độn, vô bất lợi.",
        "dich_nghia": "Thượng Cửu: Rút lui thong dong tự tại, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Phì độn, vô bất lợi, vô sở nghi dã.",
        "luan_giai": "Hoàn toàn thoát khỏi trần tục, ung dung tự tại như mây bay hạc lánh, phước lộc vô cùng.",
        "loi_khuyen": "Tận hưởng cuộc sống an nhàn, dứt hết mọi mưu cầu tranh đoạt ngoài đời để dưỡng tính tu thân.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "34": {
    "id": 34,
    "code": "111100",
    "name": "Lôi Thiên Đại Tráng",
    "alias": "Lôi Thiên Đại Tráng",
    "chinese": "大壯",
    "pinyin": "Dà Zhuàng",
    "short_meaning": "Thế lực lớn mạnh, cần lấy lễ nghi và chính đạo chế ngự sự hung hăng",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 7.8,
    "score": 7.8,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "大壯：利貞。",
      "am_han_viet": "Đại Tráng: Lợi trinh.",
      "dich_nghia": "Quẻ Đại Tráng: Giữ vững chính đạo thì có lợi.",
      "thoan_truyen": "Thoán viết: Đại Tráng, đại giả tráng dã. Cương dĩ động, cố tráng. Đại Tráng lợi trinh, đại giả chính dã. Chính đại nhi thiên địa chi tình khả kiến hĩ!"
    },
    "thuan_tu": "Quẻ Đại Tráng: Giữ vững chính đạo thì có lợi.",
    "thuan_truyen": "Thoán viết: Đại Tráng, đại giả tráng dã. Cương dĩ động, cố tráng. Đại Tráng lợi trinh, đại giả chính dã. Chính đại nhi thiên địa chi tình khả kiến hĩ!",
    "dai_tuong": "Tượng viết: Lôi tại thiên thượng, Đại Tráng. Quân tử dĩ phi lễ phất lý.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Đại Tráng biểu thị khí thế hừng hực, sức mạnh tăng vọt. Nguy cơ lớn nhất là ỷ mạnh làm liều, cậy thế lấn người dẫn đến tai họa.",
      "su_nghiep": "Công việc phát triển vượt bậc, uy tín gia tăng. Tuy nhiên phải hành xử đúng quy chuẩn kỷ cương, không được áp đặt quyền lực thô bạo.",
      "tai_chinh": "Tài chính dồi dào, cơ hội thu lợi nhuận lớn. Tránh phô trương khoe khoang hoặc đầu cơ quá mức kẻo vướng vào tranh chấp pháp lý.",
      "tinh_cam": "Tình cảm mãnh liệt nhưng dễ áp đảo đối phương. Cần lắng nghe, thấu hiểu và tôn trọng ý kiến của bạn đời để giữ hòa khí.",
      "thoi_van": "Vận khí cực thịnh, dương khí xung thiên. Cần lấy chữ Lễ làm trọng, dùng nhu cương dung hòa để duy trì phúc lộc lâu bền."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Đại Tráng biểu thị khí thế hừng hực, sức mạnh tăng vọt. Nguy cơ lớn nhất là ỷ mạnh làm liều, cậy thế lấn người dẫn đến tai họa.",
      "su_nghiep": "Công việc phát triển vượt bậc, uy tín gia tăng. Tuy nhiên phải hành xử đúng quy chuẩn kỷ cương, không được áp đặt quyền lực thô bạo.",
      "tai_chinh": "Tài chính dồi dào, cơ hội thu lợi nhuận lớn. Tránh phô trương khoe khoang hoặc đầu cơ quá mức kẻo vướng vào tranh chấp pháp lý.",
      "tinh_cam": "Tình cảm mãnh liệt nhưng dễ áp đảo đối phương. Cần lắng nghe, thấu hiểu và tôn trọng ý kiến của bạn đời để giữ hòa khí.",
      "thoi_van": "Vận khí cực thịnh, dương khí xung thiên. Cần lấy chữ Lễ làm trọng, dùng nhu cương dung hòa để duy trì phúc lộc lâu bền."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：壯于趾，征凶，有孚。",
        "am_han_viet": "Sơ Cửu: Tráng vu chỉ, chinh hung, hữu phu.",
        "dich_nghia": "Sơ Cửu: Mạnh ở ngón chân, vội tiến thì hung, điều đó chắc chắn.",
        "tieu_tuong": "Tượng viết: Tráng vu chỉ, kỳ phù cùng dã.",
        "luan_giai": "Mới ở bước đầu mà đã vội vàng thể hiện sức mạnh, thiếu chín chắn sẽ rước lấy thất bại cay đắng.",
        "loi_khuyen": "Kiềm chế tính hiếu thắng, chớ vội vàng bộc lộ sức mạnh khi nền tảng chưa thực sự vững chắc.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：貞吉。",
        "am_han_viet": "Cửu Nhị: Trinh cát.",
        "dich_nghia": "Cửu Nhị: Giữ đạo chính bền vững thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, dĩ trung dã.",
        "luan_giai": "Cửu Nhị đắc trung, biết dung hòa giữa sức mạnh và sự chừng mực, không thái quá.",
        "loi_khuyen": "Hành động có chừng mực, giữ vững đạo trung dung sẽ bảo đảm thành công bền vững.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：小人用壯，君子用罔，貞厲。羝羊觸藩，羸其角。",
        "am_han_viet": "Cửu Tam: Tiểu nhân dụng tráng, quân tử dụng võng, trinh lệ. Đê dương xúc phiên, luy kỳ giác.",
        "dich_nghia": "Cửu Tam: Tiểu nhân cậy sức mạnh, quân tử coi như không có gì, giữ chính cũng nguy hại. Dê đực húc giậu giẫm kẹt sừng.",
        "tieu_tuong": "Tượng viết: Tiểu nhân dụng tráng, quân tử võng dã.",
        "luan_giai": "Hung hăng dùng sức càn quét sẽ bị mắc kẹt tiến thoái lưỡng nan như dê húc bờ giậu kẹt sừng.",
        "loi_khuyen": "Tránh đối đầu trực diện một cách mù quáng, không dùng sức mạnh cơ bắp để phá rào cản pháp lý.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉悔亡，藩決不羸，壯于大輿之輹。",
        "am_han_viet": "Cửu Tứ: Trinh cát hối vong, phiên quyết bất luy, tráng vu đại dư chi phúc.",
        "dich_nghia": "Cửu Tứ: Giữ chính thì tốt lành hối hận tiêu tan, giậu rách sừng không kẹt, mạnh như trục xe lớn.",
        "tieu_tuong": "Tượng viết: Phiên quyết bất luy, vãng thượng dã.",
        "luan_giai": "Sức mạnh đã vượt qua chướng ngại, như cỗ xe lớn vững chắc lăn bánh không gì ngăn cản nổi.",
        "loi_khuyen": "Tự tin tiến bước khi chướng ngại đã được tháo gỡ, nhưng vẫn duy trì sự cẩn trọng kiểm soát tốc độ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：喪羊于易，無悔。",
        "am_han_viet": "Lục Ngũ: Táng dương vu dị, vô hối.",
        "dich_nghia": "Lục Ngũ: Mất dê ở nơi dễ dãi bằng phẳng, không có gì hối tiếc.",
        "tieu_tuong": "Tượng viết: Táng dương vu dị, vị bất đương dã.",
        "luan_giai": "Bỏ đi tính hung hăng bướng bỉnh (mất dê), lấy đức nhu thuận xử thế thì tai họa tiêu tan.",
        "loi_khuyen": "Sẵn sàng từ bỏ sĩ diện hão và thái độ đối kháng để đổi lấy sự bình an hòa hợp.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：羝羊觸藩，不能退，不能遂，無攸利，艱則吉。",
        "am_han_viet": "Thượng Lục: Đê dương xúc phiên, bất năng thoái, bất năng toại, vô du lợi, gian tắc cát.",
        "dich_nghia": "Thượng Lục: Dê đực húc giậu, không lui được, không tiến được, chẳng có gì lợi, biết gian nan chịu đựng thì tốt.",
        "tieu_tuong": "Tượng viết: Bất năng thoái, bất năng toại, bất tường dã. Gian tắc cát, cữu bất trường dã.",
        "luan_giai": "Đến cùng đường vì sự hung hăng, may mà âm nhu biết nhận lỗi nên nếu kiên nhẫn sửa mình sẽ qua nạn.",
        "loi_khuyen": "Thừa nhận thế kẹt hiện tại, dừng ngay việc giãy giụa vô ích, tĩnh lặng đợi hoàn cảnh tự chuyển biến.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：壯于趾，征凶，有孚。",
        "am_han_viet": "Sơ Cửu: Tráng vu chỉ, chinh hung, hữu phu.",
        "dich_nghia": "Sơ Cửu: Mạnh ở ngón chân, vội tiến thì hung, điều đó chắc chắn.",
        "tieu_tuong": "Tượng viết: Tráng vu chỉ, kỳ phù cùng dã.",
        "luan_giai": "Mới ở bước đầu mà đã vội vàng thể hiện sức mạnh, thiếu chín chắn sẽ rước lấy thất bại cay đắng.",
        "loi_khuyen": "Kiềm chế tính hiếu thắng, chớ vội vàng bộc lộ sức mạnh khi nền tảng chưa thực sự vững chắc.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：貞吉。",
        "am_han_viet": "Cửu Nhị: Trinh cát.",
        "dich_nghia": "Cửu Nhị: Giữ đạo chính bền vững thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, dĩ trung dã.",
        "luan_giai": "Cửu Nhị đắc trung, biết dung hòa giữa sức mạnh và sự chừng mực, không thái quá.",
        "loi_khuyen": "Hành động có chừng mực, giữ vững đạo trung dung sẽ bảo đảm thành công bền vững.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：小人用壯，君子用罔，貞厲。羝羊觸藩，羸其角。",
        "am_han_viet": "Cửu Tam: Tiểu nhân dụng tráng, quân tử dụng võng, trinh lệ. Đê dương xúc phiên, luy kỳ giác.",
        "dich_nghia": "Cửu Tam: Tiểu nhân cậy sức mạnh, quân tử coi như không có gì, giữ chính cũng nguy hại. Dê đực húc giậu giẫm kẹt sừng.",
        "tieu_tuong": "Tượng viết: Tiểu nhân dụng tráng, quân tử võng dã.",
        "luan_giai": "Hung hăng dùng sức càn quét sẽ bị mắc kẹt tiến thoái lưỡng nan như dê húc bờ giậu kẹt sừng.",
        "loi_khuyen": "Tránh đối đầu trực diện một cách mù quáng, không dùng sức mạnh cơ bắp để phá rào cản pháp lý.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉悔亡，藩決不羸，壯于大輿之輹。",
        "am_han_viet": "Cửu Tứ: Trinh cát hối vong, phiên quyết bất luy, tráng vu đại dư chi phúc.",
        "dich_nghia": "Cửu Tứ: Giữ chính thì tốt lành hối hận tiêu tan, giậu rách sừng không kẹt, mạnh như trục xe lớn.",
        "tieu_tuong": "Tượng viết: Phiên quyết bất luy, vãng thượng dã.",
        "luan_giai": "Sức mạnh đã vượt qua chướng ngại, như cỗ xe lớn vững chắc lăn bánh không gì ngăn cản nổi.",
        "loi_khuyen": "Tự tin tiến bước khi chướng ngại đã được tháo gỡ, nhưng vẫn duy trì sự cẩn trọng kiểm soát tốc độ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：喪羊于易，無悔。",
        "am_han_viet": "Lục Ngũ: Táng dương vu dị, vô hối.",
        "dich_nghia": "Lục Ngũ: Mất dê ở nơi dễ dãi bằng phẳng, không có gì hối tiếc.",
        "tieu_tuong": "Tượng viết: Táng dương vu dị, vị bất đương dã.",
        "luan_giai": "Bỏ đi tính hung hăng bướng bỉnh (mất dê), lấy đức nhu thuận xử thế thì tai họa tiêu tan.",
        "loi_khuyen": "Sẵn sàng từ bỏ sĩ diện hão và thái độ đối kháng để đổi lấy sự bình an hòa hợp.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：羝羊觸藩，不能退，不能遂，無攸利，艱則吉。",
        "am_han_viet": "Thượng Lục: Đê dương xúc phiên, bất năng thoái, bất năng toại, vô du lợi, gian tắc cát.",
        "dich_nghia": "Thượng Lục: Dê đực húc giậu, không lui được, không tiến được, chẳng có gì lợi, biết gian nan chịu đựng thì tốt.",
        "tieu_tuong": "Tượng viết: Bất năng thoái, bất năng toại, bất tường dã. Gian tắc cát, cữu bất trường dã.",
        "luan_giai": "Đến cùng đường vì sự hung hăng, may mà âm nhu biết nhận lỗi nên nếu kiên nhẫn sửa mình sẽ qua nạn.",
        "loi_khuyen": "Thừa nhận thế kẹt hiện tại, dừng ngay việc giãy giụa vô ích, tĩnh lặng đợi hoàn cảnh tự chuyển biến.",
        "cat_hung": "Bình"
      }
    ]
  },
  "35": {
    "id": 35,
    "code": "000101",
    "name": "Hỏa Địa Tấn",
    "alias": "Hỏa Địa Tấn",
    "chinese": "晉",
    "pinyin": "Jìn",
    "short_meaning": "Mặt trời mọc trên mặt đất, thời kỳ tiến bộ vinh quang rực rỡ",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.3,
    "score": 8.3,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "晉：康侯用錫馬蕃庶，晝日三接。",
      "am_han_viet": "Tấn: Khang hầu dụng tích mã phồn thứ, trú nhật tam tiếp.",
      "dich_nghia": "Quẻ Tấn: Bậc chư hầu an định bờ cõi được ban ngựa đàn sinh sôi, ban ngày được tiếp kiến ba lần.",
      "thoan_truyen": "Thoán viết: Tấn, tiến dã. Minh xuất địa thượng, thuận nhi lệ hồ đại minh, nhu tiến nhi thượng hành. Thị dĩ Khang hầu dụng tích mã phồn thứ, trú nhật tam tiếp dã."
    },
    "thuan_tu": "Quẻ Tấn: Bậc chư hầu an định bờ cõi được ban ngựa đàn sinh sôi, ban ngày được tiếp kiến ba lần.",
    "thuan_truyen": "Thoán viết: Tấn, tiến dã. Minh xuất địa thượng, thuận nhi lệ hồ đại minh, nhu tiến nhi thượng hành. Thị dĩ Khang hầu dụng tích mã phồn thứ, trú nhật tam tiếp dã.",
    "dai_tuong": "Tượng viết: Minh xuất địa thượng, Tấn. Quân tử dĩ tự chiêu minh đức.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tấn ứng với thời kỳ thăng tiến vượt bậc, tài năng tỏa sáng và được cấp trên tín nhiệm trọng dụng.",
      "su_nghiep": "Công danh rạng rỡ, đường thăng quan tiến chức thênh thang. Được giao phó trọng trách lớn và có quý nhân hết lòng nâng đỡ.",
      "tai_chinh": "Tài lộc dồi dào, doanh thu tăng trưởng mạnh mẽ, các khoản đầu tư sinh hoa kết trái mỹ mãn.",
      "tinh_cam": "Tình cảm chân thành, thấu hiểu và tôn trọng lẫn nhau. Gia đạo êm ấm, tương lai đôi lứa vô cùng xán lạn.",
      "thoi_van": "Vận khí đang bừng sáng như mặt trời ban mai. Hãy tự trau dồi phẩm hạnh, không ngừng phát huy tài năng để cống hiến cho xã hội."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tấn ứng với thời kỳ thăng tiến vượt bậc, tài năng tỏa sáng và được cấp trên tín nhiệm trọng dụng.",
      "su_nghiep": "Công danh rạng rỡ, đường thăng quan tiến chức thênh thang. Được giao phó trọng trách lớn và có quý nhân hết lòng nâng đỡ.",
      "tai_chinh": "Tài lộc dồi dào, doanh thu tăng trưởng mạnh mẽ, các khoản đầu tư sinh hoa kết trái mỹ mãn.",
      "tinh_cam": "Tình cảm chân thành, thấu hiểu và tôn trọng lẫn nhau. Gia đạo êm ấm, tương lai đôi lứa vô cùng xán lạn.",
      "thoi_van": "Vận khí đang bừng sáng như mặt trời ban mai. Hãy tự trau dồi phẩm hạnh, không ngừng phát huy tài năng để cống hiến cho xã hội."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：晉如，摧如，貞吉。罔孚，裕無咎。",
        "am_han_viet": "Sơ Lục: Tấn như, tồi như, trinh cát. Võng phu, dụ vô cữu.",
        "dich_nghia": "Sơ Lục: Tiến lên mà như bị cản trở, giữ vững chính bền thì tốt. Chưa được tin cậy, hãy khoan dung thong dong thì không lỗi.",
        "tieu_tuong": "Tượng viết: Tấn như tồi như, độc hành chính dã. Dụ vô cữu, vị thụ mệnh dã.",
        "luan_giai": "Bước đầu muốn tiến nhưng gặp trở lực, người đời chưa tin thì đừng nản lòng, giữ tâm rộng mở.",
        "loi_khuyen": "Kiên trì giữ vững đường hướng chân chính, không vội phân bua khi chưa được người trên tin tưởng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：晉如，愁如，貞吉。受茲介福，于其王母。",
        "am_han_viet": "Lục Nhị: Tấn như, sầu như, trinh cát. Thụ tư giới phúc, vu kỳ vương mẫu.",
        "dich_nghia": "Lục Nhị: Tiến lên mà lo âu sầu muộn, giữ chính bền thì tốt. Được nhận phúc lớn từ bà vương mẫu.",
        "tieu_tuong": "Tượng viết: Thụ tư giới phúc, dĩ trung chính dã.",
        "luan_giai": "Lòng son dạ sắt dù có lúc trắc trở nhưng đức trung chính sẽ cảm thông được bề trên ban phúc lớn.",
        "loi_khuyen": "Giữ vững sự trung thực liêm khiết trong công việc, ân huệ to lớn sẽ đến từ người lãnh đạo cao nhất.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：衆允，悔亡。",
        "am_han_viet": "Lục Tam: Chúng duẫn, hối vong.",
        "dich_nghia": "Lục Tam: Được quần chúng đồng lòng tin cậy, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Chúng duẫn chi chí, thượng hành dã.",
        "luan_giai": "Hợp sức cùng tập thể, được mọi người ủng hộ đồng tình thì việc thăng tiến không còn gì trở ngại.",
        "loi_khuyen": "Tranh thủ sự đồng thuận của tập thể và đồng nghiệp, cùng nhau tiến bước vì lợi ích chung.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：晉如鼫鼠，貞厲。",
        "am_han_viet": "Cửu Tứ: Tấn như thạch thử, trinh lệ.",
        "dich_nghia": "Cửu Tứ: Tiến lên như chuột thạch thử tham lam gian manh, giữ vững đường đó thì nguy hại.",
        "tieu_tuong": "Tượng viết: Thạch thử trinh lệ, vị bất đương dã.",
        "luan_giai": "Chiếm giữ vị trí cao nhưng bụng dạ hẹp hòi, tham quyền cố vị như chuột sợ ánh sáng, ắt bị phế truất.",
        "loi_khuyen": "Từ bỏ thói giấu diếm, mờ ám và tham lam ích kỷ; công khai minh bạch mọi hành động kẻo bại hoại.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：悔亡，失得勿恤，往吉，無不利。",
        "am_han_viet": "Lục Ngũ: Hối vong, thất đắc vật tuất, vãng cát, vô bất lợi.",
        "dich_nghia": "Lục Ngũ: Hối hận tiêu tan, được mất chẳng bận lòng, tiến tới thì tốt, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Thất đắc vật tuất, vãng hữu khánh dã.",
        "luan_giai": "Ở ngôi cao có lòng bao dung, không tính toán hơn thua được mất nhỏ nhen nên được trăm họ quy phục.",
        "loi_khuyen": "Đừng quá câu nệ được mất trước mắt, hãy hướng đến đại cuộc lâu dài thì mọi việc đều hanh thông mỹ mãn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：晉其角，維用伐邑，厲吉無咎，貞吝。",
        "am_han_viet": "Thượng Cửu: Tấn kỳ giác, duy dụng phạt ấp, lệ cát vô cữu, trinh lận.",
        "dich_nghia": "Thượng Cửu: Tiến lên tận chóp sừng, chỉ nên dùng để đánh dẹp ấp riêng của mình, nguy mà tốt không lỗi, cố chấp thì đáng thẹn.",
        "tieu_tuong": "Tượng viết: Duy dụng phạt ấp, đạo vị quang dã.",
        "luan_giai": "Tiến đến tột cùng sinh ra gay gắt cứng nhắc, chỉ nên dùng kỷ luật chỉnh đốn nội bộ chứ không nên lấn áp bên ngoài.",
        "loi_khuyen": "Tự kiểm điểm nghiêm khắc với bản thân và người nhà, tránh dùng vũ lực hay quyền thế đàn áp kẻ khác.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：晉如，摧如，貞吉。罔孚，裕無咎。",
        "am_han_viet": "Sơ Lục: Tấn như, tồi như, trinh cát. Võng phu, dụ vô cữu.",
        "dich_nghia": "Sơ Lục: Tiến lên mà như bị cản trở, giữ vững chính bền thì tốt. Chưa được tin cậy, hãy khoan dung thong dong thì không lỗi.",
        "tieu_tuong": "Tượng viết: Tấn như tồi như, độc hành chính dã. Dụ vô cữu, vị thụ mệnh dã.",
        "luan_giai": "Bước đầu muốn tiến nhưng gặp trở lực, người đời chưa tin thì đừng nản lòng, giữ tâm rộng mở.",
        "loi_khuyen": "Kiên trì giữ vững đường hướng chân chính, không vội phân bua khi chưa được người trên tin tưởng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：晉如，愁如，貞吉。受茲介福，于其王母。",
        "am_han_viet": "Lục Nhị: Tấn như, sầu như, trinh cát. Thụ tư giới phúc, vu kỳ vương mẫu.",
        "dich_nghia": "Lục Nhị: Tiến lên mà lo âu sầu muộn, giữ chính bền thì tốt. Được nhận phúc lớn từ bà vương mẫu.",
        "tieu_tuong": "Tượng viết: Thụ tư giới phúc, dĩ trung chính dã.",
        "luan_giai": "Lòng son dạ sắt dù có lúc trắc trở nhưng đức trung chính sẽ cảm thông được bề trên ban phúc lớn.",
        "loi_khuyen": "Giữ vững sự trung thực liêm khiết trong công việc, ân huệ to lớn sẽ đến từ người lãnh đạo cao nhất.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：衆允，悔亡。",
        "am_han_viet": "Lục Tam: Chúng duẫn, hối vong.",
        "dich_nghia": "Lục Tam: Được quần chúng đồng lòng tin cậy, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Chúng duẫn chi chí, thượng hành dã.",
        "luan_giai": "Hợp sức cùng tập thể, được mọi người ủng hộ đồng tình thì việc thăng tiến không còn gì trở ngại.",
        "loi_khuyen": "Tranh thủ sự đồng thuận của tập thể và đồng nghiệp, cùng nhau tiến bước vì lợi ích chung.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：晉如鼫鼠，貞厲。",
        "am_han_viet": "Cửu Tứ: Tấn như thạch thử, trinh lệ.",
        "dich_nghia": "Cửu Tứ: Tiến lên như chuột thạch thử tham lam gian manh, giữ vững đường đó thì nguy hại.",
        "tieu_tuong": "Tượng viết: Thạch thử trinh lệ, vị bất đương dã.",
        "luan_giai": "Chiếm giữ vị trí cao nhưng bụng dạ hẹp hòi, tham quyền cố vị như chuột sợ ánh sáng, ắt bị phế truất.",
        "loi_khuyen": "Từ bỏ thói giấu diếm, mờ ám và tham lam ích kỷ; công khai minh bạch mọi hành động kẻo bại hoại.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：悔亡，失得勿恤，往吉，無不利。",
        "am_han_viet": "Lục Ngũ: Hối vong, thất đắc vật tuất, vãng cát, vô bất lợi.",
        "dich_nghia": "Lục Ngũ: Hối hận tiêu tan, được mất chẳng bận lòng, tiến tới thì tốt, không có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Thất đắc vật tuất, vãng hữu khánh dã.",
        "luan_giai": "Ở ngôi cao có lòng bao dung, không tính toán hơn thua được mất nhỏ nhen nên được trăm họ quy phục.",
        "loi_khuyen": "Đừng quá câu nệ được mất trước mắt, hãy hướng đến đại cuộc lâu dài thì mọi việc đều hanh thông mỹ mãn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：晉其角，維用伐邑，厲吉無咎，貞吝。",
        "am_han_viet": "Thượng Cửu: Tấn kỳ giác, duy dụng phạt ấp, lệ cát vô cữu, trinh lận.",
        "dich_nghia": "Thượng Cửu: Tiến lên tận chóp sừng, chỉ nên dùng để đánh dẹp ấp riêng của mình, nguy mà tốt không lỗi, cố chấp thì đáng thẹn.",
        "tieu_tuong": "Tượng viết: Duy dụng phạt ấp, đạo vị quang dã.",
        "luan_giai": "Tiến đến tột cùng sinh ra gay gắt cứng nhắc, chỉ nên dùng kỷ luật chỉnh đốn nội bộ chứ không nên lấn áp bên ngoài.",
        "loi_khuyen": "Tự kiểm điểm nghiêm khắc với bản thân và người nhà, tránh dùng vũ lực hay quyền thế đàn áp kẻ khác.",
        "cat_hung": "Bình"
      }
    ]
  },
  "36": {
    "id": 36,
    "code": "101000",
    "name": "Địa Hỏa Minh Di",
    "alias": "Địa Hỏa Minh Di",
    "chinese": "明夷",
    "pinyin": "Míng Yí",
    "short_meaning": "Ánh sáng bị vùi lấp dưới đất, cần ẩn nhẫn giấu sáng nuôi chí lớn",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 3.8,
    "score": 3.8,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "明夷：利艱貞。",
      "am_han_viet": "Minh Di: Lợi gian trinh.",
      "dich_nghia": "Quẻ Minh Di: Lợi ở chỗ giữ vững sự chính bền trong hoàn cảnh gian nan.",
      "thoan_truyen": "Thoán viết: Minh nhập địa trung, Minh Di. Nội văn minh nhi ngoại nhu thuận, dĩ mông đại nạn, Văn Vương dĩ chi. Lợi gian trinh, hối kỳ minh dã. Nội chí chính nhi ngoại năng nhu thuận, dĩ mông đại nạn, Kỳ Tử dĩ chi."
    },
    "thuan_tu": "Quẻ Minh Di: Lợi ở chỗ giữ vững sự chính bền trong hoàn cảnh gian nan.",
    "thuan_truyen": "Thoán viết: Minh nhập địa trung, Minh Di. Nội văn minh nhi ngoại nhu thuận, dĩ mông đại nạn, Văn Vương dĩ chi. Lợi gian trinh, hối kỳ minh dã. Nội chí chính nhi ngoại năng nhu thuận, dĩ mông đại nạn, Kỳ Tử dĩ chi.",
    "dai_tuong": "Tượng viết: Minh nhập địa trung, Minh Di. Quân tử dĩ vị chúng, dụng hối nhi minh.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Minh Di tượng trưng cho giai đoạn tăm tối, chính nghĩa bị chèn ép, tiểu nhân bạo ngược lộng hành. Cần giả khờ ẩn tích để bảo toàn thân mạng.",
      "su_nghiep": "Môi trường công sở độc hại, tài năng bị ganh ghét vùi dập. Tuyệt đối không phô trương năng lực, nhẫn nhục chờ đợi thời cơ cứu vãn tình thế.",
      "tai_chinh": "Tài chính tổn thất nghiêm trọng, nguy cơ phá sản hoặc bị lừa gạt chiếm đoạt. Bảo toàn vốn liếng, không đầu tư bất kỳ dự án nào.",
      "tinh_cam": "Quan hệ tình cảm rạn nứt vì hiểu lầm, chịu nhiều tủi nhục oan ức. Nhẫn nhịn chịu thiệt, không đôi co gay gắt kẻo đổ vỡ hoàn toàn.",
      "thoi_van": "Vận khí đen tối nhất trong chu kỳ dịch lý. Cần học theo gương Cơ Tử và Văn Vương: bên trong sáng suốt kiên trinh, bên ngoài nhũn nhặn chịu đựng nạn tai."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Minh Di tượng trưng cho giai đoạn tăm tối, chính nghĩa bị chèn ép, tiểu nhân bạo ngược lộng hành. Cần giả khờ ẩn tích để bảo toàn thân mạng.",
      "su_nghiep": "Môi trường công sở độc hại, tài năng bị ganh ghét vùi dập. Tuyệt đối không phô trương năng lực, nhẫn nhục chờ đợi thời cơ cứu vãn tình thế.",
      "tai_chinh": "Tài chính tổn thất nghiêm trọng, nguy cơ phá sản hoặc bị lừa gạt chiếm đoạt. Bảo toàn vốn liếng, không đầu tư bất kỳ dự án nào.",
      "tinh_cam": "Quan hệ tình cảm rạn nứt vì hiểu lầm, chịu nhiều tủi nhục oan ức. Nhẫn nhịn chịu thiệt, không đôi co gay gắt kẻo đổ vỡ hoàn toàn.",
      "thoi_van": "Vận khí đen tối nhất trong chu kỳ dịch lý. Cần học theo gương Cơ Tử và Văn Vương: bên trong sáng suốt kiên trinh, bên ngoài nhũn nhặn chịu đựng nạn tai."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：明夷于飛，垂其翼。君子于行，三日不食。有攸往，主人言。",
        "am_han_viet": "Sơ Cửu: Minh Di vu phi, thùy kỳ dực. Quân tử vu hành, tam nhật bất thực. Hữu du vãng, chủ nhân ngôn.",
        "dich_nghia": "Sơ Cửu: Ánh sáng bị tổn thương khi đang bay lượn, xòe rủ cánh xuống. Người quân tử lên đường, ba ngày nhịn ăn. Có nơi muốn đến, chủ nhà gièm pha chê trách.",
        "tieu_tuong": "Tượng viết: Quân tử vu hành, nghĩa bất thực dã.",
        "luan_giai": "Thấy điềm gở liền lánh nạn từ sớm, dù chịu đói khổ và người đời chê cười vẫn quyết bảo toàn khí tiết.",
        "loi_khuyen": "Mau chóng rút lui khỏi nơi thị phi tranh đoạt, chấp nhận thiếu thốn ban đầu để bảo toàn tính mạng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：明夷，夷于左股，用拯馬壯，吉。",
        "am_han_viet": "Lục Nhị: Minh Di, di vu tả cổ, dụng chứng mã tráng, cát.",
        "dich_nghia": "Lục Nhị: Ánh sáng tổn thương, bị thương ở bắp đùi bên trái, nhờ dùng ngựa khỏe cứu viện mà tốt lành.",
        "tieu_tuong": "Tượng viết: Lục nhị chi cát, thuận dĩ tắc dã.",
        "luan_giai": "Bị thương nhẹ ở đùi nhưng nhờ kịp thời tìm kiếm sự tương trợ mạnh mẽ mà thoát khỏi vòng vây nguy hiểm.",
        "loi_khuyen": "Tìm kiếm sự trợ giúp từ những cộng sự hoặc phương tiện đáng tin cậy để nhanh chóng vượt qua hoạn nạn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：明夷于南狩，得其大首，不可疾貞。",
        "am_han_viet": "Cửu Tam: Minh Di vu nam thú, đắc kỳ đại thủ, bất khả tật trinh.",
        "dich_nghia": "Cửu Tam: Ánh sáng tổn thương, đi săn ở phương nam, bắt được đầu sỏ gian tà, không thể nóng vội trừ tiệt ngay.",
        "tieu_tuong": "Tượng viết: Nam thú chi chí, đại đắc dã.",
        "luan_giai": "Có cơ hội tiêu diệt kẻ cầm đầu gian ác, nhưng trừ tà phải có lộ trình bài bản, không thể hấp tấp nóng vội.",
        "loi_khuyen": "Xử lý nguyên nhân gốc rễ của vấn đề một cách bài bản cẩn trọng, chớ nên nôn nóng diệt trừ triệt để trong một sớm một chiều.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：入于左腹，獲明夷之心，于出門庭。",
        "am_han_viet": "Lục Tứ: Nhập vu tả phúc, hoạch Minh Di chi tâm, vu xuất môn đình.",
        "dich_nghia": "Lục Tứ: Thâm nhập vào bụng bên trái, thấu hiểu tâm can kẻ gây thương tổn, liền bước ra khỏi cửa ngõ trốn đi.",
        "tieu_tuong": "Tượng viết: Nhập vu tả phúc, hoạch tâm ý dã.",
        "luan_giai": "Nhìn thấu dã tâm tàn bạo của hôn quân bạo chúa, liền nhanh chóng dứt áo ra đi không chần chừ.",
        "loi_khuyen": "Khi đã hiểu rõ bản chất hiểm độc của đối tác hay cấp trên, hãy lập tức rời đi để bảo vệ bản thân.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：箕子之明夷，利貞。",
        "am_han_viet": "Lục Ngũ: Kỳ Tử chi Minh Di, lợi trinh.",
        "dich_nghia": "Lục Ngũ: Nỗi đau thương tổn như Cơ Tử, giữ vững sự chính bền thì có lợi.",
        "tieu_tuong": "Tượng viết: Kỳ Tử chi trinh, minh bất khả tức dã.",
        "luan_giai": "Noi gương Cơ Tử giả điên làm nô lệ dưới trướng Trụ Vương để giữ tròn ngọn lửa chính đạo trong tâm khảm.",
        "loi_khuyen": "Ẩn giấu sự thông minh sắc sảo, bề ngoài có thể giả khờ khạo chịu nhục nhưng trong lòng phải kiên định niềm tin.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：不明晦，初登于天，後入于地。",
        "am_han_viet": "Thượng Lục: Bất minh hối, sơ đăng vu thiên, hậu nhập vu địa.",
        "dich_nghia": "Thượng Lục: Chẳng sáng mà mờ tối, ban đầu lên tận trời cao, sau chìm sâu vào lòng đất.",
        "tieu_tuong": "Tượng viết: Sơ đăng vu thiên, chiếu tứ quốc dã. Hậu nhập vu địa, thất tắc dã.",
        "luan_giai": "Kẻ bạo ngược kiêu căng tột cùng làm hại người hiền ắt sẽ tự chuốc lấy kết cục thảm khốc diệt vong.",
        "loi_khuyen": "Cảnh giác với sự suy sụp hoàn toàn của kẻ ác; giữ mình thanh sạch để không bị cuốn vào sự sụp đổ đó.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：明夷于飛，垂其翼。君子于行，三日不食。有攸往，主人言。",
        "am_han_viet": "Sơ Cửu: Minh Di vu phi, thùy kỳ dực. Quân tử vu hành, tam nhật bất thực. Hữu du vãng, chủ nhân ngôn.",
        "dich_nghia": "Sơ Cửu: Ánh sáng bị tổn thương khi đang bay lượn, xòe rủ cánh xuống. Người quân tử lên đường, ba ngày nhịn ăn. Có nơi muốn đến, chủ nhà gièm pha chê trách.",
        "tieu_tuong": "Tượng viết: Quân tử vu hành, nghĩa bất thực dã.",
        "luan_giai": "Thấy điềm gở liền lánh nạn từ sớm, dù chịu đói khổ và người đời chê cười vẫn quyết bảo toàn khí tiết.",
        "loi_khuyen": "Mau chóng rút lui khỏi nơi thị phi tranh đoạt, chấp nhận thiếu thốn ban đầu để bảo toàn tính mạng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：明夷，夷于左股，用拯馬壯，吉。",
        "am_han_viet": "Lục Nhị: Minh Di, di vu tả cổ, dụng chứng mã tráng, cát.",
        "dich_nghia": "Lục Nhị: Ánh sáng tổn thương, bị thương ở bắp đùi bên trái, nhờ dùng ngựa khỏe cứu viện mà tốt lành.",
        "tieu_tuong": "Tượng viết: Lục nhị chi cát, thuận dĩ tắc dã.",
        "luan_giai": "Bị thương nhẹ ở đùi nhưng nhờ kịp thời tìm kiếm sự tương trợ mạnh mẽ mà thoát khỏi vòng vây nguy hiểm.",
        "loi_khuyen": "Tìm kiếm sự trợ giúp từ những cộng sự hoặc phương tiện đáng tin cậy để nhanh chóng vượt qua hoạn nạn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：明夷于南狩，得其大首，不可疾貞。",
        "am_han_viet": "Cửu Tam: Minh Di vu nam thú, đắc kỳ đại thủ, bất khả tật trinh.",
        "dich_nghia": "Cửu Tam: Ánh sáng tổn thương, đi săn ở phương nam, bắt được đầu sỏ gian tà, không thể nóng vội trừ tiệt ngay.",
        "tieu_tuong": "Tượng viết: Nam thú chi chí, đại đắc dã.",
        "luan_giai": "Có cơ hội tiêu diệt kẻ cầm đầu gian ác, nhưng trừ tà phải có lộ trình bài bản, không thể hấp tấp nóng vội.",
        "loi_khuyen": "Xử lý nguyên nhân gốc rễ của vấn đề một cách bài bản cẩn trọng, chớ nên nôn nóng diệt trừ triệt để trong một sớm một chiều.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：入于左腹，獲明夷之心，于出門庭。",
        "am_han_viet": "Lục Tứ: Nhập vu tả phúc, hoạch Minh Di chi tâm, vu xuất môn đình.",
        "dich_nghia": "Lục Tứ: Thâm nhập vào bụng bên trái, thấu hiểu tâm can kẻ gây thương tổn, liền bước ra khỏi cửa ngõ trốn đi.",
        "tieu_tuong": "Tượng viết: Nhập vu tả phúc, hoạch tâm ý dã.",
        "luan_giai": "Nhìn thấu dã tâm tàn bạo của hôn quân bạo chúa, liền nhanh chóng dứt áo ra đi không chần chừ.",
        "loi_khuyen": "Khi đã hiểu rõ bản chất hiểm độc của đối tác hay cấp trên, hãy lập tức rời đi để bảo vệ bản thân.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：箕子之明夷，利貞。",
        "am_han_viet": "Lục Ngũ: Kỳ Tử chi Minh Di, lợi trinh.",
        "dich_nghia": "Lục Ngũ: Nỗi đau thương tổn như Cơ Tử, giữ vững sự chính bền thì có lợi.",
        "tieu_tuong": "Tượng viết: Kỳ Tử chi trinh, minh bất khả tức dã.",
        "luan_giai": "Noi gương Cơ Tử giả điên làm nô lệ dưới trướng Trụ Vương để giữ tròn ngọn lửa chính đạo trong tâm khảm.",
        "loi_khuyen": "Ẩn giấu sự thông minh sắc sảo, bề ngoài có thể giả khờ khạo chịu nhục nhưng trong lòng phải kiên định niềm tin.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：不明晦，初登于天，後入于地。",
        "am_han_viet": "Thượng Lục: Bất minh hối, sơ đăng vu thiên, hậu nhập vu địa.",
        "dich_nghia": "Thượng Lục: Chẳng sáng mà mờ tối, ban đầu lên tận trời cao, sau chìm sâu vào lòng đất.",
        "tieu_tuong": "Tượng viết: Sơ đăng vu thiên, chiếu tứ quốc dã. Hậu nhập vu địa, thất tắc dã.",
        "luan_giai": "Kẻ bạo ngược kiêu căng tột cùng làm hại người hiền ắt sẽ tự chuốc lấy kết cục thảm khốc diệt vong.",
        "loi_khuyen": "Cảnh giác với sự suy sụp hoàn toàn của kẻ ác; giữ mình thanh sạch để không bị cuốn vào sự sụp đổ đó.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "37": {
    "id": 37,
    "code": "101011",
    "name": "Phong Hỏa Gia Nhân",
    "alias": "Phong Hỏa Gia Nhân",
    "chinese": "家人",
    "pinyin": "Jiā Rén",
    "short_meaning": "Tề gia trị quốc, đạo làm nhà trên thuận dưới hòa nghiêm chỉnh kỷ cương",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 8.5,
    "score": 8.5,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "家人：利女貞。",
      "am_han_viet": "Gia Nhân: Lợi nữ trinh.",
      "dich_nghia": "Quẻ Gia Nhân: Lợi cho người phụ nữ giữ vững đạo chính bền.",
      "thoan_truyen": "Thoán viết: Gia Nhân, nữ chính vị hồ nội, nam chính vị hồ ngoại. Nam nữ chính, thiên địa chi đại nghĩa dã. Gia nhân hữu nghiêm quân yên, phụ mẫu chi vị dã. Phụ phụ, tử tử, huynh huynh, đệ đệ, phu phu, phụ phụ, nhi gia đạo chính. Chính gia nhi thiên hạ định hĩ!"
    },
    "thuan_tu": "Quẻ Gia Nhân: Lợi cho người phụ nữ giữ vững đạo chính bền.",
    "thuan_truyen": "Thoán viết: Gia Nhân, nữ chính vị hồ nội, nam chính vị hồ ngoại. Nam nữ chính, thiên địa chi đại nghĩa dã. Gia nhân hữu nghiêm quân yên, phụ mẫu chi vị dã. Phụ phụ, tử tử, huynh huynh, đệ đệ, phu phu, phụ phụ, nhi gia đạo chính. Chính gia nhi thiên hạ định hĩ!",
    "dai_tuong": "Tượng viết: Phong tự hỏa xuất, Gia Nhân. Quân tử dĩ ngôn hữu vật, nhi hành hữu hằng.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Gia Nhân chủ về việc chấn chỉnh gia phong nội bộ, đề cao lễ nghĩa trật tự và tình cảm gắn kết ruột thịt.",
      "su_nghiep": "Doanh nghiệp củng cố bộ máy nội bộ, phân định rõ ràng quyền hạn và trách nhiệm của từng cá nhân. Nội bộ đoàn kết sẽ tạo đà phát triển bền vững.",
      "tai_chinh": "Quản lý chi tiêu gia đình minh bạch, tích lũy tài sản an toàn. Tránh phung phí xa hoa hoặc cho vay mượn thiếu kiểm soát.",
      "tinh_cam": "Tình cảm vợ chồng hòa hợp thắm thiết, trên kính dưới nhường. Gia đình là điểm tựa tinh thần vững chắc cho mọi thành công.",
      "thoi_van": "Vận khí ấm áp sum vầy. Quân tử lời nói phải có bằng cớ xác thực, hành vi phải có đạo thường mực thước để nêu gương sáng."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Gia Nhân chủ về việc chấn chỉnh gia phong nội bộ, đề cao lễ nghĩa trật tự và tình cảm gắn kết ruột thịt.",
      "su_nghiep": "Doanh nghiệp củng cố bộ máy nội bộ, phân định rõ ràng quyền hạn và trách nhiệm của từng cá nhân. Nội bộ đoàn kết sẽ tạo đà phát triển bền vững.",
      "tai_chinh": "Quản lý chi tiêu gia đình minh bạch, tích lũy tài sản an toàn. Tránh phung phí xa hoa hoặc cho vay mượn thiếu kiểm soát.",
      "tinh_cam": "Tình cảm vợ chồng hòa hợp thắm thiết, trên kính dưới nhường. Gia đình là điểm tựa tinh thần vững chắc cho mọi thành công.",
      "thoi_van": "Vận khí ấm áp sum vầy. Quân tử lời nói phải có bằng cớ xác thực, hành vi phải có đạo thường mực thước để nêu gương sáng."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：閑有家，悔亡。",
        "am_han_viet": "Sơ Cửu: Nhàn hữu gia, hối vong.",
        "dich_nghia": "Sơ Cửu: Ngăn ngừa phòng bị từ trong gia đình ngay từ đầu, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Nhàn hữu gia, chí vị biến dã.",
        "luan_giai": "Thiết lập quy củ kỷ cương ngay từ ban đầu trước khi thói hư tật xấu kịp manh nha nảy nở.",
        "loi_khuyen": "Đề ra nguyên tắc rõ ràng ngay từ đầu trong gia đình cũng như đội ngũ làm việc để tránh hậu họa.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：無攸遂，在中饋，貞吉。",
        "am_han_viet": "Lục Nhị: Vô du toại, tại trung quỹ, trinh cát.",
        "dich_nghia": "Lục Nhị: Chẳng tự tiện mưu toan việc ngoài, lo chu toàn việc bếp núc nội trợ, giữ chính thì tốt lành.",
        "tieu_tuong": "Tượng viết: Lục nhị chi cát, thuận dĩ tốn dã.",
        "luan_giai": "Biết giữ tròn phận sự tề gia nội trợ, thuận thảo nhu hòa đem lại hòa khí và phúc lộc cho cả nhà.",
        "loi_khuyen": "Tập trung chăm lo hậu phương và chu toàn trách nhiệm nội bộ, không chạy theo những tham vọng viển vông bên ngoài.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：家人嗃嗃，悔厲吉。婦子嘻嘻，終吝。",
        "am_han_viet": "Cửu Tam: Gia nhân hạc hạc, hối lệ cát. Phụ tử hi hi, chung lận.",
        "dich_nghia": "Cửu Tam: Người trong nhà quá nghiêm nghị trách phạt, có ân hận lo ngại nhưng kết quả tốt. Vợ con cười cợt lả lơi, rốt cuộc đáng thẹn bế tắc.",
        "tieu_tuong": "Tượng viết: Gia nhân hạc hạc, vị thất dã. Phụ tử hi hi, thất gia tiết dã.",
        "luan_giai": "Nghiêm khắc quá mức dẫu có chút căng thẳng nhưng giữ được gia phong; buông tuồng dễ dãi ắt gia đình bại hoại.",
        "loi_khuyen": "Thà chấp nhận sự nghiêm khắc để giữ kỷ cương nề nếp, còn hơn buông thả nuông chiều để rồi chuốc lấy hư hỏng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：富家，大吉。",
        "am_han_viet": "Lục Tứ: Phú gia, đại cát.",
        "dich_nghia": "Lục Tứ: Làm cho gia đình giàu có thịnh vượng, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Phú gia đại cát, thuận tại vị dã.",
        "luan_giai": "Âm nhu đắc vị, khéo léo vun vén kinh tế gia đình, tích tiểu thành đại đem lại sự sung túc phồn vinh.",
        "loi_khuyen": "Biết cách quản lý tài chính thông minh, cần kiệm tích lũy để xây dựng nền tảng kinh tế gia đình vững mạnh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：王假有家，勿恤吉。",
        "am_han_viet": "Cửu Ngũ: Vương cách hữu gia, vật tuất cát.",
        "dich_nghia": "Cửu Ngũ: Đấng quân vương lấy đức cảm hóa gia đình, chẳng phải lo âu, tốt lành.",
        "tieu_tuong": "Tượng viết: Vương cách hữu gia, giao tương ái dã.",
        "luan_giai": "Lấy tình thương chân thành và đức độ bao dung để gắn kết mọi thành viên, ai nấy đều hết lòng yêu kính.",
        "loi_khuyen": "Dùng tấm lòng nhân ái chân thành đối đãi với người nhà và cộng sự, không cần áp đặt quyền uy mà vẫn được nể phục.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：有孚威如，終吉。",
        "am_han_viet": "Thượng Cửu: Hữu phu uy như, chung cát.",
        "dich_nghia": "Thượng Cửu: Có lòng chí thành lại giữ được uy nghiêm, sau cùng tốt lành.",
        "tieu_tuong": "Tượng viết: Uy như chi cát, phản thân chi vị dã.",
        "luan_giai": "Bậc gia trưởng có uy nghiêm nhờ luôn tu thân nghiêm cẩn, làm gương sáng mẫu mực cho con cháu noi theo.",
        "loi_khuyen": "Tự rèn luyện bản thân nghiêm túc để tạo dựng uy tín tự nhiên, lấy đức hạnh làm thước đo dẫn dắt người khác.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：閑有家，悔亡。",
        "am_han_viet": "Sơ Cửu: Nhàn hữu gia, hối vong.",
        "dich_nghia": "Sơ Cửu: Ngăn ngừa phòng bị từ trong gia đình ngay từ đầu, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Nhàn hữu gia, chí vị biến dã.",
        "luan_giai": "Thiết lập quy củ kỷ cương ngay từ ban đầu trước khi thói hư tật xấu kịp manh nha nảy nở.",
        "loi_khuyen": "Đề ra nguyên tắc rõ ràng ngay từ đầu trong gia đình cũng như đội ngũ làm việc để tránh hậu họa.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：無攸遂，在中饋，貞吉。",
        "am_han_viet": "Lục Nhị: Vô du toại, tại trung quỹ, trinh cát.",
        "dich_nghia": "Lục Nhị: Chẳng tự tiện mưu toan việc ngoài, lo chu toàn việc bếp núc nội trợ, giữ chính thì tốt lành.",
        "tieu_tuong": "Tượng viết: Lục nhị chi cát, thuận dĩ tốn dã.",
        "luan_giai": "Biết giữ tròn phận sự tề gia nội trợ, thuận thảo nhu hòa đem lại hòa khí và phúc lộc cho cả nhà.",
        "loi_khuyen": "Tập trung chăm lo hậu phương và chu toàn trách nhiệm nội bộ, không chạy theo những tham vọng viển vông bên ngoài.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：家人嗃嗃，悔厲吉。婦子嘻嘻，終吝。",
        "am_han_viet": "Cửu Tam: Gia nhân hạc hạc, hối lệ cát. Phụ tử hi hi, chung lận.",
        "dich_nghia": "Cửu Tam: Người trong nhà quá nghiêm nghị trách phạt, có ân hận lo ngại nhưng kết quả tốt. Vợ con cười cợt lả lơi, rốt cuộc đáng thẹn bế tắc.",
        "tieu_tuong": "Tượng viết: Gia nhân hạc hạc, vị thất dã. Phụ tử hi hi, thất gia tiết dã.",
        "luan_giai": "Nghiêm khắc quá mức dẫu có chút căng thẳng nhưng giữ được gia phong; buông tuồng dễ dãi ắt gia đình bại hoại.",
        "loi_khuyen": "Thà chấp nhận sự nghiêm khắc để giữ kỷ cương nề nếp, còn hơn buông thả nuông chiều để rồi chuốc lấy hư hỏng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：富家，大吉。",
        "am_han_viet": "Lục Tứ: Phú gia, đại cát.",
        "dich_nghia": "Lục Tứ: Làm cho gia đình giàu có thịnh vượng, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Phú gia đại cát, thuận tại vị dã.",
        "luan_giai": "Âm nhu đắc vị, khéo léo vun vén kinh tế gia đình, tích tiểu thành đại đem lại sự sung túc phồn vinh.",
        "loi_khuyen": "Biết cách quản lý tài chính thông minh, cần kiệm tích lũy để xây dựng nền tảng kinh tế gia đình vững mạnh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：王假有家，勿恤吉。",
        "am_han_viet": "Cửu Ngũ: Vương cách hữu gia, vật tuất cát.",
        "dich_nghia": "Cửu Ngũ: Đấng quân vương lấy đức cảm hóa gia đình, chẳng phải lo âu, tốt lành.",
        "tieu_tuong": "Tượng viết: Vương cách hữu gia, giao tương ái dã.",
        "luan_giai": "Lấy tình thương chân thành và đức độ bao dung để gắn kết mọi thành viên, ai nấy đều hết lòng yêu kính.",
        "loi_khuyen": "Dùng tấm lòng nhân ái chân thành đối đãi với người nhà và cộng sự, không cần áp đặt quyền uy mà vẫn được nể phục.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：有孚威如，終吉。",
        "am_han_viet": "Thượng Cửu: Hữu phu uy như, chung cát.",
        "dich_nghia": "Thượng Cửu: Có lòng chí thành lại giữ được uy nghiêm, sau cùng tốt lành.",
        "tieu_tuong": "Tượng viết: Uy như chi cát, phản thân chi vị dã.",
        "luan_giai": "Bậc gia trưởng có uy nghiêm nhờ luôn tu thân nghiêm cẩn, làm gương sáng mẫu mực cho con cháu noi theo.",
        "loi_khuyen": "Tự rèn luyện bản thân nghiêm túc để tạo dựng uy tín tự nhiên, lấy đức hạnh làm thước đo dẫn dắt người khác.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "38": {
    "id": 38,
    "code": "110101",
    "name": "Hỏa Trạch Khuê",
    "alias": "Hỏa Trạch Khuê",
    "chinese": "睽",
    "pinyin": "Kuí",
    "short_meaning": "Bất đồng chia rẽ, trái ngược tính chất, chỉ làm được việc nhỏ",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 4.2,
    "score": 4.2,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "睽：小事吉。",
      "am_han_viet": "Khuê: Tiểu sự cát.",
      "dich_nghia": "Quẻ Khuê: Việc nhỏ thì tốt lành.",
      "thoan_truyen": "Thoán viết: Khuê, hỏa động nhi thượng, trạch động nhi hạ; nhị nữ đồng cư, kỳ chí bất đồng hành. Duyệt nhi lệ hồ minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ tiểu sự cát. Thiên địa khuê nhi kỳ sự đồng dã, nam nữ khuê nhi kỳ chí thông dã, vạn vật khuê nhi kỳ sự loại dã. Khuê chi thời dụng đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Khuê: Việc nhỏ thì tốt lành.",
    "thuan_truyen": "Thoán viết: Khuê, hỏa động nhi thượng, trạch động nhi hạ; nhị nữ đồng cư, kỳ chí bất đồng hành. Duyệt nhi lệ hồ minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ tiểu sự cát. Thiên địa khuê nhi kỳ sự đồng dã, nam nữ khuê nhi kỳ chí thông dã, vạn vật khuê nhi kỳ sự loại dã. Khuê chi thời dụng đại hĩ tai!",
    "dai_tuong": "Tượng viết: Thượng hỏa hạ trạch, Khuê. Quân tử dĩ đồng nhi dị.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Khuê chỉ tình trạng bất đồng quan điểm, nội bộ lục đục, ngoài mặt bằng lòng trong bụng nghi kỵ. Chỉ nên mưu cầu việc nhỏ.",
      "su_nghiep": "Đối tác và đồng sự bất hòa, chia bè kéo phái gây cản trở công việc. Cần tìm kiếm điểm chung, tôn trọng sự khác biệt để hợp tác tạm thời.",
      "tai_chinh": "Dễ xảy ra tranh chấp quyền lợi hoặc hao tài vì thiếu thống nhất. Tránh hùn hạp làm ăn lớn trong thời điểm này.",
      "tinh_cam": "Đôi lứa bất đồng sâu sắc về quan điểm sống, thường xuyên cãi vã. Cần học cách lắng nghe và bao dung, tránh áp đặt ý muốn lên người khác.",
      "thoi_van": "Vận khí trắc trở do xung đột tính chất âm dương. Quân tử giữ đạo hòa đồng nhưng không a dua theo thói đời (đồng nhi dị)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Khuê chỉ tình trạng bất đồng quan điểm, nội bộ lục đục, ngoài mặt bằng lòng trong bụng nghi kỵ. Chỉ nên mưu cầu việc nhỏ.",
      "su_nghiep": "Đối tác và đồng sự bất hòa, chia bè kéo phái gây cản trở công việc. Cần tìm kiếm điểm chung, tôn trọng sự khác biệt để hợp tác tạm thời.",
      "tai_chinh": "Dễ xảy ra tranh chấp quyền lợi hoặc hao tài vì thiếu thống nhất. Tránh hùn hạp làm ăn lớn trong thời điểm này.",
      "tinh_cam": "Đôi lứa bất đồng sâu sắc về quan điểm sống, thường xuyên cãi vã. Cần học cách lắng nghe và bao dung, tránh áp đặt ý muốn lên người khác.",
      "thoi_van": "Vận khí trắc trở do xung đột tính chất âm dương. Quân tử giữ đạo hòa đồng nhưng không a dua theo thói đời (đồng nhi dị)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：悔亡，喪馬勿逐，自復。見惡人，無咎。",
        "am_han_viet": "Sơ Cửu: Hối vong, táng mã vật trục, tự phục. Kiến ác nhân, vô cữu.",
        "dich_nghia": "Sơ Cửu: Hối hận tiêu tan, mất ngựa chớ đuổi theo, nó tự quay về. Gặp kẻ xấu, không có lỗi.",
        "tieu_tuong": "Tượng viết: Kiến ác nhân, dĩ tị cữu dã.",
        "luan_giai": "Lúc phân ly mất mát của cải chớ nóng vội tìm kiếm, sự việc sẽ tự an bài; khéo léo tiếp xúc kẻ xấu để tránh bị hãm hại.",
        "loi_khuyen": "Để mọi sự diễn ra tự nhiên, không truy đuổi những mất mát nhỏ; hòa nhã với kẻ xấu để tránh đòn thù.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：遇主于巷，無咎。",
        "am_han_viet": "Cửu Nhị: Ngộ chủ vu hạng, vô cữu.",
        "dich_nghia": "Cửu Nhị: Gặp chủ trong ngõ hẻm, không lỗi.",
        "tieu_tuong": "Tượng viết: Ngộ chủ vu hạng, vị thất đạo dã.",
        "luan_giai": "Trong cảnh chia rẽ, bất ngờ tao ngộ người tri kỷ có cùng chí hướng nơi ngõ hẻm, tháo gỡ được bế tắc.",
        "loi_khuyen": "Linh hoạt tìm kiếm sự đồng thuận qua các kênh tiếp xúc không chính thức, tạo tiền đề giải quyết mâu thuẫn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：見輿拽，其牛掣，其人天且劓，無初有終。",
        "am_han_viet": "Lục Tam: Kiến dư duệ, kỳ ngưu xế, kỳ nhân thiên thả tị, vô sơ hữu chung.",
        "dich_nghia": "Lục Tam: Thấy xe bị kéo giật lại, bò bị cản trở, người đánh xe bị xăm trán xẻo mũi, trước xấu sau tốt.",
        "tieu_tuong": "Tượng viết: Kiến dư duệ, vị bất đương dã. Vô sơ hữu chung, ngộ cương dã.",
        "luan_giai": "Bị nghi ngờ chịu nhục hình oan ức trăm bề, nhưng nhờ tấm lòng trung trinh sau cùng sẽ được minh oan và hội ngộ người hiền.",
        "loi_khuyen": "Cắn răng chịu đựng nghịch cảnh oan ức trước mắt, kiên trì giữ vững sự trong sạch thì hậu vận ắt tốt đẹp.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：睽孤，遇元夫，交孚，厲無咎。",
        "am_han_viet": "Cửu Tứ: Khuê cô, ngộ nguyên phu, giao phu, lệ vô cữu.",
        "dich_nghia": "Cửu Tứ: Trong cảnh chia rẽ cô độc, gặp bậc lương thiện nguyên phu, cùng nhau tin cậy, nguy mà không lỗi.",
        "tieu_tuong": "Tượng viết: Giao phu vô cữu, chí hành dã.",
        "luan_giai": "Dù đơn độc giữa muôn vàn nghi kỵ, nếu tìm được người cùng chí hướng và hết lòng tin cậy nhau thì vượt qua gian nguy.",
        "loi_khuyen": "Chủ động kết giao và đặt trọn niềm tin vào người có phẩm hạnh tốt để cùng nhau thoát khỏi cảnh cô lập.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：悔亡，厥宗噬膚，往何咎。",
        "am_han_viet": "Lục Ngũ: Hối vong, quyết tông phệ phu, vãng hà cữu.",
        "dich_nghia": "Lục Ngũ: Hối hận tiêu tan, người trong họ hàng cắn đứt lớp da ngăn cách để hợp lực, tiến tới có lỗi gì đâu.",
        "tieu_tuong": "Tượng viết: Quyết tông phệ phu, vãng hữu khánh dã.",
        "luan_giai": "Phá tan bức tường ngăn cách nghi kỵ giữa người thân tín để bắt tay hợp tác chặt chẽ, tạo nên bước ngoặt tốt lành.",
        "loi_khuyen": "Chủ động xóa bỏ hiểu lầm với người thân và cộng sự ruột thịt, cùng nhau gánh vác việc chung.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：睽孤，見豕負塗，載鬼一車，先張之弧，後說之弧，匪寇婚媾，往遇雨則吉。",
        "am_han_viet": "Thượng Cửu: Khuê cô, kiến thỉ phụ đồ, tái quỷ nhất xa, tiên trương chi hồ, hậu thoát chi hồ, phỉ khấu hôn cấu, vãng ngộ vũ tắc cát.",
        "dich_nghia": "Thượng Cửu: Chia rẽ cô độc tột cùng, thấy heo lấm bùn, chở đầy xe ma quỷ, trước giương cung bắn, sau mở cung buông tên, chẳng phải giặc cướp mà là bạn kết hôn, đi tới gặp mưa hòa giải thì tốt lành.",
        "tieu_tuong": "Tượng viết: Ngộ vũ chi cát, quần nghi vong dã.",
        "luan_giai": "Tâm trí đa nghi sinh ma quỷ hoang tưởng; khi hóa giải được mối nghi ngờ thì âm dương hòa hợp như cơn mưa mát lành xóa tan hận thù.",
        "loi_khuyen": "Trút bỏ mọi hoài nghi và thành kiến tiêu cực; mở lòng đón nhận thiện chí của người khác để đón nhận hòa khí.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：悔亡，喪馬勿逐，自復。見惡人，無咎。",
        "am_han_viet": "Sơ Cửu: Hối vong, táng mã vật trục, tự phục. Kiến ác nhân, vô cữu.",
        "dich_nghia": "Sơ Cửu: Hối hận tiêu tan, mất ngựa chớ đuổi theo, nó tự quay về. Gặp kẻ xấu, không có lỗi.",
        "tieu_tuong": "Tượng viết: Kiến ác nhân, dĩ tị cữu dã.",
        "luan_giai": "Lúc phân ly mất mát của cải chớ nóng vội tìm kiếm, sự việc sẽ tự an bài; khéo léo tiếp xúc kẻ xấu để tránh bị hãm hại.",
        "loi_khuyen": "Để mọi sự diễn ra tự nhiên, không truy đuổi những mất mát nhỏ; hòa nhã với kẻ xấu để tránh đòn thù.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：遇主于巷，無咎。",
        "am_han_viet": "Cửu Nhị: Ngộ chủ vu hạng, vô cữu.",
        "dich_nghia": "Cửu Nhị: Gặp chủ trong ngõ hẻm, không lỗi.",
        "tieu_tuong": "Tượng viết: Ngộ chủ vu hạng, vị thất đạo dã.",
        "luan_giai": "Trong cảnh chia rẽ, bất ngờ tao ngộ người tri kỷ có cùng chí hướng nơi ngõ hẻm, tháo gỡ được bế tắc.",
        "loi_khuyen": "Linh hoạt tìm kiếm sự đồng thuận qua các kênh tiếp xúc không chính thức, tạo tiền đề giải quyết mâu thuẫn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：見輿拽，其牛掣，其人天且劓，無初有終。",
        "am_han_viet": "Lục Tam: Kiến dư duệ, kỳ ngưu xế, kỳ nhân thiên thả tị, vô sơ hữu chung.",
        "dich_nghia": "Lục Tam: Thấy xe bị kéo giật lại, bò bị cản trở, người đánh xe bị xăm trán xẻo mũi, trước xấu sau tốt.",
        "tieu_tuong": "Tượng viết: Kiến dư duệ, vị bất đương dã. Vô sơ hữu chung, ngộ cương dã.",
        "luan_giai": "Bị nghi ngờ chịu nhục hình oan ức trăm bề, nhưng nhờ tấm lòng trung trinh sau cùng sẽ được minh oan và hội ngộ người hiền.",
        "loi_khuyen": "Cắn răng chịu đựng nghịch cảnh oan ức trước mắt, kiên trì giữ vững sự trong sạch thì hậu vận ắt tốt đẹp.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：睽孤，遇元夫，交孚，厲無咎。",
        "am_han_viet": "Cửu Tứ: Khuê cô, ngộ nguyên phu, giao phu, lệ vô cữu.",
        "dich_nghia": "Cửu Tứ: Trong cảnh chia rẽ cô độc, gặp bậc lương thiện nguyên phu, cùng nhau tin cậy, nguy mà không lỗi.",
        "tieu_tuong": "Tượng viết: Giao phu vô cữu, chí hành dã.",
        "luan_giai": "Dù đơn độc giữa muôn vàn nghi kỵ, nếu tìm được người cùng chí hướng và hết lòng tin cậy nhau thì vượt qua gian nguy.",
        "loi_khuyen": "Chủ động kết giao và đặt trọn niềm tin vào người có phẩm hạnh tốt để cùng nhau thoát khỏi cảnh cô lập.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：悔亡，厥宗噬膚，往何咎。",
        "am_han_viet": "Lục Ngũ: Hối vong, quyết tông phệ phu, vãng hà cữu.",
        "dich_nghia": "Lục Ngũ: Hối hận tiêu tan, người trong họ hàng cắn đứt lớp da ngăn cách để hợp lực, tiến tới có lỗi gì đâu.",
        "tieu_tuong": "Tượng viết: Quyết tông phệ phu, vãng hữu khánh dã.",
        "luan_giai": "Phá tan bức tường ngăn cách nghi kỵ giữa người thân tín để bắt tay hợp tác chặt chẽ, tạo nên bước ngoặt tốt lành.",
        "loi_khuyen": "Chủ động xóa bỏ hiểu lầm với người thân và cộng sự ruột thịt, cùng nhau gánh vác việc chung.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：睽孤，見豕負塗，載鬼一車，先張之弧，後說之弧，匪寇婚媾，往遇雨則吉。",
        "am_han_viet": "Thượng Cửu: Khuê cô, kiến thỉ phụ đồ, tái quỷ nhất xa, tiên trương chi hồ, hậu thoát chi hồ, phỉ khấu hôn cấu, vãng ngộ vũ tắc cát.",
        "dich_nghia": "Thượng Cửu: Chia rẽ cô độc tột cùng, thấy heo lấm bùn, chở đầy xe ma quỷ, trước giương cung bắn, sau mở cung buông tên, chẳng phải giặc cướp mà là bạn kết hôn, đi tới gặp mưa hòa giải thì tốt lành.",
        "tieu_tuong": "Tượng viết: Ngộ vũ chi cát, quần nghi vong dã.",
        "luan_giai": "Tâm trí đa nghi sinh ma quỷ hoang tưởng; khi hóa giải được mối nghi ngờ thì âm dương hòa hợp như cơn mưa mát lành xóa tan hận thù.",
        "loi_khuyen": "Trút bỏ mọi hoài nghi và thành kiến tiêu cực; mở lòng đón nhận thiện chí của người khác để đón nhận hòa khí.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "39": {
    "id": 39,
    "code": "001010",
    "name": "Thủy Sơn Kiển",
    "alias": "Thủy Sơn Kiển",
    "chinese": "蹇",
    "pinyin": "Jiǎn",
    "short_meaning": "Hiểm nạn trước mặt, núi chắn vực sâu, cần phản tỉnh tu dưỡng đức hạnh",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 3.5,
    "score": 3.5,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "蹇：利西南，不利東北；利見大人，貞吉。",
      "am_han_viet": "Kiển: Lợi tây nam, bất lợi đông bắc; lợi kiến đại nhân, trinh cát.",
      "dich_nghia": "Quẻ Kiển: Lợi ở phương tây nam, không lợi ở phương đông bắc; lợi về việc ra mắt bậc đại nhân, giữ chính bền thì tốt.",
      "thoan_truyen": "Thoán viết: Kiển, nan dã, hiểm tại tiền dã. Kiến hiểm nhi năng chỉ, tri hĩ tai! Kiển lợi tây nam, vãng đắc trung dã; bất lợi đông bắc, kỳ đạo cùng dã. Lợi kiến đại nhân, vãng hữu công dã. Trinh cát, đại hiểm dã. Kiển chi thời dụng đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Kiển: Lợi ở phương tây nam, không lợi ở phương đông bắc; lợi về việc ra mắt bậc đại nhân, giữ chính bền thì tốt.",
    "thuan_truyen": "Thoán viết: Kiển, nan dã, hiểm tại tiền dã. Kiến hiểm nhi năng chỉ, tri hĩ tai! Kiển lợi tây nam, vãng đắc trung dã; bất lợi đông bắc, kỳ đạo cùng dã. Lợi kiến đại nhân, vãng hữu công dã. Trinh cát, đại hiểm dã. Kiển chi thời dụng đại hĩ tai!",
    "dai_tuong": "Tượng viết: Sơn thượng hữu thủy, Kiển. Quân tử dĩ phản thân tu đức.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Kiển là lúc hiểm nguy bủa vây, phía trước là đầm sâu vực thẳm. Thấy nguy hiểm mà biết dừng lại là kẻ có trí tuệ lớn.",
      "su_nghiep": "Dự án lâm vào bế tắc toàn diện do ngoại cảnh trắc trở. Dừng ngay kế hoạch mở rộng, tìm kiếm sự tư vấn của bậc tiền bối lão thành.",
      "tai_chinh": "Dòng tiền tắc nghẽn, nợ nần khó thu hồi. Cần cơ cấu lại tài chính, tiết kiệm tối đa và tránh xa mọi hoạt động đầu cơ rủi ro.",
      "tinh_cam": "Tình duyên trắc trở muôn phần, gia đình hai bên phản đối kịch liệt. Cần nhẫn nại tháo gỡ từng nút thắt, không hành động bồng bột nông nổi.",
      "thoi_van": "Vận khí đình trệ gian nan. Hãy quay về phản tỉnh nội tâm, tu dưỡng đức hạnh và củng cố nội lực chờ ngày thông suốt."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Kiển là lúc hiểm nguy bủa vây, phía trước là đầm sâu vực thẳm. Thấy nguy hiểm mà biết dừng lại là kẻ có trí tuệ lớn.",
      "su_nghiep": "Dự án lâm vào bế tắc toàn diện do ngoại cảnh trắc trở. Dừng ngay kế hoạch mở rộng, tìm kiếm sự tư vấn của bậc tiền bối lão thành.",
      "tai_chinh": "Dòng tiền tắc nghẽn, nợ nần khó thu hồi. Cần cơ cấu lại tài chính, tiết kiệm tối đa và tránh xa mọi hoạt động đầu cơ rủi ro.",
      "tinh_cam": "Tình duyên trắc trở muôn phần, gia đình hai bên phản đối kịch liệt. Cần nhẫn nại tháo gỡ từng nút thắt, không hành động bồng bột nông nổi.",
      "thoi_van": "Vận khí đình trệ gian nan. Hãy quay về phản tỉnh nội tâm, tu dưỡng đức hạnh và củng cố nội lực chờ ngày thông suốt."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：往蹇，來譽。",
        "am_han_viet": "Sơ Lục: Vãng kiển, lai dự.",
        "dich_nghia": "Sơ Lục: Tiến đi thì gian nan trắc trở, quay lại thì được khen ngợi.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai dự, nghi đãi dã.",
        "luan_giai": "Thấy hiểm nguy phía trước biết dừng lại không mù quáng lao vào, bảo toàn được lực lượng nên được người đời ngợi khen.",
        "loi_khuyen": "Dừng lại kịp thời trước hiểm cảnh, tạm hoãn mọi chuyến đi hay dự án mới để chờ thời cơ thuận lợi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：王臣蹇蹇，匪躬之故。",
        "am_han_viet": "Lục Nhị: Vương thần kiển kiển, phỉ cung chi cố.",
        "dich_nghia": "Lục Nhị: Bề tôi của vua dấn thân vào muôn vàn gian nan, chẳng phải vì lợi ích của riêng mình.",
        "tieu_tuong": "Tượng viết: Vương thần kiển kiển, chung vô vưu dã.",
        "luan_giai": "Vì nghĩa lớn và bổn phận cứu nạn mà liều mình vượt gian lao, tấm lòng son sắt không mưu lợi tư riêng nên không hề có lỗi.",
        "loi_khuyen": "Hết lòng cống hiến vì tập thể và sứ mệnh chung, lòng trung thành tận tụy sẽ giúp bạn vượt qua mọi nghịch cảnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：往蹇，來反。",
        "am_han_viet": "Cửu Tam: Vãng kiển, lai phản.",
        "dich_nghia": "Cửu Tam: Tiến đi thì gian nan, quay trở về chốn cũ thì ấm êm.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai phản, nội hỉ chi dã.",
        "luan_giai": "Tiến lên chỉ rước lấy hiểm họa, quay về che chở cho người nhà nơi hậu phương thì trong ấm ngoài êm, lòng vui mừng.",
        "loi_khuyen": "Quay về củng cố hậu phương và bảo bọc những người phụ thuộc, không nên mạo hiểm dấn sâu vào cạm bẫy.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：往蹇，來連。",
        "am_han_viet": "Lục Tứ: Vãng kiển, lai liên.",
        "dich_nghia": "Lục Tứ: Tiến đi thì gian nan, trở lại thì liên kết được đồng minh vững chắc.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai liên, đương vị thực dã.",
        "luan_giai": "Một mình tiến lên không xuể, quay lại kết nối với các bạn đồng hành tạo thành khối liên minh vững chắc cùng ứng phó gian khó.",
        "loi_khuyen": "Tìm kiếm sự liên minh và đồng lòng từ các cộng sự xung quanh, hiệp lực đoàn kết để cùng vượt qua khủng hoảng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：大蹇，朋來。",
        "am_han_viet": "Cửu Ngũ: Đại kiển, bằng lai.",
        "dich_nghia": "Cửu Ngũ: Gian nan nguy hiểm tột cùng, bạn bè khắp nơi kéo đến giúp đỡ.",
        "tieu_tuong": "Tượng viết: Đại kiển bằng lai, dĩ trung tiết dã.",
        "luan_giai": "Đang ở trung tâm của cơn đại nạn hiểm nghèo nhưng nhờ đức trung chính nên được hiền tài bốn phương quy tụ giải cứu.",
        "loi_khuyen": "Giữ vững tinh thần quả cảm và đức độ chính trực, quý nhân và bạn bè tốt sẽ tự tìm đến tương trợ giải vây.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：往蹇，來碩，吉，利見大人。",
        "am_han_viet": "Thượng Lục: Vãng kiển, lai thạc, cát, lợi kiến đại nhân.",
        "dich_nghia": "Thượng Lục: Tiến đi thì gian nan, quay lại thì thành tựu to lớn, tốt lành, lợi về việc ra mắt bậc đại nhân.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai thạc, chí tại nội dã. Lợi kiến đại nhân, dĩ tòng quý dã.",
        "luan_giai": "Thời điểm gian nan sắp qua đi, quay lại giúp đỡ người trong thiên hạ gặt hái thành công vang dội, cùng đại nhân lập nghiệp lớn.",
        "loi_khuyen": "Tìm đến bậc minh sư hoặc người lãnh đạo tài đức vẹn toàn để cùng nhau tái thiết sự nghiệp sau cơn gian khó.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：往蹇，來譽。",
        "am_han_viet": "Sơ Lục: Vãng kiển, lai dự.",
        "dich_nghia": "Sơ Lục: Tiến đi thì gian nan trắc trở, quay lại thì được khen ngợi.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai dự, nghi đãi dã.",
        "luan_giai": "Thấy hiểm nguy phía trước biết dừng lại không mù quáng lao vào, bảo toàn được lực lượng nên được người đời ngợi khen.",
        "loi_khuyen": "Dừng lại kịp thời trước hiểm cảnh, tạm hoãn mọi chuyến đi hay dự án mới để chờ thời cơ thuận lợi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：王臣蹇蹇，匪躬之故。",
        "am_han_viet": "Lục Nhị: Vương thần kiển kiển, phỉ cung chi cố.",
        "dich_nghia": "Lục Nhị: Bề tôi của vua dấn thân vào muôn vàn gian nan, chẳng phải vì lợi ích của riêng mình.",
        "tieu_tuong": "Tượng viết: Vương thần kiển kiển, chung vô vưu dã.",
        "luan_giai": "Vì nghĩa lớn và bổn phận cứu nạn mà liều mình vượt gian lao, tấm lòng son sắt không mưu lợi tư riêng nên không hề có lỗi.",
        "loi_khuyen": "Hết lòng cống hiến vì tập thể và sứ mệnh chung, lòng trung thành tận tụy sẽ giúp bạn vượt qua mọi nghịch cảnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：往蹇，來反。",
        "am_han_viet": "Cửu Tam: Vãng kiển, lai phản.",
        "dich_nghia": "Cửu Tam: Tiến đi thì gian nan, quay trở về chốn cũ thì ấm êm.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai phản, nội hỉ chi dã.",
        "luan_giai": "Tiến lên chỉ rước lấy hiểm họa, quay về che chở cho người nhà nơi hậu phương thì trong ấm ngoài êm, lòng vui mừng.",
        "loi_khuyen": "Quay về củng cố hậu phương và bảo bọc những người phụ thuộc, không nên mạo hiểm dấn sâu vào cạm bẫy.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：往蹇，來連。",
        "am_han_viet": "Lục Tứ: Vãng kiển, lai liên.",
        "dich_nghia": "Lục Tứ: Tiến đi thì gian nan, trở lại thì liên kết được đồng minh vững chắc.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai liên, đương vị thực dã.",
        "luan_giai": "Một mình tiến lên không xuể, quay lại kết nối với các bạn đồng hành tạo thành khối liên minh vững chắc cùng ứng phó gian khó.",
        "loi_khuyen": "Tìm kiếm sự liên minh và đồng lòng từ các cộng sự xung quanh, hiệp lực đoàn kết để cùng vượt qua khủng hoảng.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：大蹇，朋來。",
        "am_han_viet": "Cửu Ngũ: Đại kiển, bằng lai.",
        "dich_nghia": "Cửu Ngũ: Gian nan nguy hiểm tột cùng, bạn bè khắp nơi kéo đến giúp đỡ.",
        "tieu_tuong": "Tượng viết: Đại kiển bằng lai, dĩ trung tiết dã.",
        "luan_giai": "Đang ở trung tâm của cơn đại nạn hiểm nghèo nhưng nhờ đức trung chính nên được hiền tài bốn phương quy tụ giải cứu.",
        "loi_khuyen": "Giữ vững tinh thần quả cảm và đức độ chính trực, quý nhân và bạn bè tốt sẽ tự tìm đến tương trợ giải vây.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：往蹇，來碩，吉，利見大人。",
        "am_han_viet": "Thượng Lục: Vãng kiển, lai thạc, cát, lợi kiến đại nhân.",
        "dich_nghia": "Thượng Lục: Tiến đi thì gian nan, quay lại thì thành tựu to lớn, tốt lành, lợi về việc ra mắt bậc đại nhân.",
        "tieu_tuong": "Tượng viết: Vãng kiển lai thạc, chí tại nội dã. Lợi kiến đại nhân, dĩ tòng quý dã.",
        "luan_giai": "Thời điểm gian nan sắp qua đi, quay lại giúp đỡ người trong thiên hạ gặt hái thành công vang dội, cùng đại nhân lập nghiệp lớn.",
        "loi_khuyen": "Tìm đến bậc minh sư hoặc người lãnh đạo tài đức vẹn toàn để cùng nhau tái thiết sự nghiệp sau cơn gian khó.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "40": {
    "id": 40,
    "code": "010100",
    "name": "Lôi Thủy Giải",
    "alias": "Lôi Thủy Giải",
    "chinese": "解",
    "pinyin": "Xiè",
    "short_meaning": "Nguy nan giải tỏa, mưa sấm tan biến, khoan dung đại xá cho muôn loài",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 8.0,
    "score": 8.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "解：利西南，無所往，其來復吉。有攸往，夙吉。",
      "am_han_viet": "Giải: Lợi tây nam, vô sở vãng, kỳ lai phục cát. Hữu du vãng, túc cát.",
      "dich_nghia": "Quẻ Giải: Lợi ở phương tây nam, không có nơi nào phải đến thì trở lại yên ổn tốt lành. Có nơi phải đến thì đi sớm tốt lành.",
      "thoan_truyen": "Thoán viết: Giải, hiểm dĩ động, động nhi miễn hồ hiểm, Giải. Giải lợi tây nam, vãng đắc chúng dã; kỳ lai phục cát, nãi đắc trung dã; hữu du vãng túc cát, vãng hữu công dã. Thiên địa giải nhi lôi vũ tác, lôi vũ tác nhi bách quả thảo mộc giai giáp bách. Giải chi thời nghĩa đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Giải: Lợi ở phương tây nam, không có nơi nào phải đến thì trở lại yên ổn tốt lành. Có nơi phải đến thì đi sớm tốt lành.",
    "thuan_truyen": "Thoán viết: Giải, hiểm dĩ động, động nhi miễn hồ hiểm, Giải. Giải lợi tây nam, vãng đắc chúng dã; kỳ lai phục cát, nãi đắc trung dã; hữu du vãng túc cát, vãng hữu công dã. Thiên địa giải nhi lôi vũ tác, lôi vũ tác nhi bách quả thảo mộc giai giáp bách. Giải chi thời nghĩa đại hĩ tai!",
    "dai_tuong": "Tượng viết: Lôi vũ tác, Giải. Quân tử dĩ xá quá hữu tội.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Giải tượng trưng cho sự tan biến của bế tắc, nguy nan được cởi trói như cơn mưa rào sau ngày nắng hạn giải thoát muôn cây cỏ.",
      "su_nghiep": "Công việc thoát khỏi bế tắc, các vướng mắc pháp lý và bất đồng được tháo gỡ êm xuôi. Cần hành động quyết đoán giải quyết dứt điểm tàn dư.",
      "tai_chinh": "Dòng vốn lưu thông trở lại, giải quyết xong các khoản nợ đọng. Nhanh chóng nắm bắt cơ hội kinh doanh mới mở ra.",
      "tinh_cam": "Hiểu lầm bấy lâu được hóa giải hoàn toàn, tình cảm hàn gắn nồng ấm. Bao dung tha thứ cho những lỗi lầm cũ của đối phương.",
      "thoi_van": "Vận khí hanh thông trở lại. Bậc quân tử noi theo sấm mưa giải hạn mà khoan dung tha thứ lỗi lầm cho kẻ dưới, đem lại thái bình."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Giải tượng trưng cho sự tan biến của bế tắc, nguy nan được cởi trói như cơn mưa rào sau ngày nắng hạn giải thoát muôn cây cỏ.",
      "su_nghiep": "Công việc thoát khỏi bế tắc, các vướng mắc pháp lý và bất đồng được tháo gỡ êm xuôi. Cần hành động quyết đoán giải quyết dứt điểm tàn dư.",
      "tai_chinh": "Dòng vốn lưu thông trở lại, giải quyết xong các khoản nợ đọng. Nhanh chóng nắm bắt cơ hội kinh doanh mới mở ra.",
      "tinh_cam": "Hiểu lầm bấy lâu được hóa giải hoàn toàn, tình cảm hàn gắn nồng ấm. Bao dung tha thứ cho những lỗi lầm cũ của đối phương.",
      "thoi_van": "Vận khí hanh thông trở lại. Bậc quân tử noi theo sấm mưa giải hạn mà khoan dung tha thứ lỗi lầm cho kẻ dưới, đem lại thái bình."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：無咎。",
        "am_han_viet": "Sơ Lục: Vô cữu.",
        "dich_nghia": "Sơ Lục: Không có lỗi lầm gì.",
        "tieu_tuong": "Tượng viết: Cương nhu chi tế, nghĩa vô cữu dã.",
        "luan_giai": "Ngay từ đầu đã được giải thoát khỏi nguy nan, nghỉ ngơi dưỡng sức trong sự an bình tuyệt đối.",
        "loi_khuyen": "Nghỉ ngơi tĩnh dưỡng sau biến cố, không cần băn khoăn lo nghĩ hay hành động vội vàng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：田獲三狐，得黃矢，貞吉。",
        "am_han_viet": "Cửu Nhị: Điền hoạch tam hồ, đắc hoàng thỉ, trinh cát.",
        "dich_nghia": "Cửu Nhị: Đi săn bắt được ba con cáo, được mũi tên vàng, giữ chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, đắc trung đạo dã.",
        "luan_giai": "Dùng đạo trung chính diệt trừ bọn tiểu nhân xu nịnh xảo quyệt (bắt ba con cáo), lập công lao rạng rỡ cho đời.",
        "loi_khuyen": "Thẳng thắn bài trừ thói xu nịnh giả dối trong nội bộ, giữ vững nguyên tắc trung thực vàng ngọc.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：負且乘，致寇至，貞吝。",
        "am_han_viet": "Lục Tam: Phụ thả thừa, trí khấu chí, trinh lận.",
        "dich_nghia": "Lục Tam: Kẻ gánh vác mang vác mà lại ngồi trên xe ngựa, chuốc lấy giặc cướp kéo đến, cố chấp thì đáng thẹn.",
        "tieu_tuong": "Tượng viết: Phụ thả thừa, diệc khả xú dã. Dĩ ngã phụ dũng, tri khấu chí dã.",
        "luan_giai": "Tài mọn đức mỏng mà thích ngồi ghế cao sang phô trương của cải, tất sẽ chuốc lấy trộm cướp rình rập hãm hại.",
        "loi_khuyen": "Biết rõ vị trí và năng lực thực tế của mình, chớ nên khoe khoang của cải địa vị kẻo tự rước lấy tai ương cướp bóc.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：解而拇，朋至斯孚。",
        "am_han_viet": "Cửu Tứ: Giải nhi mẫu, bằng chí tư phu.",
        "dich_nghia": "Cửu Tứ: Giải thoát khỏi ngón chân cái đang vướng bận, bạn bè tri kỷ ắt đến cùng tin cậy.",
        "tieu_tuong": "Tượng viết: Giải nhi mẫu, vị bất đương dã.",
        "luan_giai": "Dứt khoát cắt đứt quan hệ với phường tiểu nhân bám víu dưới trướng thì những người bạn chân chính tài đức mới tìm đến giúp sức.",
        "loi_khuyen": "Cắt đứt ngay mối quan hệ với những kẻ ăn bám tiêu cực, tạo không gian đón nhận những cộng sự ưu tú đáng tin cậy.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：君子維有解，吉；有孚于小人。",
        "am_han_viet": "Lục Ngũ: Quân tử duy hữu giải, cát; hữu phu vu tiểu nhân.",
        "dich_nghia": "Lục Ngũ: Người quân tử biết cách cởi mở giải thoát, tốt lành; khiến cho kẻ tiểu nhân cũng phải tin phục mà tự rút lui.",
        "tieu_tuong": "Tượng viết: Quân tử hữu giải, tiểu nhân thoái dã.",
        "luan_giai": "Lấy đức độ chân thành và quyết tâm cải cách để giải phóng bế tắc, kẻ tiểu nhân tự thấy thẹn mà rút lui.",
        "loi_khuyen": "Dùng đường lối quang minh chính đại để giải quyết mâu thuẫn, cảm hóa cả những người đối lập.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：公用射隼于高墉之上，獲之，無不利。",
        "am_han_viet": "Thượng Lục: Công dụng xạ chuẩn vu cao dong chi thượng, hoạch chi, vô bất lợi.",
        "dich_nghia": "Thượng Lục: Bậc vương công bắn chim cắt trên bức tường thành cao, bắn trúng hạ gục nó, chẳng có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Công dụng xạ chuẩn, dĩ giải bội dã.",
        "luan_giai": "Thời cơ chín muồi, tung đòn chuẩn xác tiêu diệt kẻ cầm đầu phản nghịch ngoan cố nhất, dọn sạch mọi hiểm họa cho xã tắc.",
        "loi_khuyen": "Chuẩn bị kỹ càng và ra tay dứt khoát loại bỏ triệt để mối nguy hại mấu chốt cuối cùng.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：無咎。",
        "am_han_viet": "Sơ Lục: Vô cữu.",
        "dich_nghia": "Sơ Lục: Không có lỗi lầm gì.",
        "tieu_tuong": "Tượng viết: Cương nhu chi tế, nghĩa vô cữu dã.",
        "luan_giai": "Ngay từ đầu đã được giải thoát khỏi nguy nan, nghỉ ngơi dưỡng sức trong sự an bình tuyệt đối.",
        "loi_khuyen": "Nghỉ ngơi tĩnh dưỡng sau biến cố, không cần băn khoăn lo nghĩ hay hành động vội vàng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：田獲三狐，得黃矢，貞吉。",
        "am_han_viet": "Cửu Nhị: Điền hoạch tam hồ, đắc hoàng thỉ, trinh cát.",
        "dich_nghia": "Cửu Nhị: Đi săn bắt được ba con cáo, được mũi tên vàng, giữ chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, đắc trung đạo dã.",
        "luan_giai": "Dùng đạo trung chính diệt trừ bọn tiểu nhân xu nịnh xảo quyệt (bắt ba con cáo), lập công lao rạng rỡ cho đời.",
        "loi_khuyen": "Thẳng thắn bài trừ thói xu nịnh giả dối trong nội bộ, giữ vững nguyên tắc trung thực vàng ngọc.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：負且乘，致寇至，貞吝。",
        "am_han_viet": "Lục Tam: Phụ thả thừa, trí khấu chí, trinh lận.",
        "dich_nghia": "Lục Tam: Kẻ gánh vác mang vác mà lại ngồi trên xe ngựa, chuốc lấy giặc cướp kéo đến, cố chấp thì đáng thẹn.",
        "tieu_tuong": "Tượng viết: Phụ thả thừa, diệc khả xú dã. Dĩ ngã phụ dũng, tri khấu chí dã.",
        "luan_giai": "Tài mọn đức mỏng mà thích ngồi ghế cao sang phô trương của cải, tất sẽ chuốc lấy trộm cướp rình rập hãm hại.",
        "loi_khuyen": "Biết rõ vị trí và năng lực thực tế của mình, chớ nên khoe khoang của cải địa vị kẻo tự rước lấy tai ương cướp bóc.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：解而拇，朋至斯孚。",
        "am_han_viet": "Cửu Tứ: Giải nhi mẫu, bằng chí tư phu.",
        "dich_nghia": "Cửu Tứ: Giải thoát khỏi ngón chân cái đang vướng bận, bạn bè tri kỷ ắt đến cùng tin cậy.",
        "tieu_tuong": "Tượng viết: Giải nhi mẫu, vị bất đương dã.",
        "luan_giai": "Dứt khoát cắt đứt quan hệ với phường tiểu nhân bám víu dưới trướng thì những người bạn chân chính tài đức mới tìm đến giúp sức.",
        "loi_khuyen": "Cắt đứt ngay mối quan hệ với những kẻ ăn bám tiêu cực, tạo không gian đón nhận những cộng sự ưu tú đáng tin cậy.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：君子維有解，吉；有孚于小人。",
        "am_han_viet": "Lục Ngũ: Quân tử duy hữu giải, cát; hữu phu vu tiểu nhân.",
        "dich_nghia": "Lục Ngũ: Người quân tử biết cách cởi mở giải thoát, tốt lành; khiến cho kẻ tiểu nhân cũng phải tin phục mà tự rút lui.",
        "tieu_tuong": "Tượng viết: Quân tử hữu giải, tiểu nhân thoái dã.",
        "luan_giai": "Lấy đức độ chân thành và quyết tâm cải cách để giải phóng bế tắc, kẻ tiểu nhân tự thấy thẹn mà rút lui.",
        "loi_khuyen": "Dùng đường lối quang minh chính đại để giải quyết mâu thuẫn, cảm hóa cả những người đối lập.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：公用射隼于高墉之上，獲之，無不利。",
        "am_han_viet": "Thượng Lục: Công dụng xạ chuẩn vu cao dong chi thượng, hoạch chi, vô bất lợi.",
        "dich_nghia": "Thượng Lục: Bậc vương công bắn chim cắt trên bức tường thành cao, bắn trúng hạ gục nó, chẳng có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Công dụng xạ chuẩn, dĩ giải bội dã.",
        "luan_giai": "Thời cơ chín muồi, tung đòn chuẩn xác tiêu diệt kẻ cầm đầu phản nghịch ngoan cố nhất, dọn sạch mọi hiểm họa cho xã tắc.",
        "loi_khuyen": "Chuẩn bị kỹ càng và ra tay dứt khoát loại bỏ triệt để mối nguy hại mấu chốt cuối cùng.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "41": {
    "id": 41,
    "code": "110001",
    "name": "Sơn Trạch Tổn",
    "alias": "Sơn Trạch Tổn",
    "chinese": "損",
    "pinyin": "Sǔn",
    "short_meaning": "Bớt dưới thêm trên, nén lòng dục vọng, hy sinh tạm thời để hưởng phúc dài lâu",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 7.5,
    "score": 7.5,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "損：有孚，元吉，無咎，可貞，利有攸往。曷之用，二簋可用享。",
      "am_han_viet": "Tổn: Hữu phu, nguyên cát, vô cữu, khả trinh, lợi hữu du vãng. Hạt chi dụng, nhị quỹ khả dụng hưởng.",
      "dich_nghia": "Quẻ Tổn: Có lòng thành tín, rất tốt lành, không lỗi, có thể giữ chính bền, lợi về việc tiến hành mưu sự. Dùng việc gì, chỉ cần hai giỏ tre cúng tế cũng được thần linh chứng giám.",
      "thoan_truyen": "Thoán viết: Tổn, tổn hạ ích thượng, kỳ đạo thượng hành. Tổn hữu phu, nguyên cát, vô cữu, khả trinh, lợi hữu du vãng. Hạt chi dụng, nhị quỹ khả dụng hưởng, nhị quỹ ứng hữu thời, tổn cương ích nhu ứng hữu thời. Tổn ích doanh hư, dữ thời giai hành!"
    },
    "thuan_tu": "Quẻ Tổn: Có lòng thành tín, rất tốt lành, không lỗi, có thể giữ chính bền, lợi về việc tiến hành mưu sự. Dùng việc gì, chỉ cần hai giỏ tre cúng tế cũng được thần linh chứng giám.",
    "thuan_truyen": "Thoán viết: Tổn, tổn hạ ích thượng, kỳ đạo thượng hành. Tổn hữu phu, nguyên cát, vô cữu, khả trinh, lợi hữu du vãng. Hạt chi dụng, nhị quỹ khả dụng hưởng, nhị quỹ ứng hữu thời, tổn cương ích nhu ứng hữu thời. Tổn ích doanh hư, dữ thời giai hành!",
    "dai_tuong": "Tượng viết: Sơn hạ hữu trạch, Tổn. Quân tử dĩ trừng phẫn trất dục.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tổn dạy đạo lý bớt dưới thêm trên, biết tiết chế ham muốn dục vọng và chấp nhận thiệt thòi ngắn hạn vì đại cuộc lâu dài.",
      "su_nghiep": "Chấp nhận cắt giảm chi phí không cần thiết, tái cơ cấu tinh gọn bộ máy. Đầu tư cho nghiên cứu đào tạo và con người sẽ gặt hái quả ngọt sau này.",
      "tai_chinh": "Tài chính cần thắt lưng buộc bụng, tiết kiệm chi tiêu tối đa. Hạn chế mua sắm hoang phí, tích lũy tài lực để chuẩn bị cho bước tiến mới.",
      "tinh_cam": "Cần biết hy sinh cái tôi cá nhân, nhường nhịn và chăm sóc bạn đời nhiều hơn để bồi đắp tình cảm gia đình hòa thuận.",
      "thoi_van": "Vận khí thử thách bản lĩnh tu dưỡng. Quân tử noi theo núi đầm mà nén cơn giận dữ (trừng phẫn), ngăn chặn lòng dục vọng (trất dục)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tổn dạy đạo lý bớt dưới thêm trên, biết tiết chế ham muốn dục vọng và chấp nhận thiệt thòi ngắn hạn vì đại cuộc lâu dài.",
      "su_nghiep": "Chấp nhận cắt giảm chi phí không cần thiết, tái cơ cấu tinh gọn bộ máy. Đầu tư cho nghiên cứu đào tạo và con người sẽ gặt hái quả ngọt sau này.",
      "tai_chinh": "Tài chính cần thắt lưng buộc bụng, tiết kiệm chi tiêu tối đa. Hạn chế mua sắm hoang phí, tích lũy tài lực để chuẩn bị cho bước tiến mới.",
      "tinh_cam": "Cần biết hy sinh cái tôi cá nhân, nhường nhịn và chăm sóc bạn đời nhiều hơn để bồi đắp tình cảm gia đình hòa thuận.",
      "thoi_van": "Vận khí thử thách bản lĩnh tu dưỡng. Quân tử noi theo núi đầm mà nén cơn giận dữ (trừng phẫn), ngăn chặn lòng dục vọng (trất dục)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：已事遄往，無咎，酌損之。",
        "am_han_viet": "Sơ Cửu: Dĩ sự chuyên vãng, vô cữu, chước tổn chi.",
        "dich_nghia": "Sơ Cửu: Xong việc của mình thì nhanh chóng đi giúp người, không lỗi, cần châm chước giảm bớt cho vừa phải.",
        "tieu_tuong": "Tượng viết: Dĩ sự chuyên vãng, thượng hợp chí dã.",
        "luan_giai": "Nhiệt tình giúp đỡ người trên khi xong việc riêng, nhưng phải biết chừng mực kẻo làm tổn hại quá mức đến bản thân.",
        "loi_khuyen": "Giúp đỡ người khác một cách chừng mực và khôn ngoan, không để việc công xao nhãng việc cơ bản của mình.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：利貞，征凶，弗損益之。",
        "am_han_viet": "Cửu Nhị: Lợi trinh, chinh hung, phất tổn ích chi.",
        "dich_nghia": "Cửu Nhị: Giữ chính bền thì có lợi, vội tiến thì hung, chẳng cần tổn hại mình mà vẫn giúp ích được người.",
        "tieu_tuong": "Tượng viết: Cửu nhị lợi trinh, trung dĩ vi chí dã.",
        "luan_giai": "Giữ vững nhân cách phẩm giá của mình mới thực sự đem lại lợi ích lâu dài cho người khác, không hạ mình luồn cúi vô lối.",
        "loi_khuyen": "Bảo tồn lòng tự trọng và nguyên tắc đạo đức, giúp người bằng thực tài chứ không nịnh hót hạ giá trị bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：三人行，則損一人；一人行，則得其友。",
        "am_han_viet": "Lục Tam: Tam nhân hành, tắc tổn nhất nhân; nhất nhân hành, tắc đắc kỳ hữu.",
        "dich_nghia": "Lục Tam: Ba người cùng đi, tất phải bớt một người; một người đi lẻ loi, tất sẽ gặp được bạn tri âm.",
        "tieu_tuong": "Tượng viết: Nhất nhân hành, tam tắc nghi dã.",
        "luan_giai": "Đạo lý chuyên nhất trong quan hệ đối tác và tình duyên: ba người dễ sinh nghi kỵ ghen tuông, chuyên tâm một lòng ắt tìm thấy tri kỷ.",
        "loi_khuyen": "Thu gọn nhóm hợp tác vào những nhân sự then chốt nhất; trong tình cảm cần sự chung thủy sắt son một đối một.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：損其疾，使遄有喜，無咎。",
        "am_han_viet": "Lục Tứ: Tổn kỳ tật, sử chuyên hữu hỉ, vô cữu.",
        "dich_nghia": "Lục Tứ: Trừ bỏ tật bệnh lầm lỗi của mình, khiến cho niềm vui chóng đến, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tổn kỳ tật, diệc khả hỉ dã.",
        "luan_giai": "Chủ động sửa chữa khuyết điểm và thói hư tật xấu của bản thân, niềm vui và may mắn sẽ nhanh chóng tìm về.",
        "loi_khuyen": "Dũng cảm nhận diện và cắt bỏ những thói quen tiêu cực hay khuyết điểm trong công việc để tiến bộ nhanh chóng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：或益之，十朋之龜弗克違，元吉。",
        "am_han_viet": "Lục Ngũ: Hoặc ích chi, thập bằng chi quy phất khắc vi, nguyên cát.",
        "dich_nghia": "Lục Ngũ: Có người giúp ích thêm cho, rùa thần trị giá mười bằng cũng không dám trái mệnh bói, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ nguyên cát, tự thượng hữu dã.",
        "luan_giai": "Nhờ đức khiêm nhường chịu thiệt thòi mà được trời đất và lòng người chung tay ban phúc lớn, điều cát lành không gì ngăn cản nổi.",
        "loi_khuyen": "Khiêm tốn đón nhận phúc lộc và sự giúp đỡ từ muôn người; phước đức tích tụ sẽ đem lại thịnh vượng bền vững.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：弗損益之，無咎，貞吉，利有攸往，得臣無家。",
        "am_han_viet": "Thượng Cửu: Phất tổn ích chi, vô cữu, trinh cát, lợi hữu du vãng, đắc thần vô gia.",
        "dich_nghia": "Thượng Cửu: Chẳng cần bớt của ai mà vẫn làm lợi cho thiên hạ, không lỗi, giữ chính thì tốt, lợi về việc mưu sự, được người dưới hết lòng phò tá mà quên nhà riêng.",
        "tieu_tuong": "Tượng viết: Phất tổn ích chi, đại đắc chí dã.",
        "luan_giai": "Đạt tới cảnh giới làm lợi cho muôn dân mà không tổn hại bất kỳ ai, thiên hạ quy phục đồng lòng phụng sự đại nghiệp.",
        "loi_khuyen": "Thiết kế các giải pháp đôi bên cùng có lợi (win-win), cống hiến vì lợi ích cộng đồng để tập hợp nhân tài trung thành.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：已事遄往，無咎，酌損之。",
        "am_han_viet": "Sơ Cửu: Dĩ sự chuyên vãng, vô cữu, chước tổn chi.",
        "dich_nghia": "Sơ Cửu: Xong việc của mình thì nhanh chóng đi giúp người, không lỗi, cần châm chước giảm bớt cho vừa phải.",
        "tieu_tuong": "Tượng viết: Dĩ sự chuyên vãng, thượng hợp chí dã.",
        "luan_giai": "Nhiệt tình giúp đỡ người trên khi xong việc riêng, nhưng phải biết chừng mực kẻo làm tổn hại quá mức đến bản thân.",
        "loi_khuyen": "Giúp đỡ người khác một cách chừng mực và khôn ngoan, không để việc công xao nhãng việc cơ bản của mình.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：利貞，征凶，弗損益之。",
        "am_han_viet": "Cửu Nhị: Lợi trinh, chinh hung, phất tổn ích chi.",
        "dich_nghia": "Cửu Nhị: Giữ chính bền thì có lợi, vội tiến thì hung, chẳng cần tổn hại mình mà vẫn giúp ích được người.",
        "tieu_tuong": "Tượng viết: Cửu nhị lợi trinh, trung dĩ vi chí dã.",
        "luan_giai": "Giữ vững nhân cách phẩm giá của mình mới thực sự đem lại lợi ích lâu dài cho người khác, không hạ mình luồn cúi vô lối.",
        "loi_khuyen": "Bảo tồn lòng tự trọng và nguyên tắc đạo đức, giúp người bằng thực tài chứ không nịnh hót hạ giá trị bản thân.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：三人行，則損一人；一人行，則得其友。",
        "am_han_viet": "Lục Tam: Tam nhân hành, tắc tổn nhất nhân; nhất nhân hành, tắc đắc kỳ hữu.",
        "dich_nghia": "Lục Tam: Ba người cùng đi, tất phải bớt một người; một người đi lẻ loi, tất sẽ gặp được bạn tri âm.",
        "tieu_tuong": "Tượng viết: Nhất nhân hành, tam tắc nghi dã.",
        "luan_giai": "Đạo lý chuyên nhất trong quan hệ đối tác và tình duyên: ba người dễ sinh nghi kỵ ghen tuông, chuyên tâm một lòng ắt tìm thấy tri kỷ.",
        "loi_khuyen": "Thu gọn nhóm hợp tác vào những nhân sự then chốt nhất; trong tình cảm cần sự chung thủy sắt son một đối một.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：損其疾，使遄有喜，無咎。",
        "am_han_viet": "Lục Tứ: Tổn kỳ tật, sử chuyên hữu hỉ, vô cữu.",
        "dich_nghia": "Lục Tứ: Trừ bỏ tật bệnh lầm lỗi của mình, khiến cho niềm vui chóng đến, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tổn kỳ tật, diệc khả hỉ dã.",
        "luan_giai": "Chủ động sửa chữa khuyết điểm và thói hư tật xấu của bản thân, niềm vui và may mắn sẽ nhanh chóng tìm về.",
        "loi_khuyen": "Dũng cảm nhận diện và cắt bỏ những thói quen tiêu cực hay khuyết điểm trong công việc để tiến bộ nhanh chóng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：或益之，十朋之龜弗克違，元吉。",
        "am_han_viet": "Lục Ngũ: Hoặc ích chi, thập bằng chi quy phất khắc vi, nguyên cát.",
        "dich_nghia": "Lục Ngũ: Có người giúp ích thêm cho, rùa thần trị giá mười bằng cũng không dám trái mệnh bói, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ nguyên cát, tự thượng hữu dã.",
        "luan_giai": "Nhờ đức khiêm nhường chịu thiệt thòi mà được trời đất và lòng người chung tay ban phúc lớn, điều cát lành không gì ngăn cản nổi.",
        "loi_khuyen": "Khiêm tốn đón nhận phúc lộc và sự giúp đỡ từ muôn người; phước đức tích tụ sẽ đem lại thịnh vượng bền vững.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：弗損益之，無咎，貞吉，利有攸往，得臣無家。",
        "am_han_viet": "Thượng Cửu: Phất tổn ích chi, vô cữu, trinh cát, lợi hữu du vãng, đắc thần vô gia.",
        "dich_nghia": "Thượng Cửu: Chẳng cần bớt của ai mà vẫn làm lợi cho thiên hạ, không lỗi, giữ chính thì tốt, lợi về việc mưu sự, được người dưới hết lòng phò tá mà quên nhà riêng.",
        "tieu_tuong": "Tượng viết: Phất tổn ích chi, đại đắc chí dã.",
        "luan_giai": "Đạt tới cảnh giới làm lợi cho muôn dân mà không tổn hại bất kỳ ai, thiên hạ quy phục đồng lòng phụng sự đại nghiệp.",
        "loi_khuyen": "Thiết kế các giải pháp đôi bên cùng có lợi (win-win), cống hiến vì lợi ích cộng đồng để tập hợp nhân tài trung thành.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "42": {
    "id": 42,
    "code": "100011",
    "name": "Phong Lôi Ích",
    "alias": "Phong Lôi Ích",
    "chinese": "益",
    "pinyin": "Yì",
    "short_meaning": "Gia tăng bồi đắp, bớt trên thêm dưới, gặp việc thiện thì theo, có lỗi thì sửa",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.8,
    "score": 8.8,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "益：利有攸往，利涉大川。",
      "am_han_viet": "Ích: Lợi hữu du vãng, lợi thiệp đại xuyên.",
      "dich_nghia": "Quẻ Ích: Lợi về việc có nơi tiến tới, lợi về việc vượt qua sông lớn hiểm trở.",
      "thoan_truyen": "Thoán viết: Ích, tổn thượng ích hạ, dân thuyết vô cương; tự thượng hạ hạ, kỳ đạo đại quang. Lợi hữu du vãng, trung chính hữu khánh. Lợi thiệp đại xuyên, mộc đạo nãi hành. Ích động nhi tốn, nhật tiến vô cương. Thiên thi địa sinh, kỳ ích vô phương. Phàm Ích chi đạo, dữ thời giai hành!"
    },
    "thuan_tu": "Quẻ Ích: Lợi về việc có nơi tiến tới, lợi về việc vượt qua sông lớn hiểm trở.",
    "thuan_truyen": "Thoán viết: Ích, tổn thượng ích hạ, dân thuyết vô cương; tự thượng hạ hạ, kỳ đạo đại quang. Lợi hữu du vãng, trung chính hữu khánh. Lợi thiệp đại xuyên, mộc đạo nãi hành. Ích động nhi tốn, nhật tiến vô cương. Thiên thi địa sinh, kỳ ích vô phương. Phàm Ích chi đạo, dữ thời giai hành!",
    "dai_tuong": "Tượng viết: Phong lôi, Ích. Quân tử dĩ kiến thiện tắc thiên, hữu quá tắc cải.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Ích là lúc năng lượng tăng trưởng mạnh mẽ, trời đất sinh sôi nảy nở. Người trên biết san sẻ lợi ích cho kẻ dưới thì muôn người hoan hỷ đồng lòng.",
      "su_nghiep": "Sự nghiệp thăng hoa, có cơ hội bứt phá mở rộng quy mô lớn. Thích hợp tiến hành các dự án trọng điểm vượt qua thử thách cam go.",
      "tai_chinh": "Tài lộc dồi dào, doanh thu tăng vọt, đầu tư thuận lợi sinh lời cao. Nên trích một phần lợi nhuận làm từ thiện giúp đỡ cộng đồng.",
      "tinh_cam": "Tình cảm phát triển gắn bó sâu sắc, hai bên cùng nâng đỡ chia sẻ ngọt bùi. Mối quan hệ thăng hoa tiến tới hôn nhân bền vững.",
      "thoi_van": "Vận khí đại cát hanh thông. Người quân tử noi theo gió sấm mà thấy điều thiện liền bước tới làm theo (kiến thiện tắc thiên), có lỗi lầm liền dũng cảm sửa đổi (hữu quá tắc cải)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Ích là lúc năng lượng tăng trưởng mạnh mẽ, trời đất sinh sôi nảy nở. Người trên biết san sẻ lợi ích cho kẻ dưới thì muôn người hoan hỷ đồng lòng.",
      "su_nghiep": "Sự nghiệp thăng hoa, có cơ hội bứt phá mở rộng quy mô lớn. Thích hợp tiến hành các dự án trọng điểm vượt qua thử thách cam go.",
      "tai_chinh": "Tài lộc dồi dào, doanh thu tăng vọt, đầu tư thuận lợi sinh lời cao. Nên trích một phần lợi nhuận làm từ thiện giúp đỡ cộng đồng.",
      "tinh_cam": "Tình cảm phát triển gắn bó sâu sắc, hai bên cùng nâng đỡ chia sẻ ngọt bùi. Mối quan hệ thăng hoa tiến tới hôn nhân bền vững.",
      "thoi_van": "Vận khí đại cát hanh thông. Người quân tử noi theo gió sấm mà thấy điều thiện liền bước tới làm theo (kiến thiện tắc thiên), có lỗi lầm liền dũng cảm sửa đổi (hữu quá tắc cải)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：利用為大作，元吉，無咎。",
        "am_han_viet": "Sơ Cửu: Lợi dụng vi đại tác, nguyên cát, vô cữu.",
        "dich_nghia": "Sơ Cửu: Rất lợi về việc khởi xướng công việc to lớn, rất tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Nguyên cát vô cữu, hạ bất hậu sự dã.",
        "luan_giai": "Được cấp trên hỗ trợ trao quyền lực dồi dào, nên tận dụng thời cơ làm những đại sự ích quốc lợi dân.",
        "loi_khuyen": "Tự tin khởi xướng và gánh vác các dự án quy mô lớn, phát huy hết năng lực sáng tạo để lập công đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：或益之，十朋之龜弗克違，永貞吉。王用享于帝，吉。",
        "am_han_viet": "Lục Nhị: Hoặc ích chi, thập bằng chi quy phất khắc vi, vĩnh trinh cát. Vương dụng hưởng vu Đế, cát.",
        "dich_nghia": "Lục Nhị: Có người giúp ích thêm cho, rùa thần trị giá mười bằng cũng không dám trái bói, giữ vững chính đạo dài lâu thì tốt. Vua dùng để cúng tế Thượng Đế, tốt lành.",
        "tieu_tuong": "Tượng viết: Hoặc ích chi, tự ngoại lai dã.",
        "luan_giai": "Nhờ đức trung chính nhu thuận mà nhận được phúc lộc bất ngờ từ bên ngoài mang lại, bền bỉ giữ tâm thiện sẽ trường tồn phước đức.",
        "loi_khuyen": "Giữ vững sự trong sạch và lòng thành kính trong công việc, vận may tài lộc bất ngờ sẽ tự nhiên tìm đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：益之用凶事，無咎。有孚中行，告公用圭。",
        "am_han_viet": "Lục Tam: Ích chi dụng hung sự, vô cữu. Hữu phu trung hành, cáo công dụng khuê.",
        "dich_nghia": "Lục Tam: Được bồi bổ tăng thêm trong cơn hoạn nạn hiểm nghèo, không lỗi. Có lòng thành tín đi đường trung đạo, cầm ngọc khuê bẩm báo với quan công.",
        "tieu_tuong": "Tượng viết: Ích dụng hung sự, cố hữu chi dã.",
        "luan_giai": "Biến nguy nan nghịch cảnh thành cơ hội trui rèn và tích lũy bản lĩnh, giữ lòng trung thực bẩm báo sự thật sẽ được người trên tin cẩn giúp đỡ.",
        "loi_khuyen": "Nhìn nhận khủng hoảng như cơ hội hoàn thiện bản thân, giữ thái độ trung thực thẳng thắn báo cáo cấp trên.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：中行，告公從。利用為依遷國。",
        "am_han_viet": "Lục Tứ: Trung hành, cáo công tòng. Lợi dụng vi y thiên quốc.",
        "dich_nghia": "Lục Tứ: Hành xử trung đạo, bẩm báo điều gì quan công cũng nghe theo. Rất lợi cho việc dời dời kinh đô lập nghiệp lớn.",
        "tieu_tuong": "Tượng viết: Cáo công tòng, dĩ ích chí dã.",
        "luan_giai": "Làm cầu nối trung thực giữa trên và dưới, kiến nghị những chính sách ích nước lợi dân lớn lao như dời đô đổi mới toàn diện.",
        "loi_khuyen": "Đề xuất những kế hoạch cải cách đổi mới mang tính đột phá, dùng sự chân thành thuyết phục ban lãnh đạo thực thi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚惠心，勿問元吉。有孚惠我德。",
        "am_han_viet": "Cửu Ngũ: Hữu phu huệ tâm, vật vấn nguyên cát. Hữu phu huệ ngã đức.",
        "dich_nghia": "Cửu Ngũ: Có lòng thành tín ban ơn từ đáy lòng, chẳng cần hỏi bói cũng rất tốt lành. Muôn dân ắt hết lòng tin cậy cảm mến ơn đức của ta.",
        "tieu_tuong": "Tượng viết: Hữu phu huệ tâm, vật vấn quy hĩ. Huệ ngã đức, đại đắc chí dã.",
        "luan_giai": "Lấy tấm lòng từ ái chân thành ban bố ân huệ cứu giúp đời, tự nhiên cảm hóa lòng người sâu sắc, phúc trạch vô lượng.",
        "loi_khuyen": "Làm việc thiện và giúp đỡ người khác xuất phát từ lòng trắc ẩn chân thành, không mưu cầu đền đáp hay danh tiếng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：莫益之，或擊之，立心勿恒，凶。",
        "am_han_viet": "Thượng Cửu: Mạc ích chi, hoặc kích chi, lập tâm vật hằng, hung.",
        "dich_nghia": "Thượng Cửu: Chẳng ai giúp ích cho, lại có kẻ đánh phá, lòng dạ không giữ đạo bền bỉ, hung hại.",
        "tieu_tuong": "Tượng viết: Mạc ích chi, thiên từ dã. Hoặc kích chi, tự ngoại lai dã.",
        "luan_giai": "Ở ngôi vị tột cùng chỉ biết vơ vét cho riêng mình mà không sẻ chia cho ai, ắt bị muôn người phẫn nộ đánh đổ.",
        "loi_khuyen": "Tránh thói tham lam ích kỷ vơ vét quyền lợi; biết chia sẻ thành quả với mọi người kẻo chuốc lấy sự chống đối tiêu diệt.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：利用為大作，元吉，無咎。",
        "am_han_viet": "Sơ Cửu: Lợi dụng vi đại tác, nguyên cát, vô cữu.",
        "dich_nghia": "Sơ Cửu: Rất lợi về việc khởi xướng công việc to lớn, rất tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Nguyên cát vô cữu, hạ bất hậu sự dã.",
        "luan_giai": "Được cấp trên hỗ trợ trao quyền lực dồi dào, nên tận dụng thời cơ làm những đại sự ích quốc lợi dân.",
        "loi_khuyen": "Tự tin khởi xướng và gánh vác các dự án quy mô lớn, phát huy hết năng lực sáng tạo để lập công đầu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：或益之，十朋之龜弗克違，永貞吉。王用享于帝，吉。",
        "am_han_viet": "Lục Nhị: Hoặc ích chi, thập bằng chi quy phất khắc vi, vĩnh trinh cát. Vương dụng hưởng vu Đế, cát.",
        "dich_nghia": "Lục Nhị: Có người giúp ích thêm cho, rùa thần trị giá mười bằng cũng không dám trái bói, giữ vững chính đạo dài lâu thì tốt. Vua dùng để cúng tế Thượng Đế, tốt lành.",
        "tieu_tuong": "Tượng viết: Hoặc ích chi, tự ngoại lai dã.",
        "luan_giai": "Nhờ đức trung chính nhu thuận mà nhận được phúc lộc bất ngờ từ bên ngoài mang lại, bền bỉ giữ tâm thiện sẽ trường tồn phước đức.",
        "loi_khuyen": "Giữ vững sự trong sạch và lòng thành kính trong công việc, vận may tài lộc bất ngờ sẽ tự nhiên tìm đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：益之用凶事，無咎。有孚中行，告公用圭。",
        "am_han_viet": "Lục Tam: Ích chi dụng hung sự, vô cữu. Hữu phu trung hành, cáo công dụng khuê.",
        "dich_nghia": "Lục Tam: Được bồi bổ tăng thêm trong cơn hoạn nạn hiểm nghèo, không lỗi. Có lòng thành tín đi đường trung đạo, cầm ngọc khuê bẩm báo với quan công.",
        "tieu_tuong": "Tượng viết: Ích dụng hung sự, cố hữu chi dã.",
        "luan_giai": "Biến nguy nan nghịch cảnh thành cơ hội trui rèn và tích lũy bản lĩnh, giữ lòng trung thực bẩm báo sự thật sẽ được người trên tin cẩn giúp đỡ.",
        "loi_khuyen": "Nhìn nhận khủng hoảng như cơ hội hoàn thiện bản thân, giữ thái độ trung thực thẳng thắn báo cáo cấp trên.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：中行，告公從。利用為依遷國。",
        "am_han_viet": "Lục Tứ: Trung hành, cáo công tòng. Lợi dụng vi y thiên quốc.",
        "dich_nghia": "Lục Tứ: Hành xử trung đạo, bẩm báo điều gì quan công cũng nghe theo. Rất lợi cho việc dời dời kinh đô lập nghiệp lớn.",
        "tieu_tuong": "Tượng viết: Cáo công tòng, dĩ ích chí dã.",
        "luan_giai": "Làm cầu nối trung thực giữa trên và dưới, kiến nghị những chính sách ích nước lợi dân lớn lao như dời đô đổi mới toàn diện.",
        "loi_khuyen": "Đề xuất những kế hoạch cải cách đổi mới mang tính đột phá, dùng sự chân thành thuyết phục ban lãnh đạo thực thi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚惠心，勿問元吉。有孚惠我德。",
        "am_han_viet": "Cửu Ngũ: Hữu phu huệ tâm, vật vấn nguyên cát. Hữu phu huệ ngã đức.",
        "dich_nghia": "Cửu Ngũ: Có lòng thành tín ban ơn từ đáy lòng, chẳng cần hỏi bói cũng rất tốt lành. Muôn dân ắt hết lòng tin cậy cảm mến ơn đức của ta.",
        "tieu_tuong": "Tượng viết: Hữu phu huệ tâm, vật vấn quy hĩ. Huệ ngã đức, đại đắc chí dã.",
        "luan_giai": "Lấy tấm lòng từ ái chân thành ban bố ân huệ cứu giúp đời, tự nhiên cảm hóa lòng người sâu sắc, phúc trạch vô lượng.",
        "loi_khuyen": "Làm việc thiện và giúp đỡ người khác xuất phát từ lòng trắc ẩn chân thành, không mưu cầu đền đáp hay danh tiếng.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：莫益之，或擊之，立心勿恒，凶。",
        "am_han_viet": "Thượng Cửu: Mạc ích chi, hoặc kích chi, lập tâm vật hằng, hung.",
        "dich_nghia": "Thượng Cửu: Chẳng ai giúp ích cho, lại có kẻ đánh phá, lòng dạ không giữ đạo bền bỉ, hung hại.",
        "tieu_tuong": "Tượng viết: Mạc ích chi, thiên từ dã. Hoặc kích chi, tự ngoại lai dã.",
        "luan_giai": "Ở ngôi vị tột cùng chỉ biết vơ vét cho riêng mình mà không sẻ chia cho ai, ắt bị muôn người phẫn nộ đánh đổ.",
        "loi_khuyen": "Tránh thói tham lam ích kỷ vơ vét quyền lợi; biết chia sẻ thành quả với mọi người kẻo chuốc lấy sự chống đối tiêu diệt.",
        "cat_hung": "Hung"
      }
    ]
  },
  "43": {
    "id": 43,
    "code": "111110",
    "name": "Trạch Thiên Quải",
    "alias": "Trạch Thiên Quải",
    "chinese": "夬",
    "pinyin": "Guài",
    "short_meaning": "Quyết đoán trừ gian, dương khí lấn át âm tà, cần công khai minh bạch không dùng vũ lực thô bạo",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "palace": {
      "name": "Khôn",
      "element": "Thổ",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 7.6,
    "score": 7.6,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "夬：揚于王庭，孚號，有厲，告自邑，不利即戎，利有攸往。",
      "am_han_viet": "Quải: Dương vu vương đình, phu hào, hữu lệ, cáo tự ấp, bất lợi tức nhung, lợi hữu du vãng.",
      "dich_nghia": "Quẻ Quải: Tuyên bố công khai nơi sân chầu của vua, hô hào thành tín, có nguy hiểm, răn dạy trước từ nơi ấp nhà mình, không lợi về việc dùng vũ lực, lợi về việc tiến hành mưu sự.",
      "thoan_truyen": "Thoán viết: Quải, quyết dã, cương quyết nhu dã. Kiện nhi duyệt, quyết nhi hòa. Dương vu vương đình, nhu thừa ngũ cương dã. Phu hào hữu lệ, kỳ nguy nãi quang dã. Cáo tự ấp bất lợi tức nhung, sở thượng nãi cùng dã. Lợi hữu du vãng, cương trường nãi chung dã."
    },
    "thuan_tu": "Quẻ Quải: Tuyên bố công khai nơi sân chầu của vua, hô hào thành tín, có nguy hiểm, răn dạy trước từ nơi ấp nhà mình, không lợi về việc dùng vũ lực, lợi về việc tiến hành mưu sự.",
    "thuan_truyen": "Thoán viết: Quải, quyết dã, cương quyết nhu dã. Kiện nhi duyệt, quyết nhi hòa. Dương vu vương đình, nhu thừa ngũ cương dã. Phu hào hữu lệ, kỳ nguy nãi quang dã. Cáo tự ấp bất lợi tức nhung, sở thượng nãi cùng dã. Lợi hữu du vãng, cương trường nãi chung dã.",
    "dai_tuong": "Tượng viết: Trạch thượng vu thiên, Quải. Quân tử dĩ thi lộc cập hạ, cư đức tắc kỵ.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Quải là lúc chính khí lấn át tà khí, cần sự dứt khoát loại trừ cái xấu nhưng phải hành xử công minh dựa trên pháp luật.",
      "su_nghiep": "Cần đưa ra quyết định dứt khoát xử lý các cá nhân tiêu cực hoặc dự án kém hiệu quả. Minh bạch hóa quy trình, tránh dùng biện pháp thô bạo gây phản tác dụng.",
      "tai_chinh": "Thanh lý dứt điểm các khoản nợ xấu hoặc tài sản tồn đọng. Ban bố chế độ khen thưởng công bằng cho cấp dưới để củng cố niềm tin.",
      "tinh_cam": "Dứt khoát cắt đứt những mối quan hệ mập mờ độc hại. Thẳng thắn trao đổi để giải quyết triệt để khúc mắc với người thương.",
      "thoi_van": "Vận khí đang trên đà chiến thắng của chính đạo. Quân tử ban bổng lộc xuống người dưới, khinh ghét thói cậy đức cậy tài mà kiêu ngạo."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Quải là lúc chính khí lấn át tà khí, cần sự dứt khoát loại trừ cái xấu nhưng phải hành xử công minh dựa trên pháp luật.",
      "su_nghiep": "Cần đưa ra quyết định dứt khoát xử lý các cá nhân tiêu cực hoặc dự án kém hiệu quả. Minh bạch hóa quy trình, tránh dùng biện pháp thô bạo gây phản tác dụng.",
      "tai_chinh": "Thanh lý dứt điểm các khoản nợ xấu hoặc tài sản tồn đọng. Ban bố chế độ khen thưởng công bằng cho cấp dưới để củng cố niềm tin.",
      "tinh_cam": "Dứt khoát cắt đứt những mối quan hệ mập mờ độc hại. Thẳng thắn trao đổi để giải quyết triệt để khúc mắc với người thương.",
      "thoi_van": "Vận khí đang trên đà chiến thắng của chính đạo. Quân tử ban bổng lộc xuống người dưới, khinh ghét thói cậy đức cậy tài mà kiêu ngạo."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：壯于前趾，往不勝為咎。",
        "am_han_viet": "Sơ Cửu: Tráng vu tiền chỉ, vãng bất thắng vi cữu.",
        "dich_nghia": "Sơ Cửu: Mạnh ở ngón chân trước, tiến đi chẳng thắng nổi mà mang lấy lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bất thắng nhi vãng, cữu dã.",
        "luan_giai": "Năng lực và vị thế còn thấp kém mà đã hăng hái đòi trừ khử gian tà, nóng vội xông pha ắt chuốc lấy thất bại.",
        "loi_khuyen": "Lượng sức mình, không nên manh động xung phong nơi đầu sóng ngọn gió khi chuẩn bị chưa chu toàn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：惕號，莫夜有戎，勿恤。",
        "am_han_viet": "Cửu Nhị: Dịch hào, mộ dạ hữu nhung, vật tuất.",
        "dich_nghia": "Cửu Nhị: Lo sợ cảnh giác mà hô hào phòng bị, đêm khuya dẫu có giặc kéo đến cũng chẳng phải lo âu.",
        "tieu_tuong": "Tượng viết: Mộ dạ hữu nhung, đắc trung đạo dã.",
        "luan_giai": "Biết lo xa và luôn duy trì tinh thần cảnh giác cao độ thì dẫu kẻ xấu có đánh lén lúc đêm tối cũng không suy suyển.",
        "loi_khuyen": "Luôn chủ động chuẩn bị các phương án dự phòng rủi ro, cảnh giác cao độ sẽ giúp hóa giải mọi mưu đồ ám toán.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：壯于頄，有凶。君子夬夬，獨行遇雨，若濡有慍，無咎。",
        "am_han_viet": "Cửu Tam: Tráng vu cừu, hữu hung. Quân tử quải quải, độc hành ngộ vũ, nhược nhu hữu uẩn, vô cữu.",
        "dich_nghia": "Cửu Tam: Lộ vẻ giận dữ trên gò má, có điềm hung. Người quân tử quyết đoán dứt khoát, một mình đi gặp mưa ướt dầm dề có chút hờn giận, nhưng không có lỗi.",
        "tieu_tuong": "Tượng viết: Quân tử quải quải, chung vô cữu dã.",
        "luan_giai": "Chớ để lộ sự tức giận ra nét mặt; cứ âm thầm quyết đoán thực thi nhiệm vụ trừ gian, dẫu bị đồng liêu hiểu lầm sau cùng cũng vô tội.",
        "loi_khuyen": "Giữ kín cảm xúc và mưu kế, kiên định một mình thực thi việc chính nghĩa dẫu có bị người đời hiểu lầm tạm thời.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：臀無膚，其行次且。牽羊悔亡，聞言不信。",
        "am_han_viet": "Cửu Tứ: Đồn vô phu, kỳ hành thứ thư. Khiên dương hối vong, văn ngôn bất tín.",
        "dich_nghia": "Cửu Tứ: Mông không có da, bước đi ngập ngừng khó nhọc. Biết theo sau dắt dê thì hối hận tiêu tan, nhưng nghe lời can gián lại chẳng tin.",
        "tieu_tuong": "Tượng viết: Kỳ hành thứ thư, vị bất đương dã. Văn ngôn bất tín, thính bất thông dã.",
        "luan_giai": "Cố chấp muốn tự mình lập công nhưng lực bất tòng tâm; nếu biết nhún nhường đi sau nghe lời khuyên bảo thì tai qua nạn khỏi.",
        "loi_khuyen": "Bỏ bớt cái tôi cố chấp, khiêm tốn lắng nghe lời khuyên của người đi trước và thuận theo tập thể.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：莧陸夬夬，中行無咎。",
        "am_han_viet": "Cửu Ngũ: Hám lục quải quải, trung hành vô cữu.",
        "dich_nghia": "Cửu Ngũ: Cây rau dền dễ nhổ dứt khoát, đi đường trung đạo thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Trung hành vô cữu, trung vị quang dã.",
        "luan_giai": "Ở ngôi chí tôn phải quyết đoán cắt đứt quan hệ với kẻ tiểu nhân thân cận như nhổ cụm rau dền bén rễ nông, hành xử trung chính mới vẹn toàn.",
        "loi_khuyen": "Dứt khoát xử lý các mối quan hệ tiêu cực ngay cạnh mình, không vị nể thân tình mà dung túng sai trái.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：無號，終有凶。",
        "am_han_viet": "Thượng Lục: Vô hào, chung hữu hung.",
        "dich_nghia": "Thượng Lục: Chẳng có tiếng kêu gào cứu giúp, rốt cuộc có tai họa hung hiểm.",
        "tieu_tuong": "Tượng viết: Vô hào chi hung, chung bất khả trường dã.",
        "luan_giai": "Kẻ tiểu nhân ngoan cố đến bước đường cùng bị cô lập hoàn toàn, không ai cứu vãn nổi ắt phải chịu sự trừng phạt tiêu vong.",
        "loi_khuyen": "Tự soi xét lại bản thân để không rơi vào cảnh ngộ cô lập cùng đường; nếu đã sai lầm phải mau chóng đầu phục chính đạo.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：壯于前趾，往不勝為咎。",
        "am_han_viet": "Sơ Cửu: Tráng vu tiền chỉ, vãng bất thắng vi cữu.",
        "dich_nghia": "Sơ Cửu: Mạnh ở ngón chân trước, tiến đi chẳng thắng nổi mà mang lấy lỗi lầm.",
        "tieu_tuong": "Tượng viết: Bất thắng nhi vãng, cữu dã.",
        "luan_giai": "Năng lực và vị thế còn thấp kém mà đã hăng hái đòi trừ khử gian tà, nóng vội xông pha ắt chuốc lấy thất bại.",
        "loi_khuyen": "Lượng sức mình, không nên manh động xung phong nơi đầu sóng ngọn gió khi chuẩn bị chưa chu toàn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：惕號，莫夜有戎，勿恤。",
        "am_han_viet": "Cửu Nhị: Dịch hào, mộ dạ hữu nhung, vật tuất.",
        "dich_nghia": "Cửu Nhị: Lo sợ cảnh giác mà hô hào phòng bị, đêm khuya dẫu có giặc kéo đến cũng chẳng phải lo âu.",
        "tieu_tuong": "Tượng viết: Mộ dạ hữu nhung, đắc trung đạo dã.",
        "luan_giai": "Biết lo xa và luôn duy trì tinh thần cảnh giác cao độ thì dẫu kẻ xấu có đánh lén lúc đêm tối cũng không suy suyển.",
        "loi_khuyen": "Luôn chủ động chuẩn bị các phương án dự phòng rủi ro, cảnh giác cao độ sẽ giúp hóa giải mọi mưu đồ ám toán.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：壯于頄，有凶。君子夬夬，獨行遇雨，若濡有慍，無咎。",
        "am_han_viet": "Cửu Tam: Tráng vu cừu, hữu hung. Quân tử quải quải, độc hành ngộ vũ, nhược nhu hữu uẩn, vô cữu.",
        "dich_nghia": "Cửu Tam: Lộ vẻ giận dữ trên gò má, có điềm hung. Người quân tử quyết đoán dứt khoát, một mình đi gặp mưa ướt dầm dề có chút hờn giận, nhưng không có lỗi.",
        "tieu_tuong": "Tượng viết: Quân tử quải quải, chung vô cữu dã.",
        "luan_giai": "Chớ để lộ sự tức giận ra nét mặt; cứ âm thầm quyết đoán thực thi nhiệm vụ trừ gian, dẫu bị đồng liêu hiểu lầm sau cùng cũng vô tội.",
        "loi_khuyen": "Giữ kín cảm xúc và mưu kế, kiên định một mình thực thi việc chính nghĩa dẫu có bị người đời hiểu lầm tạm thời.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：臀無膚，其行次且。牽羊悔亡，聞言不信。",
        "am_han_viet": "Cửu Tứ: Đồn vô phu, kỳ hành thứ thư. Khiên dương hối vong, văn ngôn bất tín.",
        "dich_nghia": "Cửu Tứ: Mông không có da, bước đi ngập ngừng khó nhọc. Biết theo sau dắt dê thì hối hận tiêu tan, nhưng nghe lời can gián lại chẳng tin.",
        "tieu_tuong": "Tượng viết: Kỳ hành thứ thư, vị bất đương dã. Văn ngôn bất tín, thính bất thông dã.",
        "luan_giai": "Cố chấp muốn tự mình lập công nhưng lực bất tòng tâm; nếu biết nhún nhường đi sau nghe lời khuyên bảo thì tai qua nạn khỏi.",
        "loi_khuyen": "Bỏ bớt cái tôi cố chấp, khiêm tốn lắng nghe lời khuyên của người đi trước và thuận theo tập thể.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：莧陸夬夬，中行無咎。",
        "am_han_viet": "Cửu Ngũ: Hám lục quải quải, trung hành vô cữu.",
        "dich_nghia": "Cửu Ngũ: Cây rau dền dễ nhổ dứt khoát, đi đường trung đạo thì không có lỗi.",
        "tieu_tuong": "Tượng viết: Trung hành vô cữu, trung vị quang dã.",
        "luan_giai": "Ở ngôi chí tôn phải quyết đoán cắt đứt quan hệ với kẻ tiểu nhân thân cận như nhổ cụm rau dền bén rễ nông, hành xử trung chính mới vẹn toàn.",
        "loi_khuyen": "Dứt khoát xử lý các mối quan hệ tiêu cực ngay cạnh mình, không vị nể thân tình mà dung túng sai trái.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：無號，終有凶。",
        "am_han_viet": "Thượng Lục: Vô hào, chung hữu hung.",
        "dich_nghia": "Thượng Lục: Chẳng có tiếng kêu gào cứu giúp, rốt cuộc có tai họa hung hiểm.",
        "tieu_tuong": "Tượng viết: Vô hào chi hung, chung bất khả trường dã.",
        "luan_giai": "Kẻ tiểu nhân ngoan cố đến bước đường cùng bị cô lập hoàn toàn, không ai cứu vãn nổi ắt phải chịu sự trừng phạt tiêu vong.",
        "loi_khuyen": "Tự soi xét lại bản thân để không rơi vào cảnh ngộ cô lập cùng đường; nếu đã sai lầm phải mau chóng đầu phục chính đạo.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "44": {
    "id": 44,
    "code": "011111",
    "name": "Thiên Phong Cấu",
    "alias": "Thiên Phong Cấu",
    "chinese": "姤",
    "pinyin": "Gòu",
    "short_meaning": "Gặp gỡ bất ngờ, một luồng âm khí mới manh nha, chớ vội cưới xin hay khinh suất",
    "upper_trigram": {
      "name": "Càn",
      "element": "Kim",
      "nature": "Thiên (Trời)",
      "symbol": "☰",
      "lines": [
        1,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Càn",
      "element": "Kim",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 4.5,
    "score": 4.5,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "姤：女壯，勿用取女。",
      "am_han_viet": "Cấu: Nữ tráng, vật dụng thú nữ.",
      "dich_nghia": "Quẻ Cấu: Người nữ mạnh mẽ bạo dạn, chớ nên lấy làm vợ.",
      "thoan_truyen": "Thoán viết: Cấu, ngộ dã, nhu ngộ cương dã. Vật dụng thú nữ, bất khả dữ trường dã. Thiên địa tương ngộ, phẩm vật hàm chương dã. Cương ngộ trung chính, thiên hạ đại hành dã. Cấu chi thời dụng đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Cấu: Người nữ mạnh mẽ bạo dạn, chớ nên lấy làm vợ.",
    "thuan_truyen": "Thoán viết: Cấu, ngộ dã, nhu ngộ cương dã. Vật dụng thú nữ, bất khả dữ trường dã. Thiên địa tương ngộ, phẩm vật hàm chương dã. Cương ngộ trung chính, thiên hạ đại hành dã. Cấu chi thời dụng đại hĩ tai!",
    "dai_tuong": "Tượng viết: Thiên hạ hữu phong, Cấu. Hậu dĩ thi mệnh cáo tứ phương.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Cấu tượng trưng cho những cuộc tao ngộ bất ngờ, duyên kỳ ngộ nhưng tiềm ẩn mầm mống tiêu cực mới nảy sinh từ bên dưới.",
      "su_nghiep": "Xuất hiện những nhân tố mới hoặc cơ hội bất ngờ nhưng chớ vội vàng ký kết hợp đồng lớn. Cần kiểm tra kỹ lưỡng động cơ của đối tác.",
      "tai_chinh": "Có những cơ hội kiếm tiền nhanh chóng nhưng tiềm ẩn rủi ro lừa đảo. Không mạo hiểm xuống tiền vì những lời mời gọi ngọt ngào.",
      "tinh_cam": "Gặp gỡ sét đánh, thu hút mãnh liệt nhưng tính cách đối phương quá áp đảo hoặc không chung thủy. Cần thời gian kiểm chứng, chớ vội tính chuyện lâu dài.",
      "thoi_van": "Gió thổi dưới trời, vận khí biến chuyển ngầm. Bậc đế vương noi theo đó mà ban bố mệnh lệnh rõ ràng truyền cáo khắp bốn phương để phòng bị từ sớm."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Cấu tượng trưng cho những cuộc tao ngộ bất ngờ, duyên kỳ ngộ nhưng tiềm ẩn mầm mống tiêu cực mới nảy sinh từ bên dưới.",
      "su_nghiep": "Xuất hiện những nhân tố mới hoặc cơ hội bất ngờ nhưng chớ vội vàng ký kết hợp đồng lớn. Cần kiểm tra kỹ lưỡng động cơ của đối tác.",
      "tai_chinh": "Có những cơ hội kiếm tiền nhanh chóng nhưng tiềm ẩn rủi ro lừa đảo. Không mạo hiểm xuống tiền vì những lời mời gọi ngọt ngào.",
      "tinh_cam": "Gặp gỡ sét đánh, thu hút mãnh liệt nhưng tính cách đối phương quá áp đảo hoặc không chung thủy. Cần thời gian kiểm chứng, chớ vội tính chuyện lâu dài.",
      "thoi_van": "Gió thổi dưới trời, vận khí biến chuyển ngầm. Bậc đế vương noi theo đó mà ban bố mệnh lệnh rõ ràng truyền cáo khắp bốn phương để phòng bị từ sớm."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：繫于金柅，貞吉，有攸往，見凶，羸豕躊躅。",
        "am_han_viet": "Sơ Lục: Hệ vu kim nê, trinh cát, hữu du vãng, kiến hung, luy thỉ trù trừ.",
        "dich_nghia": "Sơ Lục: Buộc chặt vào trục hãm xe bằng kim loại, giữ chính thì tốt, nếu tiến đi thì thấy hung họa, như heo gầy còm lăng xăng nhảy nhót.",
        "tieu_tuong": "Tượng viết: Hệ vu kim nê, nhu đạo khiên dã.",
        "luan_giai": "Ngay khi mầm mống tiêu cực manh nha xuất hiện phải dùng kỷ cương sắt thép kìm hãm lại ngay, thả lỏng ắt sinh loạn lớn.",
        "loi_khuyen": "Ngăn chặn triệt để những thói xấu hay sai phạm nhỏ nhặt ngay từ trong trứng nước, không dung túng nể nang.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包有魚，無咎，不利賓。",
        "am_han_viet": "Cửu Nhị: Bao hữu ngư, vô cữu, bất lợi tân.",
        "dich_nghia": "Cửu Nhị: Trong bọc có cá, không lỗi, chẳng lợi cho việc thết đãi khách khứa.",
        "tieu_tuong": "Tượng viết: Bao hữu ngư, nghĩa bất cập tân dã.",
        "luan_giai": "Nắm giữ và khống chế được âm khí tiêu cực trong phạm vi của mình, không để nó lây lan ảnh hưởng đến những người xung quanh.",
        "loi_khuyen": "Bảo mật thông tin và kiểm soát chặt chẽ nhân sự nội bộ, không để các mầm mống bất hòa lan rộng ra đối tác bên ngoài.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：臀無膚，其行次且，厲，無大咎。",
        "am_han_viet": "Cửu Tam: Đồn vô phu, kỳ hành thứ thư, lệ, vô đại cữu.",
        "dich_nghia": "Cửu Tam: Mông không có da, bước đi ngập ngừng khó khăn, nguy hiểm nhưng không có lỗi lớn.",
        "tieu_tuong": "Tượng viết: Kỳ hành thứ thư, hành vị khiên dã.",
        "luan_giai": "Tuy bị cô lập và đi đứng khó khăn vì không kết thân được với ai, nhưng chính nhờ thế mà tránh được việc câu kết với kẻ xấu.",
        "loi_khuyen": "Chấp nhận sự cô đơn tạm thời để giữ mình trong sạch, không vội vàng nhập hội với những kẻ thiếu chuẩn mực.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：包無魚，起凶。",
        "am_han_viet": "Cửu Tứ: Bao vô ngư, khởi hung.",
        "dich_nghia": "Cửu Tứ: Trong bọc không có cá, dấy lên tai họa hung hiểm.",
        "tieu_tuong": "Tượng viết: Vô ngư chi hung, viễn dân dã.",
        "luan_giai": "Xa rời quần chúng nhân dân nên không nắm được lòng người, để mất quyền kiểm soát khiến tai họa bùng phát.",
        "loi_khuyen": "Gần gũi và lắng nghe tâm tư nguyện vọng của nhân viên và quần chúng, tránh thái độ xa cách quan liêu.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：以杞包瓜，含章，有隕自天。",
        "am_han_viet": "Cửu Ngũ: Dĩ kỷ bao qua, hàm chương, hữu vận tự thiên.",
        "dich_nghia": "Cửu Ngũ: Lấy lá cây khởi bọc quả dưa, ngậm chứa vẻ đẹp rực rỡ, phúc lành tự trời rơi xuống.",
        "tieu_tuong": "Tượng viết: Cửu ngũ hàm chương, trung chính dã. Hữu vận tự thiên, chí bất xá mệnh dã.",
        "luan_giai": "Dùng đức độ cao thượng che chở và bao dung dẫn dắt kẻ dưới, không phô trương thanh thế mà phúc lộc tự nhiên trời ban.",
        "loi_khuyen": "Lấy sự bao dung và khiêm nhường che chở người dưới quyền, phúc lộc và sự ủng hộ sẽ tự nhiên tìm đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：姤其角，吝，無咎。",
        "am_han_viet": "Thượng Cửu: Cấu kỳ giác, lận, vô cữu.",
        "dich_nghia": "Thượng Cửu: Gặp gỡ ở tận đầu sừng, đáng thẹn nhưng không có lỗi lớn.",
        "tieu_tuong": "Tượng viết: Cấu kỳ giác, thượng cùng lận dã.",
        "luan_giai": "Ở vị thế quá cao và cô độc như chóp sừng, tính tình cứng nhắc khó gần gũi ai nên có phần bẽ bàng nhưng tránh được thị phi trần tục.",
        "loi_khuyen": "Hạ bớt sự cao ngạo lạnh lùng để hòa nhập với mọi người, tránh sống quá khép kín và biệt lập.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：繫于金柅，貞吉，有攸往，見凶，羸豕躊躅。",
        "am_han_viet": "Sơ Lục: Hệ vu kim nê, trinh cát, hữu du vãng, kiến hung, luy thỉ trù trừ.",
        "dich_nghia": "Sơ Lục: Buộc chặt vào trục hãm xe bằng kim loại, giữ chính thì tốt, nếu tiến đi thì thấy hung họa, như heo gầy còm lăng xăng nhảy nhót.",
        "tieu_tuong": "Tượng viết: Hệ vu kim nê, nhu đạo khiên dã.",
        "luan_giai": "Ngay khi mầm mống tiêu cực manh nha xuất hiện phải dùng kỷ cương sắt thép kìm hãm lại ngay, thả lỏng ắt sinh loạn lớn.",
        "loi_khuyen": "Ngăn chặn triệt để những thói xấu hay sai phạm nhỏ nhặt ngay từ trong trứng nước, không dung túng nể nang.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：包有魚，無咎，不利賓。",
        "am_han_viet": "Cửu Nhị: Bao hữu ngư, vô cữu, bất lợi tân.",
        "dich_nghia": "Cửu Nhị: Trong bọc có cá, không lỗi, chẳng lợi cho việc thết đãi khách khứa.",
        "tieu_tuong": "Tượng viết: Bao hữu ngư, nghĩa bất cập tân dã.",
        "luan_giai": "Nắm giữ và khống chế được âm khí tiêu cực trong phạm vi của mình, không để nó lây lan ảnh hưởng đến những người xung quanh.",
        "loi_khuyen": "Bảo mật thông tin và kiểm soát chặt chẽ nhân sự nội bộ, không để các mầm mống bất hòa lan rộng ra đối tác bên ngoài.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：臀無膚，其行次且，厲，無大咎。",
        "am_han_viet": "Cửu Tam: Đồn vô phu, kỳ hành thứ thư, lệ, vô đại cữu.",
        "dich_nghia": "Cửu Tam: Mông không có da, bước đi ngập ngừng khó khăn, nguy hiểm nhưng không có lỗi lớn.",
        "tieu_tuong": "Tượng viết: Kỳ hành thứ thư, hành vị khiên dã.",
        "luan_giai": "Tuy bị cô lập và đi đứng khó khăn vì không kết thân được với ai, nhưng chính nhờ thế mà tránh được việc câu kết với kẻ xấu.",
        "loi_khuyen": "Chấp nhận sự cô đơn tạm thời để giữ mình trong sạch, không vội vàng nhập hội với những kẻ thiếu chuẩn mực.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：包無魚，起凶。",
        "am_han_viet": "Cửu Tứ: Bao vô ngư, khởi hung.",
        "dich_nghia": "Cửu Tứ: Trong bọc không có cá, dấy lên tai họa hung hiểm.",
        "tieu_tuong": "Tượng viết: Vô ngư chi hung, viễn dân dã.",
        "luan_giai": "Xa rời quần chúng nhân dân nên không nắm được lòng người, để mất quyền kiểm soát khiến tai họa bùng phát.",
        "loi_khuyen": "Gần gũi và lắng nghe tâm tư nguyện vọng của nhân viên và quần chúng, tránh thái độ xa cách quan liêu.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：以杞包瓜，含章，有隕自天。",
        "am_han_viet": "Cửu Ngũ: Dĩ kỷ bao qua, hàm chương, hữu vận tự thiên.",
        "dich_nghia": "Cửu Ngũ: Lấy lá cây khởi bọc quả dưa, ngậm chứa vẻ đẹp rực rỡ, phúc lành tự trời rơi xuống.",
        "tieu_tuong": "Tượng viết: Cửu ngũ hàm chương, trung chính dã. Hữu vận tự thiên, chí bất xá mệnh dã.",
        "luan_giai": "Dùng đức độ cao thượng che chở và bao dung dẫn dắt kẻ dưới, không phô trương thanh thế mà phúc lộc tự nhiên trời ban.",
        "loi_khuyen": "Lấy sự bao dung và khiêm nhường che chở người dưới quyền, phúc lộc và sự ủng hộ sẽ tự nhiên tìm đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：姤其角，吝，無咎。",
        "am_han_viet": "Thượng Cửu: Cấu kỳ giác, lận, vô cữu.",
        "dich_nghia": "Thượng Cửu: Gặp gỡ ở tận đầu sừng, đáng thẹn nhưng không có lỗi lớn.",
        "tieu_tuong": "Tượng viết: Cấu kỳ giác, thượng cùng lận dã.",
        "luan_giai": "Ở vị thế quá cao và cô độc như chóp sừng, tính tình cứng nhắc khó gần gũi ai nên có phần bẽ bàng nhưng tránh được thị phi trần tục.",
        "loi_khuyen": "Hạ bớt sự cao ngạo lạnh lùng để hòa nhập với mọi người, tránh sống quá khép kín và biệt lập.",
        "cat_hung": "Bình"
      }
    ]
  },
  "45": {
    "id": 45,
    "code": "000110",
    "name": "Trạch Địa Tụy",
    "alias": "Trạch Địa Tụy",
    "chinese": "萃",
    "pinyin": "Cuì",
    "short_meaning": "Nhóm họp đông đảo, quy tụ nhân tài vật lực, cần đề phòng biến loạn bất trắc",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 8.4,
    "score": 8.4,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "萃：亨。王假有廟，利見大人，亨，利貞。用大牲吉，利有攸往。",
      "am_han_viet": "Tụy: Hanh. Vương cách hữu miếu, lợi kiến đại nhân, hanh, lợi trinh. Dụng đại sinh cát, lợi hữu du vãng.",
      "dich_nghia": "Quẻ Tụy: Hanh thông. Vua đến nhà miếu để cảm thông tế tự, lợi về việc ra mắt bậc đại nhân, hanh thông, giữ chính bền thì có lợi. Dùng con sinh lớn để tế lễ thì tốt lành, lợi về việc tiến hành mưu sự.",
      "thoan_truyen": "Thoán viết: Tụy, tụ dã; thuận dĩ duyệt, cương trung nhi ứng, cố tụ dã. Vương cách hữu miếu, trí hiếu hưởng dã. Lợi kiến đại nhân hanh, tụ dĩ chính dã. Dụng đại sinh cát lợi hữu du vãng, thuận thiên mệnh dã. Quan kỳ sở tụ, nhi thiên địa vạn vật chi tình khả kiến hĩ!"
    },
    "thuan_tu": "Quẻ Tụy: Hanh thông. Vua đến nhà miếu để cảm thông tế tự, lợi về việc ra mắt bậc đại nhân, hanh thông, giữ chính bền thì có lợi. Dùng con sinh lớn để tế lễ thì tốt lành, lợi về việc tiến hành mưu sự.",
    "thuan_truyen": "Thoán viết: Tụy, tụ dã; thuận dĩ duyệt, cương trung nhi ứng, cố tụ dã. Vương cách hữu miếu, trí hiếu hưởng dã. Lợi kiến đại nhân hanh, tụ dĩ chính dã. Dụng đại sinh cát lợi hữu du vãng, thuận thiên mệnh dã. Quan kỳ sở tụ, nhi thiên địa vạn vật chi tình khả kiến hĩ!",
    "dai_tuong": "Tượng viết: Trạch thượng vu địa, Tụy. Quân tử dĩ trừ nhung khí, giới bất ngu.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tụy biểu thị sự quy tụ nhân tâm, hội tụ tinh hoa tài vật đông đảo. Nơi nào đông đúc thì nơi đó dễ phát sinh hỗn loạn, cần tu bổ binh khí phòng bị bất trắc.",
      "su_nghiep": "Huy động vốn và tập hợp đội ngũ nhân tài thành công. Doanh nghiệp mở rộng quy mô, cần siết chặt an ninh và quản trị rủi ro nội bộ.",
      "tai_chinh": "Tài chính quy tụ dồi dào từ nhiều nguồn đầu tư. Cần có kế hoạch quản lý dòng tiền bài bản, tránh thất thoát do buông lỏng kiểm toán.",
      "tinh_cam": "Gia đình sum họp đầm ấm, các mối quan hệ bạn bè mở rộng phong phú. Tình yêu đôi lứa nhận được sự ủng hộ đồng thuận từ dòng tộc.",
      "thoi_van": "Nước đầm tụ trên mặt đất, vận khí hưng thịnh sum vầy. Quân tử chuẩn bị phương tiện phòng vệ, đề phòng mọi hiểm họa bất ngờ (giới bất ngu)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tụy biểu thị sự quy tụ nhân tâm, hội tụ tinh hoa tài vật đông đảo. Nơi nào đông đúc thì nơi đó dễ phát sinh hỗn loạn, cần tu bổ binh khí phòng bị bất trắc.",
      "su_nghiep": "Huy động vốn và tập hợp đội ngũ nhân tài thành công. Doanh nghiệp mở rộng quy mô, cần siết chặt an ninh và quản trị rủi ro nội bộ.",
      "tai_chinh": "Tài chính quy tụ dồi dào từ nhiều nguồn đầu tư. Cần có kế hoạch quản lý dòng tiền bài bản, tránh thất thoát do buông lỏng kiểm toán.",
      "tinh_cam": "Gia đình sum họp đầm ấm, các mối quan hệ bạn bè mở rộng phong phú. Tình yêu đôi lứa nhận được sự ủng hộ đồng thuận từ dòng tộc.",
      "thoi_van": "Nước đầm tụ trên mặt đất, vận khí hưng thịnh sum vầy. Quân tử chuẩn bị phương tiện phòng vệ, đề phòng mọi hiểm họa bất ngờ (giới bất ngu)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：有孚不終，乃亂乃萃，若號一握為笑，勿恤，往無咎。",
        "am_han_viet": "Sơ Lục: Hữu phu bất chung, nãi loạn nãi tụy, nhược hào nhất ác vi tiếu, vật tuất, vãng vô cữu.",
        "dich_nghia": "Sơ Lục: Có lòng thành tín nhưng chẳng trọn vẹn, lúc rối ren lúc sum họp, ví như kêu gào mà sau lại cười tươi bắt tay nhau, chớ lo âu, tiến tới không lỗi.",
        "tieu_tuong": "Tượng viết: Nãi loạn nãi tụy, kỳ chí loạn dã.",
        "luan_giai": "Ban đầu còn hoang mang dao động trong việc lựa chọn phe nhóm, nhưng sau tìm được người cùng chí hướng thì an tâm hợp tác.",
        "loi_khuyen": "Gạt bỏ những e ngại ngập ngừng ban đầu, mạnh dạn gia nhập tập thể để cùng xây dựng thành quả.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：引吉，無咎，孚乃利用禴。",
        "am_han_viet": "Lục Nhị: Dẫn cát, vô cữu, phu nãi lợi dụng dược.",
        "dich_nghia": "Lục Nhị: Dắt dẫn nhau cùng tiến thì tốt lành, không lỗi, có lòng thành tín thì dù chỉ dâng lễ tế đơn sơ mùa hạ cũng được ban phước.",
        "tieu_tuong": "Tượng viết: Dẫn cát vô cữu, trung vị biến dã.",
        "luan_giai": "Lấy tấm lòng chân thật cảm hóa người trên, cùng nhau gắn kết chân tình mà không cần mâm cao cỗ đầy hình thức giả tạo.",
        "loi_khuyen": "Đối đãi với cộng sự và cấp trên bằng sự chân thành thuần khiết, không cần câu nệ lễ nghi hình thức tốn kém.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：萃如，嗟如，無攸利，往無咎，小吝。",
        "am_han_viet": "Lục Tam: Tụy như, ta như, vô du lợi, vãng vô cữu, tiểu lận.",
        "dich_nghia": "Lục Tam: Muốn nhóm họp mà lại than thở buồn rầu, chẳng có gì lợi, cứ tiến tới thì không lỗi, có chút đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Vãng vô cữu, thượng tốn dã.",
        "luan_giai": "Đứng ngoài rìa tập thể cảm thấy lạc lõng buồn tủi; hãy chủ động hạ mình hòa nhập với người trên thì sẽ hết cô đơn.",
        "loi_khuyen": "Vượt qua sự tự ti mặc cảm, chủ động tìm kiếm sự liên kết và hòa đồng với tập thể xung quanh.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：大吉，無咎。",
        "am_han_viet": "Cửu Tứ: Đại cát, vô cữu.",
        "dich_nghia": "Cửu Tứ: Rất tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Đại cát vô cữu, vị bất đương dã.",
        "luan_giai": "Ở vị thế trọng thần quy tụ được đông đảo lòng dân ủng hộ, giữ lòng chí công vô tư phụng sự đấng minh quân thì đại cát.",
        "loi_khuyen": "Dùng uy tín và sức ảnh hưởng của mình để phụng sự cho mục tiêu chung, tuyệt đối không xây dựng bè phái tư lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：萃有位，無咎。匪孚，元永貞，悔亡。",
        "am_han_viet": "Cửu Ngũ: Tụy hữu vị, vô cữu. Phỉ phu, nguyên vĩnh trinh, hối vong.",
        "dich_nghia": "Cửu Ngũ: Nhóm họp mọi người vì có ngôi vị cao quý, không lỗi. Nếu còn kẻ chưa tin theo, hãy giữ đức cả bền bỉ lâu dài thì hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Tụy hữu vị, chí vị quang dã.",
        "luan_giai": "Là trung tâm quy tụ muôn dân nhờ ngôi vị lãnh đạo, cần lấy đức độ bao dung kiên trì cảm hóa những người chưa tin phục.",
        "loi_khuyen": "Kiên trì chứng minh năng lực và phẩm hạnh bằng hành động thực tế để thuyết phục những người còn hoài nghi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：齎咨涕洟，無咎。",
        "am_han_viet": "Thượng Lục: Tư tư thế di, vô cữu.",
        "dich_nghia": "Thượng Lục: Than thở ngậm ngùi, nước mắt nước mũi ròng ròng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tư tư thế di, vị an thượng dã.",
        "luan_giai": "Ở trên cao tột cùng bị cô độc không ai theo, biết hối hận khóc than nhận lỗi thì tai họa tiêu trừ, tránh được oán hận.",
        "loi_khuyen": "Thành tâm sám hối và hạ bớt cái tôi ngạo mạn, biểu lộ sự chân thành để mong nhận được sự đồng cảm sẻ chia.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：有孚不終，乃亂乃萃，若號一握為笑，勿恤，往無咎。",
        "am_han_viet": "Sơ Lục: Hữu phu bất chung, nãi loạn nãi tụy, nhược hào nhất ác vi tiếu, vật tuất, vãng vô cữu.",
        "dich_nghia": "Sơ Lục: Có lòng thành tín nhưng chẳng trọn vẹn, lúc rối ren lúc sum họp, ví như kêu gào mà sau lại cười tươi bắt tay nhau, chớ lo âu, tiến tới không lỗi.",
        "tieu_tuong": "Tượng viết: Nãi loạn nãi tụy, kỳ chí loạn dã.",
        "luan_giai": "Ban đầu còn hoang mang dao động trong việc lựa chọn phe nhóm, nhưng sau tìm được người cùng chí hướng thì an tâm hợp tác.",
        "loi_khuyen": "Gạt bỏ những e ngại ngập ngừng ban đầu, mạnh dạn gia nhập tập thể để cùng xây dựng thành quả.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：引吉，無咎，孚乃利用禴。",
        "am_han_viet": "Lục Nhị: Dẫn cát, vô cữu, phu nãi lợi dụng dược.",
        "dich_nghia": "Lục Nhị: Dắt dẫn nhau cùng tiến thì tốt lành, không lỗi, có lòng thành tín thì dù chỉ dâng lễ tế đơn sơ mùa hạ cũng được ban phước.",
        "tieu_tuong": "Tượng viết: Dẫn cát vô cữu, trung vị biến dã.",
        "luan_giai": "Lấy tấm lòng chân thật cảm hóa người trên, cùng nhau gắn kết chân tình mà không cần mâm cao cỗ đầy hình thức giả tạo.",
        "loi_khuyen": "Đối đãi với cộng sự và cấp trên bằng sự chân thành thuần khiết, không cần câu nệ lễ nghi hình thức tốn kém.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：萃如，嗟如，無攸利，往無咎，小吝。",
        "am_han_viet": "Lục Tam: Tụy như, ta như, vô du lợi, vãng vô cữu, tiểu lận.",
        "dich_nghia": "Lục Tam: Muốn nhóm họp mà lại than thở buồn rầu, chẳng có gì lợi, cứ tiến tới thì không lỗi, có chút đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Vãng vô cữu, thượng tốn dã.",
        "luan_giai": "Đứng ngoài rìa tập thể cảm thấy lạc lõng buồn tủi; hãy chủ động hạ mình hòa nhập với người trên thì sẽ hết cô đơn.",
        "loi_khuyen": "Vượt qua sự tự ti mặc cảm, chủ động tìm kiếm sự liên kết và hòa đồng với tập thể xung quanh.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：大吉，無咎。",
        "am_han_viet": "Cửu Tứ: Đại cát, vô cữu.",
        "dich_nghia": "Cửu Tứ: Rất tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Đại cát vô cữu, vị bất đương dã.",
        "luan_giai": "Ở vị thế trọng thần quy tụ được đông đảo lòng dân ủng hộ, giữ lòng chí công vô tư phụng sự đấng minh quân thì đại cát.",
        "loi_khuyen": "Dùng uy tín và sức ảnh hưởng của mình để phụng sự cho mục tiêu chung, tuyệt đối không xây dựng bè phái tư lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：萃有位，無咎。匪孚，元永貞，悔亡。",
        "am_han_viet": "Cửu Ngũ: Tụy hữu vị, vô cữu. Phỉ phu, nguyên vĩnh trinh, hối vong.",
        "dich_nghia": "Cửu Ngũ: Nhóm họp mọi người vì có ngôi vị cao quý, không lỗi. Nếu còn kẻ chưa tin theo, hãy giữ đức cả bền bỉ lâu dài thì hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Tụy hữu vị, chí vị quang dã.",
        "luan_giai": "Là trung tâm quy tụ muôn dân nhờ ngôi vị lãnh đạo, cần lấy đức độ bao dung kiên trì cảm hóa những người chưa tin phục.",
        "loi_khuyen": "Kiên trì chứng minh năng lực và phẩm hạnh bằng hành động thực tế để thuyết phục những người còn hoài nghi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：齎咨涕洟，無咎。",
        "am_han_viet": "Thượng Lục: Tư tư thế di, vô cữu.",
        "dich_nghia": "Thượng Lục: Than thở ngậm ngùi, nước mắt nước mũi ròng ròng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tư tư thế di, vị an thượng dã.",
        "luan_giai": "Ở trên cao tột cùng bị cô độc không ai theo, biết hối hận khóc than nhận lỗi thì tai họa tiêu trừ, tránh được oán hận.",
        "loi_khuyen": "Thành tâm sám hối và hạ bớt cái tôi ngạo mạn, biểu lộ sự chân thành để mong nhận được sự đồng cảm sẻ chia.",
        "cat_hung": "Bình"
      }
    ]
  },
  "46": {
    "id": 46,
    "code": "011000",
    "name": "Địa Phong Thăng",
    "alias": "Địa Phong Thăng",
    "chinese": "升",
    "pinyin": "Shēng",
    "short_meaning": "Cây mọc vươn lên từ lòng đất, tích lũy từng bước nhỏ để thành cao lớn",
    "upper_trigram": {
      "name": "Khôn",
      "element": "Thổ",
      "nature": "Địa (Đất)",
      "symbol": "☷",
      "lines": [
        0,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.7,
    "score": 8.7,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "升：元亨，用見大人，勿恤，南征吉。",
      "am_han_viet": "Thăng: Nguyên hanh, dụng kiến đại nhân, vật tuất, nam chinh cát.",
      "dich_nghia": "Quẻ Thăng: Rất hanh thông, nên đi ra mắt bậc đại nhân, chớ có lo âu, tiến về phương nam thì tốt lành.",
      "thoan_truyen": "Thoán viết: Nhu dĩ thời thăng, tốn nhi thuận, cương trung nhi ứng, thị dĩ đại hanh. Dụng kiến đại nhân vật tuất, hữu khánh dã. Nam chinh cát, chí hành dã."
    },
    "thuan_tu": "Quẻ Thăng: Rất hanh thông, nên đi ra mắt bậc đại nhân, chớ có lo âu, tiến về phương nam thì tốt lành.",
    "thuan_truyen": "Thoán viết: Nhu dĩ thời thăng, tốn nhi thuận, cương trung nhi ứng, thị dĩ đại hanh. Dụng kiến đại nhân vật tuất, hữu khánh dã. Nam chinh cát, chí hành dã.",
    "dai_tuong": "Tượng viết: Địa trung sinh mộc, Thăng. Quân tử dĩ thuận đức, tích tiểu dĩ cao đại.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Thăng chỉ sự thăng tiến vững chắc, thuận chiều tự nhiên như mầm cây trong lòng đất vươn mình thành cổ thụ tỏa bóng mát.",
      "su_nghiep": "Công danh sự nghiệp thăng tiến không ngừng nhờ đức hạnh và năng lực thực chất. Được cấp trên tin cậy giao phó trọng trách lớn.",
      "tai_chinh": "Tài chính tích lũy bền vững, doanh thu gia tăng từng ngày theo đà mở rộng hoạt động sản xuất kinh doanh.",
      "tinh_cam": "Tình cảm tiến triển tự nhiên, ngày càng sâu đậm mặn nồng qua thời gian thử thách. Gia đình êm ấm hạnh phúc.",
      "thoi_van": "Vận khí đang lên như diều gặp gió. Bậc quân tử noi theo đất nuôi cây mà thuận theo đức hạnh, tích lũy từng việc nhỏ để làm nên sự nghiệp lớn lao (tích tiểu dĩ cao đại)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Thăng chỉ sự thăng tiến vững chắc, thuận chiều tự nhiên như mầm cây trong lòng đất vươn mình thành cổ thụ tỏa bóng mát.",
      "su_nghiep": "Công danh sự nghiệp thăng tiến không ngừng nhờ đức hạnh và năng lực thực chất. Được cấp trên tin cậy giao phó trọng trách lớn.",
      "tai_chinh": "Tài chính tích lũy bền vững, doanh thu gia tăng từng ngày theo đà mở rộng hoạt động sản xuất kinh doanh.",
      "tinh_cam": "Tình cảm tiến triển tự nhiên, ngày càng sâu đậm mặn nồng qua thời gian thử thách. Gia đình êm ấm hạnh phúc.",
      "thoi_van": "Vận khí đang lên như diều gặp gió. Bậc quân tử noi theo đất nuôi cây mà thuận theo đức hạnh, tích lũy từng việc nhỏ để làm nên sự nghiệp lớn lao (tích tiểu dĩ cao đại)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：允升，大吉。",
        "am_han_viet": "Sơ Lục: Duẫn thăng, đại cát.",
        "dich_nghia": "Sơ Lục: Được mọi người tin cậy đồng lòng cho thăng tiến, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Duẫn thăng đại cát, thượng hợp chí dã.",
        "luan_giai": "Ngay bước đầu đã được sự tín nhiệm ủng hộ tuyệt đối của cấp trên và đồng sự, con đường tiến thân vô cùng thênh thang.",
        "loi_khuyen": "Tự tin đón nhận cơ hội thăng tiến khi đã có được sự ủng hộ đồng lòng của tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：孚乃利用禴，無咎。",
        "am_han_viet": "Cửu Nhị: Phu nãi lợi dụng dược, vô cữu.",
        "dich_nghia": "Cửu Nhị: Có lòng thành tín thì dù chỉ dâng lễ tế mỏng mùa hạ cũng tốt, không có lỗi.",
        "tieu_tuong": "Tượng viết: Cửu nhị chi phu, hữu hỉ dã.",
        "luan_giai": "Lấy tấm lòng chí thành và tài năng thực chất phụng sự cấp trên, không cần phô trương hình thức mà vẫn được trọng dụng.",
        "loi_khuyen": "Dùng năng lực thực tế và sự trung thành để khẳng định vị trí, không cần hoa mỹ quà cáp giả tạo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：升虛邑。",
        "am_han_viet": "Cửu Tam: Thăng hư ấp.",
        "dich_nghia": "Cửu Tam: Tiến bước như vào ấp trống không người cản trở.",
        "tieu_tuong": "Tượng viết: Thăng hư ấp, vô sở nghi dã.",
        "luan_giai": "Tiến bước thuận lợi dễ dàng như vào chốn không người, không gặp phải bất kỳ sự kháng cự hay trở ngại nào.",
        "loi_khuyen": "Tận dụng thời cơ thuận lợi để đẩy nhanh tiến độ dự án, thẳng tiến tới mục tiêu không chút do dự.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：王用亨于岐山，吉無咎。",
        "am_han_viet": "Lục Tứ: Vương dụng hanh vu Kỳ Sơn, cát vô cữu.",
        "dich_nghia": "Lục Tứ: Vua đem lễ tế lễ ở núi Kỳ Sơn, tốt lành không có lỗi.",
        "tieu_tuong": "Tượng viết: Vương dụng hanh vu Kỳ Sơn, thuận sự dã.",
        "luan_giai": "Thăng tiến lên vị trí cận kề quân vương, dốc lòng phụng sự việc công như Văn Vương tế trời ở Kỳ Sơn, phúc trạch lâu dài.",
        "loi_khuyen": "Giữ trọn đạo trung thuận và tận tụy cống hiến khi đã đạt được vị trí then chốt bên cạnh lãnh đạo cao nhất.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞吉，升階。",
        "am_han_viet": "Lục Ngũ: Trinh cát, thăng giai.",
        "dich_nghia": "Lục Ngũ: Giữ vững chính đạo thì tốt lành, bước lên từng bậc thềm vinh quang vững chắc.",
        "tieu_tuong": "Tượng viết: Trinh cát thăng giai, đại đắc chí dã.",
        "luan_giai": "Ở đỉnh cao quyền lực thăng tiến một cách đĩnh đạc từng bước theo đúng trình tự kỷ cương, công thành danh toại trọn vẹn.",
        "loi_khuyen": "Tiếp tục thăng tiến một cách bài bản vững chắc, tôn trọng trật tự thứ bậc để bảo đảm thành công lâu bền.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：冥升，利于不息之貞。",
        "am_han_viet": "Thượng Lục: Minh thăng, lợi vu bất tức chi trinh.",
        "dich_nghia": "Thượng Lục: Thăng tiến mù quáng trong đêm tối, lợi ở chỗ chuyển lòng tham vọng đó thành sự bền bỉ tu dưỡng đạo đức không ngừng nghỉ.",
        "tieu_tuong": "Tượng viết: Minh thăng tại thượng, tiêu bất phú dã.",
        "luan_giai": "Đã lên tột đỉnh mà vẫn tham lam mưu cầu danh lợi mù quáng ắt sẽ ngã đau; phải chuyển năng lượng đó vào việc tu tâm tích đức.",
        "loi_khuyen": "Dừng lại tham vọng quyền lực trần tục khi đã ở đỉnh cao; chuyển hướng sang bồi dưỡng đạo đức và cống hiến tinh thần.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：允升，大吉。",
        "am_han_viet": "Sơ Lục: Duẫn thăng, đại cát.",
        "dich_nghia": "Sơ Lục: Được mọi người tin cậy đồng lòng cho thăng tiến, rất tốt lành.",
        "tieu_tuong": "Tượng viết: Duẫn thăng đại cát, thượng hợp chí dã.",
        "luan_giai": "Ngay bước đầu đã được sự tín nhiệm ủng hộ tuyệt đối của cấp trên và đồng sự, con đường tiến thân vô cùng thênh thang.",
        "loi_khuyen": "Tự tin đón nhận cơ hội thăng tiến khi đã có được sự ủng hộ đồng lòng của tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：孚乃利用禴，無咎。",
        "am_han_viet": "Cửu Nhị: Phu nãi lợi dụng dược, vô cữu.",
        "dich_nghia": "Cửu Nhị: Có lòng thành tín thì dù chỉ dâng lễ tế mỏng mùa hạ cũng tốt, không có lỗi.",
        "tieu_tuong": "Tượng viết: Cửu nhị chi phu, hữu hỉ dã.",
        "luan_giai": "Lấy tấm lòng chí thành và tài năng thực chất phụng sự cấp trên, không cần phô trương hình thức mà vẫn được trọng dụng.",
        "loi_khuyen": "Dùng năng lực thực tế và sự trung thành để khẳng định vị trí, không cần hoa mỹ quà cáp giả tạo.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：升虛邑。",
        "am_han_viet": "Cửu Tam: Thăng hư ấp.",
        "dich_nghia": "Cửu Tam: Tiến bước như vào ấp trống không người cản trở.",
        "tieu_tuong": "Tượng viết: Thăng hư ấp, vô sở nghi dã.",
        "luan_giai": "Tiến bước thuận lợi dễ dàng như vào chốn không người, không gặp phải bất kỳ sự kháng cự hay trở ngại nào.",
        "loi_khuyen": "Tận dụng thời cơ thuận lợi để đẩy nhanh tiến độ dự án, thẳng tiến tới mục tiêu không chút do dự.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：王用亨于岐山，吉無咎。",
        "am_han_viet": "Lục Tứ: Vương dụng hanh vu Kỳ Sơn, cát vô cữu.",
        "dich_nghia": "Lục Tứ: Vua đem lễ tế lễ ở núi Kỳ Sơn, tốt lành không có lỗi.",
        "tieu_tuong": "Tượng viết: Vương dụng hanh vu Kỳ Sơn, thuận sự dã.",
        "luan_giai": "Thăng tiến lên vị trí cận kề quân vương, dốc lòng phụng sự việc công như Văn Vương tế trời ở Kỳ Sơn, phúc trạch lâu dài.",
        "loi_khuyen": "Giữ trọn đạo trung thuận và tận tụy cống hiến khi đã đạt được vị trí then chốt bên cạnh lãnh đạo cao nhất.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞吉，升階。",
        "am_han_viet": "Lục Ngũ: Trinh cát, thăng giai.",
        "dich_nghia": "Lục Ngũ: Giữ vững chính đạo thì tốt lành, bước lên từng bậc thềm vinh quang vững chắc.",
        "tieu_tuong": "Tượng viết: Trinh cát thăng giai, đại đắc chí dã.",
        "luan_giai": "Ở đỉnh cao quyền lực thăng tiến một cách đĩnh đạc từng bước theo đúng trình tự kỷ cương, công thành danh toại trọn vẹn.",
        "loi_khuyen": "Tiếp tục thăng tiến một cách bài bản vững chắc, tôn trọng trật tự thứ bậc để bảo đảm thành công lâu bền.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：冥升，利于不息之貞。",
        "am_han_viet": "Thượng Lục: Minh thăng, lợi vu bất tức chi trinh.",
        "dich_nghia": "Thượng Lục: Thăng tiến mù quáng trong đêm tối, lợi ở chỗ chuyển lòng tham vọng đó thành sự bền bỉ tu dưỡng đạo đức không ngừng nghỉ.",
        "tieu_tuong": "Tượng viết: Minh thăng tại thượng, tiêu bất phú dã.",
        "luan_giai": "Đã lên tột đỉnh mà vẫn tham lam mưu cầu danh lợi mù quáng ắt sẽ ngã đau; phải chuyển năng lượng đó vào việc tu tâm tích đức.",
        "loi_khuyen": "Dừng lại tham vọng quyền lực trần tục khi đã ở đỉnh cao; chuyển hướng sang bồi dưỡng đạo đức và cống hiến tinh thần.",
        "cat_hung": "Bình"
      }
    ]
  },
  "47": {
    "id": 47,
    "code": "010110",
    "name": "Trạch Thủy Khốn",
    "alias": "Trạch Thủy Khốn",
    "chinese": "困",
    "pinyin": "Kùn",
    "short_meaning": "Đầm cạn kiệt nước, hiểm nghèo khốn cùng, người quân tử liều bỏ thân mạng để toại chí",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 3.2,
    "score": 3.2,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "困：亨，貞，大人吉，無咎，有言不信。",
      "am_han_viet": "Khốn: Hanh, trinh, đại nhân cát, vô cữu, hữu ngôn bất tín.",
      "dich_nghia": "Quẻ Khốn: Hanh thông, giữ chính bền, bậc đại nhân mới tốt lành, không lỗi, nói ra lời chẳng ai tin.",
      "thoan_truyen": "Thoán viết: Khốn, cương yểm dã. Hiểm dĩ duyệt, khốn nhi bất thất kỳ sở hanh, kỳ duy quân tử hồ! Trinh đại nhân cát, dĩ cương trung dã. Hữu ngôn bất tín, thượng khẩu nãi cùng dã."
    },
    "thuan_tu": "Quẻ Khốn: Hanh thông, giữ chính bền, bậc đại nhân mới tốt lành, không lỗi, nói ra lời chẳng ai tin.",
    "thuan_truyen": "Thoán viết: Khốn, cương yểm dã. Hiểm dĩ duyệt, khốn nhi bất thất kỳ sở hanh, kỳ duy quân tử hồ! Trinh đại nhân cát, dĩ cương trung dã. Hữu ngôn bất tín, thượng khẩu nãi cùng dã.",
    "dai_tuong": "Tượng viết: Trạch vô thủy, Khốn. Quân tử dĩ trí mạng toại chí.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Khốn tượng trưng cho sự bế tắc cùng cực, tài nguyên cạn kiệt như đầm nước rút hết nước. Lúc này nói năng thanh minh chẳng ai tin, chỉ có bậc đại nhân giữ tâm an định mới vượt qua được.",
      "su_nghiep": "Công việc lâm vào khủng hoảng nghiêm trọng, tiếng nói mất uy tín, bị gièm pha cô lập. Dừng ngay việc tranh cãi phân bua, âm thầm nhẫn nhịn giải quyết khó khăn.",
      "tai_chinh": "Khủng hoảng thanh khoản, dòng tiền cạn kiệt hoàn toàn, nợ nần bủa vây. Phải chấp nhận cắt lỗ, thu hẹp tối đa chi phí sinh hoạt.",
      "tinh_cam": "Tình cảm rơi vào khủng hoảng gay gắt vì áp lực kinh tế và sự nghi ngờ lẫn nhau. Cần đồng cam cộng khổ vượt qua sóng gió thử thách.",
      "thoi_van": "Vận khí cực kỳ bĩ cực. Bậc quân tử noi theo đó mà coi nhẹ sống chết (trí mạng) để kiên trì thực hiện chí hướng cao đẹp (toại chí)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Khốn tượng trưng cho sự bế tắc cùng cực, tài nguyên cạn kiệt như đầm nước rút hết nước. Lúc này nói năng thanh minh chẳng ai tin, chỉ có bậc đại nhân giữ tâm an định mới vượt qua được.",
      "su_nghiep": "Công việc lâm vào khủng hoảng nghiêm trọng, tiếng nói mất uy tín, bị gièm pha cô lập. Dừng ngay việc tranh cãi phân bua, âm thầm nhẫn nhịn giải quyết khó khăn.",
      "tai_chinh": "Khủng hoảng thanh khoản, dòng tiền cạn kiệt hoàn toàn, nợ nần bủa vây. Phải chấp nhận cắt lỗ, thu hẹp tối đa chi phí sinh hoạt.",
      "tinh_cam": "Tình cảm rơi vào khủng hoảng gay gắt vì áp lực kinh tế và sự nghi ngờ lẫn nhau. Cần đồng cam cộng khổ vượt qua sóng gió thử thách.",
      "thoi_van": "Vận khí cực kỳ bĩ cực. Bậc quân tử noi theo đó mà coi nhẹ sống chết (trí mạng) để kiên trì thực hiện chí hướng cao đẹp (toại chí)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：臀困于株木，入于幽谷，三歲不覿。",
        "am_han_viet": "Sơ Lục: Đồn khốn vu chu mộc, nhập vu u cốc, tam tuế bất địch.",
        "dich_nghia": "Sơ Lục: Mông bị kẹt khốn nơi gốc cây khô, chìm sâu vào hẻm núi u tối, ba năm chẳng nhìn thấy ai.",
        "tieu_tuong": "Tượng viết: Nhập vu u cốc, u bất minh dã.",
        "luan_giai": "Ngay từ đầu đã bị giam hãm trong cảnh khốn cùng tăm tối, ý chí suy sụp chán chường không tìm thấy lối ra.",
        "loi_khuyen": "Kiên nhẫn chấp nhận hoàn cảnh bế tắc hiện tại, tĩnh tâm dưỡng sức chờ đợi thời gian xóa nhòa khó khăn.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：困于酒食，朱紱方來，利用享祀，征凶，無咎。",
        "am_han_viet": "Cửu Nhị: Khốn vu tửu thực, chu phất phương lai, lợi dụng hưởng tự, chinh hung, vô cữu.",
        "dich_nghia": "Cửu Nhị: Khốn đốn vì rượu thịt bổng lộc, áo đỏ chu phất của triều đình sắp ban đến, lợi về việc tế lễ thần linh, vội tiến thì hung, không lỗi.",
        "tieu_tuong": "Tượng viết: Khốn vu tửu thực, trung hữu khánh dã.",
        "luan_giai": "Dù trong cảnh khốn khó nhưng nhờ đức trung chính nên sắp được cấp trên trọng dụng ban ân lộc; chớ nên hấp tấp tiến bừa mà hãy giữ lòng thành kính.",
        "loi_khuyen": "Giữ vững nhân cách trong gian khó, không tham lam bổng lộc nhất thời; kiên trì làm việc tốt sẽ được đền đáp xứng đáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：困于石，據于蒺藜，入于其宮，不見其妻，凶。",
        "am_han_viet": "Lục Tam: Khốn vu thạch, cứ vu tật lê, nhập vu kỳ cung, bất kiến kỳ thê, hung.",
        "dich_nghia": "Lục Tam: Khốn đốn vì đá chắn phía trước, tựa lưng vào bụi gai tật lê phía sau, trở về nhà riêng lại chẳng thấy vợ đâu, hung hại khôn cùng.",
        "tieu_tuong": "Tượng viết: Cứ vu tật lê, thừa cương dã. Nhập vu kỳ cung bất kiến kỳ thê, bất tường dã.",
        "luan_giai": "Tiến thoái lưỡng nan, dựa vào nơi nguy hiểm độc hại, đến cả chỗ dựa gia đình ruột thịt cũng tan nát bỏ rơi, hung hiểm tột cùng.",
        "loi_khuyen": "Dừng ngay việc trông cậy vào những chỗ dựa độc hại không đáng tin; chuẩn bị tinh thần đối diện với sự cô độc hoàn toàn.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：來徐徐，困于金車，吝，有終。",
        "am_han_viet": "Cửu Tứ: Lai từ từ, khốn vu kim xa, lận, hữu chung.",
        "dich_nghia": "Cửu Tứ: Đến từ từ chậm trễ, bị khốn kẹt nơi cỗ xe vàng sang trọng, có chút bẽ bàng nhưng rốt cuộc kết cục tốt lành.",
        "tieu_tuong": "Tượng viết: Lai từ từ, chí tại hạ dã. Dĩ xử bất đương, hữu ứng dã.",
        "luan_giai": "Muốn đến cứu giúp người dưới nhưng bị ràng buộc bởi địa vị giàu sang quyền quý, tuy chậm trễ đôi chút nhưng sau cùng cũng tới nơi hiệp lực.",
        "loi_khuyen": "Vượt qua sự ràng buộc của danh lợi địa vị để xuống cứu giúp đồng sự; kiên trì hành động dẫu có chậm trễ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：劓刖，困于赤紱，乃徐有說，利用祭祀。",
        "am_han_viet": "Cửu Ngũ: Tị nguyệt, khốn vu xích phất, nãi từ hữu thoát, lợi dụng tế tự.",
        "dich_nghia": "Cửu Ngũ: Bị xẻo mũi chặt chân nhục nhã, khốn đốn vì chức vị áo đỏ xích phất, rồi sẽ thong thả cởi bỏ giải thoát, lợi về việc tế tự thần linh.",
        "tieu_tuong": "Tượng viết: Tị nguyệt, chí vị đắc dã. Nãi từ hữu thoát, dĩ trung trực dã. Lợi dụng tế tự, thụ phúc dã.",
        "luan_giai": "Ở ngôi chí tôn mà bị tiểu nhân trên dưới chèn ép gây tổn thương nhục nhã, nhưng giữ tâm trung trực thành kính ắt sẽ dần thoát khỏi vòng cương tỏa.",
        "loi_khuyen": "Nhẫn nhục chịu đựng sự chèn ép của hoàn cảnh, giữ lòng thành kính hướng thiện thì dần dần khó khăn sẽ tự tháo gỡ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：困于葛藟，于臲卼，曰動悔。有悔，征吉。",
        "am_han_viet": "Thượng Lục: Khốn vu cát lũy, vu nghiệt ngột, viết động hối. Hữu hối, chinh cát.",
        "dich_nghia": "Thượng Lục: Bị khốn nơi dây sắn dây leo chằng chịt, đứng trên đỉnh cao chông chênh nguy khốn, hễ cử động là sợ hối hận. Nếu biết ăn năn hối lỗi mà tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Khốn vu cát lũy, vị đương dã. Động hối hữu hối, cát hành dã.",
        "luan_giai": "Thời kỳ khốn cùng đã đến hồi kết thúc; chỉ cần nhận thức rõ lỗi lầm, dũng cảm chặt đứt dây leo trói buộc để tiến lên thì sẽ thoát nạn.",
        "loi_khuyen": "Dũng cảm phá vỡ các ràng buộc cũ kỹ và thói quen tiêu cực; quyết tâm hành động đổi mới sẽ giúp bạn bước sang trang mới tươi sáng.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：臀困于株木，入于幽谷，三歲不覿。",
        "am_han_viet": "Sơ Lục: Đồn khốn vu chu mộc, nhập vu u cốc, tam tuế bất địch.",
        "dich_nghia": "Sơ Lục: Mông bị kẹt khốn nơi gốc cây khô, chìm sâu vào hẻm núi u tối, ba năm chẳng nhìn thấy ai.",
        "tieu_tuong": "Tượng viết: Nhập vu u cốc, u bất minh dã.",
        "luan_giai": "Ngay từ đầu đã bị giam hãm trong cảnh khốn cùng tăm tối, ý chí suy sụp chán chường không tìm thấy lối ra.",
        "loi_khuyen": "Kiên nhẫn chấp nhận hoàn cảnh bế tắc hiện tại, tĩnh tâm dưỡng sức chờ đợi thời gian xóa nhòa khó khăn.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：困于酒食，朱紱方來，利用享祀，征凶，無咎。",
        "am_han_viet": "Cửu Nhị: Khốn vu tửu thực, chu phất phương lai, lợi dụng hưởng tự, chinh hung, vô cữu.",
        "dich_nghia": "Cửu Nhị: Khốn đốn vì rượu thịt bổng lộc, áo đỏ chu phất của triều đình sắp ban đến, lợi về việc tế lễ thần linh, vội tiến thì hung, không lỗi.",
        "tieu_tuong": "Tượng viết: Khốn vu tửu thực, trung hữu khánh dã.",
        "luan_giai": "Dù trong cảnh khốn khó nhưng nhờ đức trung chính nên sắp được cấp trên trọng dụng ban ân lộc; chớ nên hấp tấp tiến bừa mà hãy giữ lòng thành kính.",
        "loi_khuyen": "Giữ vững nhân cách trong gian khó, không tham lam bổng lộc nhất thời; kiên trì làm việc tốt sẽ được đền đáp xứng đáng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：困于石，據于蒺藜，入于其宮，不見其妻，凶。",
        "am_han_viet": "Lục Tam: Khốn vu thạch, cứ vu tật lê, nhập vu kỳ cung, bất kiến kỳ thê, hung.",
        "dich_nghia": "Lục Tam: Khốn đốn vì đá chắn phía trước, tựa lưng vào bụi gai tật lê phía sau, trở về nhà riêng lại chẳng thấy vợ đâu, hung hại khôn cùng.",
        "tieu_tuong": "Tượng viết: Cứ vu tật lê, thừa cương dã. Nhập vu kỳ cung bất kiến kỳ thê, bất tường dã.",
        "luan_giai": "Tiến thoái lưỡng nan, dựa vào nơi nguy hiểm độc hại, đến cả chỗ dựa gia đình ruột thịt cũng tan nát bỏ rơi, hung hiểm tột cùng.",
        "loi_khuyen": "Dừng ngay việc trông cậy vào những chỗ dựa độc hại không đáng tin; chuẩn bị tinh thần đối diện với sự cô độc hoàn toàn.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：來徐徐，困于金車，吝，有終。",
        "am_han_viet": "Cửu Tứ: Lai từ từ, khốn vu kim xa, lận, hữu chung.",
        "dich_nghia": "Cửu Tứ: Đến từ từ chậm trễ, bị khốn kẹt nơi cỗ xe vàng sang trọng, có chút bẽ bàng nhưng rốt cuộc kết cục tốt lành.",
        "tieu_tuong": "Tượng viết: Lai từ từ, chí tại hạ dã. Dĩ xử bất đương, hữu ứng dã.",
        "luan_giai": "Muốn đến cứu giúp người dưới nhưng bị ràng buộc bởi địa vị giàu sang quyền quý, tuy chậm trễ đôi chút nhưng sau cùng cũng tới nơi hiệp lực.",
        "loi_khuyen": "Vượt qua sự ràng buộc của danh lợi địa vị để xuống cứu giúp đồng sự; kiên trì hành động dẫu có chậm trễ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：劓刖，困于赤紱，乃徐有說，利用祭祀。",
        "am_han_viet": "Cửu Ngũ: Tị nguyệt, khốn vu xích phất, nãi từ hữu thoát, lợi dụng tế tự.",
        "dich_nghia": "Cửu Ngũ: Bị xẻo mũi chặt chân nhục nhã, khốn đốn vì chức vị áo đỏ xích phất, rồi sẽ thong thả cởi bỏ giải thoát, lợi về việc tế tự thần linh.",
        "tieu_tuong": "Tượng viết: Tị nguyệt, chí vị đắc dã. Nãi từ hữu thoát, dĩ trung trực dã. Lợi dụng tế tự, thụ phúc dã.",
        "luan_giai": "Ở ngôi chí tôn mà bị tiểu nhân trên dưới chèn ép gây tổn thương nhục nhã, nhưng giữ tâm trung trực thành kính ắt sẽ dần thoát khỏi vòng cương tỏa.",
        "loi_khuyen": "Nhẫn nhục chịu đựng sự chèn ép của hoàn cảnh, giữ lòng thành kính hướng thiện thì dần dần khó khăn sẽ tự tháo gỡ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：困于葛藟，于臲卼，曰動悔。有悔，征吉。",
        "am_han_viet": "Thượng Lục: Khốn vu cát lũy, vu nghiệt ngột, viết động hối. Hữu hối, chinh cát.",
        "dich_nghia": "Thượng Lục: Bị khốn nơi dây sắn dây leo chằng chịt, đứng trên đỉnh cao chông chênh nguy khốn, hễ cử động là sợ hối hận. Nếu biết ăn năn hối lỗi mà tiến bước thì tốt lành.",
        "tieu_tuong": "Tượng viết: Khốn vu cát lũy, vị đương dã. Động hối hữu hối, cát hành dã.",
        "luan_giai": "Thời kỳ khốn cùng đã đến hồi kết thúc; chỉ cần nhận thức rõ lỗi lầm, dũng cảm chặt đứt dây leo trói buộc để tiến lên thì sẽ thoát nạn.",
        "loi_khuyen": "Dũng cảm phá vỡ các ràng buộc cũ kỹ và thói quen tiêu cực; quyết tâm hành động đổi mới sẽ giúp bạn bước sang trang mới tươi sáng.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "48": {
    "id": 48,
    "code": "011010",
    "name": "Thủy Phong Tỉnh",
    "alias": "Thủy Phong Tỉnh",
    "chinese": "井",
    "pinyin": "Jǐng",
    "short_meaning": "Giếng nước nuôi dưỡng muôn dân, nguồn tài nguyên vô tận cần được nạo vét giữ gìn",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 6.8,
    "score": 6.8,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "井：改邑不改井，無喪無得，往來井井。汔至，亦未繘井，羸其瓶，凶。",
      "am_han_viet": "Tỉnh: Cải ấp bất cải tỉnh, vô táng vô đắc, vãng lai tỉnh tỉnh. Hất chí, diệc vị duật tỉnh, luy kỳ bình, hung.",
      "dich_nghia": "Quẻ Tỉnh: Đổi dời làng xóm nhưng không đổi được giếng nước, chẳng mất chẳng được, người qua kẻ lại đều múc nước giếng. Nước sắp kéo lên tới miệng giếng nhưng dây chưa tới giếng làm vỡ bình nước, hung hại.",
      "thoan_truyen": "Thoán viết: Tốn hồ thủy nhi thượng thủy, Tỉnh. Tỉnh dưỡng nhi bất cùng dã. Cải ấp bất cải tỉnh, nãi dĩ cương trung dã. Hất chí diệc vị duật tỉnh, vị hữu công dã. Luy kỳ bình, thị dĩ hung dã."
    },
    "thuan_tu": "Quẻ Tỉnh: Đổi dời làng xóm nhưng không đổi được giếng nước, chẳng mất chẳng được, người qua kẻ lại đều múc nước giếng. Nước sắp kéo lên tới miệng giếng nhưng dây chưa tới giếng làm vỡ bình nước, hung hại.",
    "thuan_truyen": "Thoán viết: Tốn hồ thủy nhi thượng thủy, Tỉnh. Tỉnh dưỡng nhi bất cùng dã. Cải ấp bất cải tỉnh, nãi dĩ cương trung dã. Hất chí diệc vị duật tỉnh, vị hữu công dã. Luy kỳ bình, thị dĩ hung dã.",
    "dai_tuong": "Tượng viết: Mộc thượng hữu thủy, Tỉnh. Quân tử dĩ lao dân khuyến tương.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tỉnh tượng trưng cho nguồn tài nguyên và tri thức dồi dào nuôi dưỡng đời sống con người. Giếng cần được nạo vét trong sạch và phải cẩn trọng kéo gàu nước đến giọt cuối cùng.",
      "su_nghiep": "Củng cố năng lực cốt lõi và giá trị nền tảng của doanh nghiệp. Đào tạo nhân sự bài bản và kiên trì theo đuổi dự án đến cùng, tránh làm hỏng việc ở phút chót.",
      "tai_chinh": "Tài chính ổn định đều đặn như dòng nước ngầm. Thích hợp đầu tư dài hạn vào các ngành dịch vụ thiết yếu phục vụ đời sống cộng đồng.",
      "tinh_cam": "Tình cảm chân thành sâu lắng nhưng cần sự vun đắp kiên trì mỗi ngày. Tránh nóng nảy vô cớ làm tổn thương phá vỡ hạnh phúc đang xây dựng.",
      "thoi_van": "Vận khí nuôi dưỡng an hòa. Bậc quân tử noi theo giếng nước mà an ủi vỗ về dân chúng lao khổ (lao dân), khuyến khích sự tương trợ giúp đỡ lẫn nhau (khuyến tương)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tỉnh tượng trưng cho nguồn tài nguyên và tri thức dồi dào nuôi dưỡng đời sống con người. Giếng cần được nạo vét trong sạch và phải cẩn trọng kéo gàu nước đến giọt cuối cùng.",
      "su_nghiep": "Củng cố năng lực cốt lõi và giá trị nền tảng của doanh nghiệp. Đào tạo nhân sự bài bản và kiên trì theo đuổi dự án đến cùng, tránh làm hỏng việc ở phút chót.",
      "tai_chinh": "Tài chính ổn định đều đặn như dòng nước ngầm. Thích hợp đầu tư dài hạn vào các ngành dịch vụ thiết yếu phục vụ đời sống cộng đồng.",
      "tinh_cam": "Tình cảm chân thành sâu lắng nhưng cần sự vun đắp kiên trì mỗi ngày. Tránh nóng nảy vô cớ làm tổn thương phá vỡ hạnh phúc đang xây dựng.",
      "thoi_van": "Vận khí nuôi dưỡng an hòa. Bậc quân tử noi theo giếng nước mà an ủi vỗ về dân chúng lao khổ (lao dân), khuyến khích sự tương trợ giúp đỡ lẫn nhau (khuyến tương)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：井泥不食，舊井無禽。",
        "am_han_viet": "Sơ Lục: Tỉnh nê bất thực, cựu tỉnh vô cầm.",
        "dich_nghia": "Sơ Lục: Đáy giếng bùn lầy chẳng ai uống được, giếng cũ hoang phế chim muông cũng chẳng thèm tới.",
        "tieu_tuong": "Tượng viết: Tỉnh nê bất thực, hạ dã. Cựu tỉnh vô cầm, thời xá dã.",
        "luan_giai": "Ở dưới đáy cùng bị bùn nhơ vấy bẩn, tài năng thui chột không đem lại giá trị cho ai nên bị người đời lãng quên ruồng bỏ.",
        "loi_khuyen": "Nỗ lực thanh lọc tâm hồn và trau dồi lại kỹ năng chuyên môn; rũ bỏ thói quen trì trệ để lấy lại giá trị bản thân.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：井谷射鮒，甕敝漏。",
        "am_han_viet": "Cửu Nhị: Tỉnh cốc xạ phụ, úng bế lậu.",
        "dich_nghia": "Cửu Nhị: Hang giếng bắn cá diếc, chum vò thì rách nát rò rỉ nước.",
        "tieu_tuong": "Tượng viết: Tỉnh cốc xạ phụ, vô dữ dã.",
        "luan_giai": "Có tài năng nhưng lại dùng vào việc vụn vặt tầm thường (bắn cá nhỏ), công cụ phương tiện cũ nát không làm nên nghiệp lớn.",
        "loi_khuyen": "Nâng cấp công cụ và phương pháp làm việc; hướng tài năng vào những mục tiêu lớn lao thay vì tiêu phí vào việc vụn vặt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：井渫不食，為我心惻，可用汲，王明，並受其福。",
        "am_han_viet": "Cửu Tam: Tỉnh xiết bất thực, vi ngã tâm trắc, khả dụng cấp, vương minh, tịnh thụ kỳ phúc.",
        "dich_nghia": "Cửu Tam: Giếng đã nạo vét trong trẻo mà chưa ai uống, khiến lòng ta xót xa thương cảm, nước giếng có thể múc dùng được, nếu vua sáng suốt tin dùng thì cùng được hưởng phúc lành.",
        "tieu_tuong": "Tượng viết: Tỉnh xiết bất thực, hành trắc dã. Cầu vương minh, thụ phúc dã.",
        "luan_giai": "Người tài đức đã được tôi luyện trong sạch sẵn sàng cống hiến nhưng chưa được bề trên đoái hoài; chỉ cần lãnh đạo sáng suốt nhận ra là phúc lớn cho đời.",
        "loi_khuyen": "Kiên nhẫn chờ đợi bậc minh chủ nhận ra giá trị đích thực của bạn; không ngừng duy trì sự trong sạch của phẩm hạnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：井甃，無咎。",
        "am_han_viet": "Lục Tứ: Tỉnh trứu, vô cữu.",
        "dich_nghia": "Lục Tứ: Lát gạch tu bổ thành giếng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tỉnh trứu vô cữu, tu tỉnh dã.",
        "luan_giai": "Tạm ngưng việc múc nước để xây sửa tu bổ thành giếng kiên cố sạch đẹp; biết dừng lại củng cố nội bộ và sửa mình thì rất tốt.",
        "loi_khuyen": "Dành thời gian tu bổ hệ thống cơ sở vật chất và chỉnh đốn kỷ luật nội bộ, tạm hoãn khai thác để nâng cấp chất lượng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：井冽，寒泉食。",
        "am_han_viet": "Cửu Ngũ: Tỉnh liệt, hàn tuyền thực.",
        "dich_nghia": "Cửu Ngũ: Nước giếng trong vắt mát lạnh, nguồn suối ngon ngọt ai ai cũng uống.",
        "tieu_tuong": "Tượng viết: Hàn tuyền chi thực, trung chính dã.",
        "luan_giai": "Đức độ vẹn toàn đạt tới độ tinh khiết tuyệt mỹ như suối nguồn mát lạnh ban phát sự sống cho muôn dân, vạn người ngưỡng vọng.",
        "loi_khuyen": "Phát huy tối đa năng lực cống hiến cho cộng đồng; đem lại nguồn lợi ích thiết thực và trong lành cho mọi người xung quanh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：井收勿幕，有孚元吉。",
        "am_han_viet": "Thượng Lục: Tỉnh thu vật mạc, hữu phu nguyên cát.",
        "dich_nghia": "Thượng Lục: Múc nước giếng lên mà không đậy nắp che đậy, có lòng thành tín rất tốt lành.",
        "tieu_tuong": "Tượng viết: Nguyên cát tại thượng, đại thành dã.",
        "luan_giai": "Công cuộc đào giếng đã hoàn tất viên mãn, để ngỏ giếng nước cho bất kỳ ai qua lại đều được tự do sử dụng; đạo nuôi đời đạt tới đỉnh cao.",
        "loi_khuyen": "Rộng mở tấm lòng và chia sẻ hào phóng thành quả cho tất cả mọi người, đức bác ái sẽ đem lại phúc lộc trường tồn.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：井泥不食，舊井無禽。",
        "am_han_viet": "Sơ Lục: Tỉnh nê bất thực, cựu tỉnh vô cầm.",
        "dich_nghia": "Sơ Lục: Đáy giếng bùn lầy chẳng ai uống được, giếng cũ hoang phế chim muông cũng chẳng thèm tới.",
        "tieu_tuong": "Tượng viết: Tỉnh nê bất thực, hạ dã. Cựu tỉnh vô cầm, thời xá dã.",
        "luan_giai": "Ở dưới đáy cùng bị bùn nhơ vấy bẩn, tài năng thui chột không đem lại giá trị cho ai nên bị người đời lãng quên ruồng bỏ.",
        "loi_khuyen": "Nỗ lực thanh lọc tâm hồn và trau dồi lại kỹ năng chuyên môn; rũ bỏ thói quen trì trệ để lấy lại giá trị bản thân.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：井谷射鮒，甕敝漏。",
        "am_han_viet": "Cửu Nhị: Tỉnh cốc xạ phụ, úng bế lậu.",
        "dich_nghia": "Cửu Nhị: Hang giếng bắn cá diếc, chum vò thì rách nát rò rỉ nước.",
        "tieu_tuong": "Tượng viết: Tỉnh cốc xạ phụ, vô dữ dã.",
        "luan_giai": "Có tài năng nhưng lại dùng vào việc vụn vặt tầm thường (bắn cá nhỏ), công cụ phương tiện cũ nát không làm nên nghiệp lớn.",
        "loi_khuyen": "Nâng cấp công cụ và phương pháp làm việc; hướng tài năng vào những mục tiêu lớn lao thay vì tiêu phí vào việc vụn vặt.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：井渫不食，為我心惻，可用汲，王明，並受其福。",
        "am_han_viet": "Cửu Tam: Tỉnh xiết bất thực, vi ngã tâm trắc, khả dụng cấp, vương minh, tịnh thụ kỳ phúc.",
        "dich_nghia": "Cửu Tam: Giếng đã nạo vét trong trẻo mà chưa ai uống, khiến lòng ta xót xa thương cảm, nước giếng có thể múc dùng được, nếu vua sáng suốt tin dùng thì cùng được hưởng phúc lành.",
        "tieu_tuong": "Tượng viết: Tỉnh xiết bất thực, hành trắc dã. Cầu vương minh, thụ phúc dã.",
        "luan_giai": "Người tài đức đã được tôi luyện trong sạch sẵn sàng cống hiến nhưng chưa được bề trên đoái hoài; chỉ cần lãnh đạo sáng suốt nhận ra là phúc lớn cho đời.",
        "loi_khuyen": "Kiên nhẫn chờ đợi bậc minh chủ nhận ra giá trị đích thực của bạn; không ngừng duy trì sự trong sạch của phẩm hạnh.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：井甃，無咎。",
        "am_han_viet": "Lục Tứ: Tỉnh trứu, vô cữu.",
        "dich_nghia": "Lục Tứ: Lát gạch tu bổ thành giếng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tỉnh trứu vô cữu, tu tỉnh dã.",
        "luan_giai": "Tạm ngưng việc múc nước để xây sửa tu bổ thành giếng kiên cố sạch đẹp; biết dừng lại củng cố nội bộ và sửa mình thì rất tốt.",
        "loi_khuyen": "Dành thời gian tu bổ hệ thống cơ sở vật chất và chỉnh đốn kỷ luật nội bộ, tạm hoãn khai thác để nâng cấp chất lượng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：井冽，寒泉食。",
        "am_han_viet": "Cửu Ngũ: Tỉnh liệt, hàn tuyền thực.",
        "dich_nghia": "Cửu Ngũ: Nước giếng trong vắt mát lạnh, nguồn suối ngon ngọt ai ai cũng uống.",
        "tieu_tuong": "Tượng viết: Hàn tuyền chi thực, trung chính dã.",
        "luan_giai": "Đức độ vẹn toàn đạt tới độ tinh khiết tuyệt mỹ như suối nguồn mát lạnh ban phát sự sống cho muôn dân, vạn người ngưỡng vọng.",
        "loi_khuyen": "Phát huy tối đa năng lực cống hiến cho cộng đồng; đem lại nguồn lợi ích thiết thực và trong lành cho mọi người xung quanh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：井收勿幕，有孚元吉。",
        "am_han_viet": "Thượng Lục: Tỉnh thu vật mạc, hữu phu nguyên cát.",
        "dich_nghia": "Thượng Lục: Múc nước giếng lên mà không đậy nắp che đậy, có lòng thành tín rất tốt lành.",
        "tieu_tuong": "Tượng viết: Nguyên cát tại thượng, đại thành dã.",
        "luan_giai": "Công cuộc đào giếng đã hoàn tất viên mãn, để ngỏ giếng nước cho bất kỳ ai qua lại đều được tự do sử dụng; đạo nuôi đời đạt tới đỉnh cao.",
        "loi_khuyen": "Rộng mở tấm lòng và chia sẻ hào phóng thành quả cho tất cả mọi người, đức bác ái sẽ đem lại phúc lộc trường tồn.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "49": {
    "id": 49,
    "code": "101110",
    "name": "Trạch Hỏa Cách",
    "alias": "Trạch Hỏa Cách",
    "chinese": "革",
    "pinyin": "Gé",
    "short_meaning": "Cách mạng đổi mới, thuận theo lòng trời và hợp ý muôn dân",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Tứ Thế",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.6,
    "score": 8.6,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "革：巳日乃孚，元亨，利貞，悔亡。",
      "am_han_viet": "Cách: Tị nhật nãi phu, nguyên hanh, lợi trinh, hối vong.",
      "dich_nghia": "Quẻ Cách: Đến ngày cùng tột mới được tin phục, rất hanh thông, giữ chính bền thì có lợi, hối hận tiêu tan.",
      "thoan_truyen": "Thoán viết: Cách, thủy hỏa tương tức, nhị nữ đồng cư, kỳ chí bất tương đắc, viết Cách. Tị nhật nãi phu, cách nhi tín chi. Văn minh dĩ duyệt, đại hanh dĩ chính, cách nhi đương, kỳ hối nãi vong. Thiên địa cách nhi tứ thời thành, Thang Vũ cách mạng, thuận hồ thiên nhi ứng hồ nhân. Cách chi thời đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Cách: Đến ngày cùng tột mới được tin phục, rất hanh thông, giữ chính bền thì có lợi, hối hận tiêu tan.",
    "thuan_truyen": "Thoán viết: Cách, thủy hỏa tương tức, nhị nữ đồng cư, kỳ chí bất tương đắc, viết Cách. Tị nhật nãi phu, cách nhi tín chi. Văn minh dĩ duyệt, đại hanh dĩ chính, cách nhi đương, kỳ hối nãi vong. Thiên địa cách nhi tứ thời thành, Thang Vũ cách mạng, thuận hồ thiên nhi ứng hồ nhân. Cách chi thời đại hĩ tai!",
    "dai_tuong": "Tượng viết: Trạch trung hữu hỏa, Cách. Quân tử dĩ trị lịch minh thời.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Cách là thời kỳ cách tân toàn diện, phá bỏ cái cũ nát để lập nên cái mới tiến bộ. Đổi mới phải đúng thời điểm và được lòng người ủng hộ.",
      "su_nghiep": "Doanh nghiệp tái cấu trúc, đổi mới công nghệ và mô hình vận hành. Chuyển đổi số hoặc thay đổi định hướng chiến lược sẽ mở ra kỷ nguyên phát triển mới.",
      "tai_chinh": "Cơ cấu lại danh mục tài sản, thanh lý các khoản đầu tư lỗi thời. Mạnh dạn rót vốn vào các lĩnh vực kinh tế mới đầy tiềm năng.",
      "tinh_cam": "Tình cảm cần sự đổi mới làm tươi mới không khí yêu đương; giải phóng những khúc mắc cũ kỹ để bước vào giai đoạn thấu hiểu sâu sắc hơn.",
      "thoi_van": "Lửa trong đầm nước, vận hội biến đổi lớn lao. Bậc quân tử noi theo đó mà định ra lịch pháp, làm sáng tỏ thời vụ mùa màng (trị lịch minh thời)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Cách là thời kỳ cách tân toàn diện, phá bỏ cái cũ nát để lập nên cái mới tiến bộ. Đổi mới phải đúng thời điểm và được lòng người ủng hộ.",
      "su_nghiep": "Doanh nghiệp tái cấu trúc, đổi mới công nghệ và mô hình vận hành. Chuyển đổi số hoặc thay đổi định hướng chiến lược sẽ mở ra kỷ nguyên phát triển mới.",
      "tai_chinh": "Cơ cấu lại danh mục tài sản, thanh lý các khoản đầu tư lỗi thời. Mạnh dạn rót vốn vào các lĩnh vực kinh tế mới đầy tiềm năng.",
      "tinh_cam": "Tình cảm cần sự đổi mới làm tươi mới không khí yêu đương; giải phóng những khúc mắc cũ kỹ để bước vào giai đoạn thấu hiểu sâu sắc hơn.",
      "thoi_van": "Lửa trong đầm nước, vận hội biến đổi lớn lao. Bậc quân tử noi theo đó mà định ra lịch pháp, làm sáng tỏ thời vụ mùa màng (trị lịch minh thời)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：鞏用黃牛之革。",
        "am_han_viet": "Sơ Cửu: Củng dụng hoàng ngưu chi cách.",
        "dich_nghia": "Sơ Cửu: Buộc chặt bằng da bò vàng.",
        "tieu_tuong": "Tượng viết: Củng dụng hoàng ngưu, bất khả dĩ hữu vi dã.",
        "luan_giai": "Mới bắt đầu cách tân chưa nên vội manh động, phải dùng dây da bò vàng bền chắc tự kiềm chế chờ thời cơ chín muồi.",
        "loi_khuyen": "Giữ mình kiên định vững vàng, không vội vàng thay đổi cải cách khi chuẩn bị chưa chu toàn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：巳日乃革之，征吉，無咎。",
        "am_han_viet": "Lục Nhị: Tị nhật nãi cách chi, chinh cát, vô cữu.",
        "dich_nghia": "Lục Nhị: Đến ngày cùng tột thời cơ chín muồi mới tiến hành đổi mới, tiến lên thì tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tị nhật cách chi, hành hữu gia dã.",
        "luan_giai": "Thời cơ đã đến, người có đức trung chính đứng ra thực hiện công cuộc đổi mới ắt thành công rực rỡ và được toàn dân tin theo.",
        "loi_khuyen": "Nắm bắt đúng thời điểm vàng để thực thi kế hoạch đổi mới đã chuẩn bị kỹ càng, tự tin tiến bước.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：征凶，貞厲。革言三就，有孚。",
        "am_han_viet": "Cửu Tam: Chinh hung, trinh lệ. Cách ngôn tam tựu, hữu phu.",
        "dich_nghia": "Cửu Tam: Vội tiến thì hung, giữ chính cũng nguy. Bàn bạc việc đổi mới chín chắn qua lại ba lần rồi mới làm thì được tin phục.",
        "tieu_tuong": "Tượng viết: Cách ngôn tam tựu, hựu hà chi hĩ.",
        "luan_giai": "Nóng vội cải cách ắt thất bại; phải thảo luận kỹ lưỡng ba lần để mọi người cùng thấu hiểu và đồng thuận mới tiến hành.",
        "loi_khuyen": "Lấy ý kiến tập thể, lắng nghe phản biện đa chiều trước khi ban hành quy định hay chính sách mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：悔亡，有孚改命，吉。",
        "am_han_viet": "Cửu Tứ: Hối vong, hữu phu cải mệnh, cát.",
        "dich_nghia": "Cửu Tứ: Hối hận tiêu tan, có lòng thành tín thay đổi mệnh lệnh đường lối, tốt lành.",
        "tieu_tuong": "Tượng viết: Cải mệnh chi cát, tín chí dã.",
        "luan_giai": "Được cấp trên ủy thác và lòng dân tin cậy, thực thi việc thay đổi thể chế đường lối một cách hợp lòng người, đại sự thành công.",
        "loi_khuyen": "Quyết đoán thực hiện cải cách khi đã có đủ thẩm quyền và niềm tin ủng hộ của mọi người xung quanh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：大人虎變，未占有孚。",
        "am_han_viet": "Cửu Ngũ: Đại nhân hổ biến, vị chiêm hữu phu.",
        "dich_nghia": "Cửu Ngũ: Bậc đại nhân thay đổi rực rỡ như vằn lông cọp, chẳng cần bói toán muôn dân cũng hết lòng tin phục.",
        "tieu_tuong": "Tượng viết: Đại nhân hổ biến, kỳ văn bính dã.",
        "luan_giai": "Bậc lãnh đạo kiệt xuất thực hiện cải cách lớn lao với phong thái đường đường chính chính rực rỡ, toàn thiên hạ hoan hỷ quy phục.",
        "loi_khuyen": "Hành động đường hoàng minh bạch với tầm nhìn vượt trội, tạo ra chuyển biến tích cực rõ nét cho toàn xã hội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：君子豹變，小人革面，征凶，居貞吉。",
        "am_han_viet": "Thượng Lục: Quân tử báo biến, tiểu nhân cách diện, chinh hung, cư trinh cát.",
        "dich_nghia": "Thượng Lục: Người quân tử biến đổi tinh tế như hoa văn da báo, kẻ tiểu nhân thì đổi mặt phục tùng, vội tiến thì hung, ở yên giữ chính thì tốt.",
        "tieu_tuong": "Tượng viết: Quân tử báo biến, kỳ văn úy dã. Tiểu nhân cách diện, thuận dĩ tòng quân dã.",
        "luan_giai": "Đại cuộc cải cách đã hoàn tất, cần củng cố trật tự và đi vào ổn định; chớ nên xáo trộn thêm nữa mà hãy giữ yên đạo chính.",
        "loi_khuyen": "Ổn định tổ chức sau cải cách, đi vào chiều sâu hoàn thiện chất lượng thay vì tiếp tục xáo trộn cấu trúc.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：鞏用黃牛之革。",
        "am_han_viet": "Sơ Cửu: Củng dụng hoàng ngưu chi cách.",
        "dich_nghia": "Sơ Cửu: Buộc chặt bằng da bò vàng.",
        "tieu_tuong": "Tượng viết: Củng dụng hoàng ngưu, bất khả dĩ hữu vi dã.",
        "luan_giai": "Mới bắt đầu cách tân chưa nên vội manh động, phải dùng dây da bò vàng bền chắc tự kiềm chế chờ thời cơ chín muồi.",
        "loi_khuyen": "Giữ mình kiên định vững vàng, không vội vàng thay đổi cải cách khi chuẩn bị chưa chu toàn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：巳日乃革之，征吉，無咎。",
        "am_han_viet": "Lục Nhị: Tị nhật nãi cách chi, chinh cát, vô cữu.",
        "dich_nghia": "Lục Nhị: Đến ngày cùng tột thời cơ chín muồi mới tiến hành đổi mới, tiến lên thì tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Tị nhật cách chi, hành hữu gia dã.",
        "luan_giai": "Thời cơ đã đến, người có đức trung chính đứng ra thực hiện công cuộc đổi mới ắt thành công rực rỡ và được toàn dân tin theo.",
        "loi_khuyen": "Nắm bắt đúng thời điểm vàng để thực thi kế hoạch đổi mới đã chuẩn bị kỹ càng, tự tin tiến bước.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：征凶，貞厲。革言三就，有孚。",
        "am_han_viet": "Cửu Tam: Chinh hung, trinh lệ. Cách ngôn tam tựu, hữu phu.",
        "dich_nghia": "Cửu Tam: Vội tiến thì hung, giữ chính cũng nguy. Bàn bạc việc đổi mới chín chắn qua lại ba lần rồi mới làm thì được tin phục.",
        "tieu_tuong": "Tượng viết: Cách ngôn tam tựu, hựu hà chi hĩ.",
        "luan_giai": "Nóng vội cải cách ắt thất bại; phải thảo luận kỹ lưỡng ba lần để mọi người cùng thấu hiểu và đồng thuận mới tiến hành.",
        "loi_khuyen": "Lấy ý kiến tập thể, lắng nghe phản biện đa chiều trước khi ban hành quy định hay chính sách mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：悔亡，有孚改命，吉。",
        "am_han_viet": "Cửu Tứ: Hối vong, hữu phu cải mệnh, cát.",
        "dich_nghia": "Cửu Tứ: Hối hận tiêu tan, có lòng thành tín thay đổi mệnh lệnh đường lối, tốt lành.",
        "tieu_tuong": "Tượng viết: Cải mệnh chi cát, tín chí dã.",
        "luan_giai": "Được cấp trên ủy thác và lòng dân tin cậy, thực thi việc thay đổi thể chế đường lối một cách hợp lòng người, đại sự thành công.",
        "loi_khuyen": "Quyết đoán thực hiện cải cách khi đã có đủ thẩm quyền và niềm tin ủng hộ của mọi người xung quanh.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：大人虎變，未占有孚。",
        "am_han_viet": "Cửu Ngũ: Đại nhân hổ biến, vị chiêm hữu phu.",
        "dich_nghia": "Cửu Ngũ: Bậc đại nhân thay đổi rực rỡ như vằn lông cọp, chẳng cần bói toán muôn dân cũng hết lòng tin phục.",
        "tieu_tuong": "Tượng viết: Đại nhân hổ biến, kỳ văn bính dã.",
        "luan_giai": "Bậc lãnh đạo kiệt xuất thực hiện cải cách lớn lao với phong thái đường đường chính chính rực rỡ, toàn thiên hạ hoan hỷ quy phục.",
        "loi_khuyen": "Hành động đường hoàng minh bạch với tầm nhìn vượt trội, tạo ra chuyển biến tích cực rõ nét cho toàn xã hội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：君子豹變，小人革面，征凶，居貞吉。",
        "am_han_viet": "Thượng Lục: Quân tử báo biến, tiểu nhân cách diện, chinh hung, cư trinh cát.",
        "dich_nghia": "Thượng Lục: Người quân tử biến đổi tinh tế như hoa văn da báo, kẻ tiểu nhân thì đổi mặt phục tùng, vội tiến thì hung, ở yên giữ chính thì tốt.",
        "tieu_tuong": "Tượng viết: Quân tử báo biến, kỳ văn úy dã. Tiểu nhân cách diện, thuận dĩ tòng quân dã.",
        "luan_giai": "Đại cuộc cải cách đã hoàn tất, cần củng cố trật tự và đi vào ổn định; chớ nên xáo trộn thêm nữa mà hãy giữ yên đạo chính.",
        "loi_khuyen": "Ổn định tổ chức sau cải cách, đi vào chiều sâu hoàn thiện chất lượng thay vì tiếp tục xáo trộn cấu trúc.",
        "cat_hung": "Cát"
      }
    ]
  },
  "50": {
    "id": 50,
    "code": "011101",
    "name": "Hỏa Phong Đỉnh",
    "alias": "Hỏa Phong Đỉnh",
    "chinese": "鼎",
    "pinyin": "Dǐng",
    "short_meaning": "Vạc báu đúc nên sự nghiệp mới, nuôi dưỡng hiền tài phụng sự giang sơn",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Nhị Thế",
      "the": 2,
      "ung": 5
    },
    "the_pos": 2,
    "ung_pos": 5,
    "hexagram_score": 9.0,
    "score": 9.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "鼎：元吉，亨。",
      "am_han_viet": "Đỉnh: Nguyên cát, hanh.",
      "dich_nghia": "Quẻ Đỉnh: Rất tốt lành, hanh thông.",
      "thoan_truyen": "Thoán viết: Đỉnh, tượng dã. Dĩ mộc tốn hỏa, hanh nhẫm dã. Thánh nhân hanh dĩ hưởng Thượng Đế, nhi đại hanh dĩ dưỡng thánh hiền. Tốn nhi nhĩ mục thông minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ nguyên hanh."
    },
    "thuan_tu": "Quẻ Đỉnh: Rất tốt lành, hanh thông.",
    "thuan_truyen": "Thoán viết: Đỉnh, tượng dã. Dĩ mộc tốn hỏa, hanh nhẫm dã. Thánh nhân hanh dĩ hưởng Thượng Đế, nhi đại hanh dĩ dưỡng thánh hiền. Tốn nhi nhĩ mục thông minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ nguyên hanh.",
    "dai_tuong": "Tượng viết: Mộc thượng hữu hỏa, Đỉnh. Quân tử dĩ chính vị ngưng mệnh.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Đỉnh tượng trưng cho đỉnh cao vinh quang và sự thành lập cơ nghiệp mới vững chắc như vạc đồng ba chân. Nuôi dưỡng nhân tài để phụng sự quốc gia.",
      "su_nghiep": "Thành lập công ty mới, xác lập vị thế dẫn đầu trong ngành. Thu hút và đãi ngộ xứng đáng các bậc hiền tài chung tay gầy dựng cơ đồ.",
      "tai_chinh": "Tài chính phồn thịnh dồi dào, tích lũy tài sản quý giá lâu dài. Doanh thu vững chãi như thế vạc ba chân.",
      "tinh_cam": "Gia đình thịnh vượng ấm no, vợ chồng hòa thuận tương kính như tân. Con cái thành đạt giỏi giang mang lại danh giá cho dòng tộc.",
      "thoi_van": "Lửa cháy trên gỗ củi, vận khí đại đăng khoa. Bậc quân tử noi theo thế vạc mà giữ vững ngôi vị chính trực để hoàn thành sứ mệnh trời trao (chính vị ngưng mệnh)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Đỉnh tượng trưng cho đỉnh cao vinh quang và sự thành lập cơ nghiệp mới vững chắc như vạc đồng ba chân. Nuôi dưỡng nhân tài để phụng sự quốc gia.",
      "su_nghiep": "Thành lập công ty mới, xác lập vị thế dẫn đầu trong ngành. Thu hút và đãi ngộ xứng đáng các bậc hiền tài chung tay gầy dựng cơ đồ.",
      "tai_chinh": "Tài chính phồn thịnh dồi dào, tích lũy tài sản quý giá lâu dài. Doanh thu vững chãi như thế vạc ba chân.",
      "tinh_cam": "Gia đình thịnh vượng ấm no, vợ chồng hòa thuận tương kính như tân. Con cái thành đạt giỏi giang mang lại danh giá cho dòng tộc.",
      "thoi_van": "Lửa cháy trên gỗ củi, vận khí đại đăng khoa. Bậc quân tử noi theo thế vạc mà giữ vững ngôi vị chính trực để hoàn thành sứ mệnh trời trao (chính vị ngưng mệnh)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鼎顛趾，否臧，得妾以其子，無咎。",
        "am_han_viet": "Sơ Lục: Đỉnh điên chỉ, phỉ tang, đắc thiếp dĩ kỳ tử, vô cữu.",
        "dich_nghia": "Sơ Lục: Lật ngược chân vạc lên để đổ hết cặn bã ra, chẳng phải việc xấu, như lấy nàng hầu để sinh con nối dõi, không có lỗi.",
        "tieu_tuong": "Tượng viết: Đỉnh điên chỉ, vị bội dã. Lợi xuất phỉ, dĩ tòng quý dã.",
        "luan_giai": "Lật đổ cái cũ để tẩy sạch những cặn bã ô uế tích tụ lâu ngày, tạo tiền đề tiếp nhận cái mới tinh khôi, hoàn toàn không có lỗi.",
        "loi_khuyen": "Dũng cảm dọn sạch những tàn dư cặn bã cũ kỹ trước khi khởi động dự án mới, tẩy uế để đón vận hội mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：鼎有實，我仇有疾，不我能即，吉。",
        "am_han_viet": "Cửu Nhị: Đỉnh hữu thực, ngã cừu hữu tật, bất ngã năng tức, cát.",
        "dich_nghia": "Cửu Nhị: Trong vạc đầy ắp thức ăn ngon, kẻ ghen ghét ta mắc tật bệnh chẳng thể làm gì hại được ta, tốt lành.",
        "tieu_tuong": "Tượng viết: Đỉnh hữu thực, thận sở chi dã. Ngã cừu hữu tật, chung vô vưu dã.",
        "luan_giai": "Thực lực dồi dào, nội lực vững mạnh đầy ắp tài năng đạo đức thì kẻ tiểu nhân ganh ghét chỉ biết đứng nhìn mà không thể hãm hại.",
        "loi_khuyen": "Tập trung bồi đắp thực lực nội tại, sự vững mạnh của bạn sẽ là lá chắn tốt nhất trước mọi dèm pha ghen ghét.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：鼎耳革，其行塞，雉膏不食，方雨虧悔，終吉。",
        "am_han_viet": "Cửu Tam: Đỉnh nhĩ cách, kỳ hành tắc, trĩ cao bất thực, phương vũ khuy hối, chung cát.",
        "dich_nghia": "Cửu Tam: Quai vạc bị gãy hỏng, việc di chuyển bị tắc nghẽn, thịt gà trĩ thơm ngon chưa được ăn, chờ khi mưa hòa giải tiêu tan hối hận, sau cùng tốt lành.",
        "tieu_tuong": "Tượng viết: Đỉnh nhĩ cách, thất kỳ nghĩa dã.",
        "luan_giai": "Có tài năng lớn nhưng thiếu phương tiện hoặc thiếu người kết nối nâng đỡ nên tạm thời chưa được trọng dụng; kiên nhẫn đợi âm dương hòa hợp sẽ tỏa sáng.",
        "loi_khuyen": "Kiên nhẫn chờ đợi thời điểm người trên thấu hiểu; không nản lòng khi tài năng tạm thời chưa được công nhận.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：鼎折足，覆公餗，其形渥，凶。",
        "am_han_viet": "Cửu Tứ: Đỉnh chiết túc, phúc công tốc, kỳ hình ác, hung.",
        "dich_nghia": "Cửu Tứ: Vạc bị gãy chân, làm đổ hết thức ăn trân quý của quan công, mặt mũi lấm lem xấu hổ, hung họa khôn cùng.",
        "tieu_tuong": "Tượng viết: Phúc công tốc, tín như hà dã.",
        "luan_giai": "Đức mỏng tài hèn mà gánh vác trọng trách quá lớn của quốc gia, ắt làm đổ vỡ đại sự, chuốc lấy ô nhục và tai họa.",
        "loi_khuyen": "Lượng sức mình, chớ tham lam nhận lãnh những trọng trách vượt quá khả năng thực tế kẻo làm hỏng đại cuộc.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：鼎黃耳金鉉，利貞。",
        "am_han_viet": "Lục Ngũ: Đỉnh hoàng nhĩ kim huyễn, lợi trinh.",
        "dich_nghia": "Lục Ngũ: Vạc có tai vàng móc đòn khiêng bằng vàng ròng, giữ vững chính đạo thì có lợi.",
        "tieu_tuong": "Tượng viết: Đỉnh hoàng nhĩ, trung dĩ vi thực dã.",
        "luan_giai": "Ở ngôi chí tôn có đức khiêm tốn dung nạp hiền tài (tai vàng), biết dùng người tài giỏi làm rường cột (đòn vàng), sự nghiệp vững bền mãi mãi.",
        "loi_khuyen": "Trân trọng lắng nghe và trọng dụng người tài đức; lấy đức khiêm nhu để lãnh đạo dẫn dắt tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鼎玉鉉，大吉，無不利。",
        "am_han_viet": "Thượng Cửu: Đỉnh ngọc huyễn, đại cát, vô bất lợi.",
        "dich_nghia": "Thượng Cửu: Vạc có đòn khiêng bằng ngọc bích ôn nhu thuần khiết, rất tốt lành, chẳng có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Ngọc huyễn tại thượng, cương nhu tiết dã.",
        "luan_giai": "Đạt tới đỉnh cao đạo đức và tài năng, vừa cứng cỏi vừa ôn nhu như ngọc quý, công đức viên mãn muôn đời ngợi ca.",
        "loi_khuyen": "Rèn luyện phẩm cách cương nhu hòa hợp như ngọc quý; đem hết tâm huyết và kinh nghiệm truyền lại cho đời.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鼎顛趾，否臧，得妾以其子，無咎。",
        "am_han_viet": "Sơ Lục: Đỉnh điên chỉ, phỉ tang, đắc thiếp dĩ kỳ tử, vô cữu.",
        "dich_nghia": "Sơ Lục: Lật ngược chân vạc lên để đổ hết cặn bã ra, chẳng phải việc xấu, như lấy nàng hầu để sinh con nối dõi, không có lỗi.",
        "tieu_tuong": "Tượng viết: Đỉnh điên chỉ, vị bội dã. Lợi xuất phỉ, dĩ tòng quý dã.",
        "luan_giai": "Lật đổ cái cũ để tẩy sạch những cặn bã ô uế tích tụ lâu ngày, tạo tiền đề tiếp nhận cái mới tinh khôi, hoàn toàn không có lỗi.",
        "loi_khuyen": "Dũng cảm dọn sạch những tàn dư cặn bã cũ kỹ trước khi khởi động dự án mới, tẩy uế để đón vận hội mới.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：鼎有實，我仇有疾，不我能即，吉。",
        "am_han_viet": "Cửu Nhị: Đỉnh hữu thực, ngã cừu hữu tật, bất ngã năng tức, cát.",
        "dich_nghia": "Cửu Nhị: Trong vạc đầy ắp thức ăn ngon, kẻ ghen ghét ta mắc tật bệnh chẳng thể làm gì hại được ta, tốt lành.",
        "tieu_tuong": "Tượng viết: Đỉnh hữu thực, thận sở chi dã. Ngã cừu hữu tật, chung vô vưu dã.",
        "luan_giai": "Thực lực dồi dào, nội lực vững mạnh đầy ắp tài năng đạo đức thì kẻ tiểu nhân ganh ghét chỉ biết đứng nhìn mà không thể hãm hại.",
        "loi_khuyen": "Tập trung bồi đắp thực lực nội tại, sự vững mạnh của bạn sẽ là lá chắn tốt nhất trước mọi dèm pha ghen ghét.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：鼎耳革，其行塞，雉膏不食，方雨虧悔，終吉。",
        "am_han_viet": "Cửu Tam: Đỉnh nhĩ cách, kỳ hành tắc, trĩ cao bất thực, phương vũ khuy hối, chung cát.",
        "dich_nghia": "Cửu Tam: Quai vạc bị gãy hỏng, việc di chuyển bị tắc nghẽn, thịt gà trĩ thơm ngon chưa được ăn, chờ khi mưa hòa giải tiêu tan hối hận, sau cùng tốt lành.",
        "tieu_tuong": "Tượng viết: Đỉnh nhĩ cách, thất kỳ nghĩa dã.",
        "luan_giai": "Có tài năng lớn nhưng thiếu phương tiện hoặc thiếu người kết nối nâng đỡ nên tạm thời chưa được trọng dụng; kiên nhẫn đợi âm dương hòa hợp sẽ tỏa sáng.",
        "loi_khuyen": "Kiên nhẫn chờ đợi thời điểm người trên thấu hiểu; không nản lòng khi tài năng tạm thời chưa được công nhận.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：鼎折足，覆公餗，其形渥，凶。",
        "am_han_viet": "Cửu Tứ: Đỉnh chiết túc, phúc công tốc, kỳ hình ác, hung.",
        "dich_nghia": "Cửu Tứ: Vạc bị gãy chân, làm đổ hết thức ăn trân quý của quan công, mặt mũi lấm lem xấu hổ, hung họa khôn cùng.",
        "tieu_tuong": "Tượng viết: Phúc công tốc, tín như hà dã.",
        "luan_giai": "Đức mỏng tài hèn mà gánh vác trọng trách quá lớn của quốc gia, ắt làm đổ vỡ đại sự, chuốc lấy ô nhục và tai họa.",
        "loi_khuyen": "Lượng sức mình, chớ tham lam nhận lãnh những trọng trách vượt quá khả năng thực tế kẻo làm hỏng đại cuộc.",
        "cat_hung": "Đại Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：鼎黃耳金鉉，利貞。",
        "am_han_viet": "Lục Ngũ: Đỉnh hoàng nhĩ kim huyễn, lợi trinh.",
        "dich_nghia": "Lục Ngũ: Vạc có tai vàng móc đòn khiêng bằng vàng ròng, giữ vững chính đạo thì có lợi.",
        "tieu_tuong": "Tượng viết: Đỉnh hoàng nhĩ, trung dĩ vi thực dã.",
        "luan_giai": "Ở ngôi chí tôn có đức khiêm tốn dung nạp hiền tài (tai vàng), biết dùng người tài giỏi làm rường cột (đòn vàng), sự nghiệp vững bền mãi mãi.",
        "loi_khuyen": "Trân trọng lắng nghe và trọng dụng người tài đức; lấy đức khiêm nhu để lãnh đạo dẫn dắt tập thể.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鼎玉鉉，大吉，無不利。",
        "am_han_viet": "Thượng Cửu: Đỉnh ngọc huyễn, đại cát, vô bất lợi.",
        "dich_nghia": "Thượng Cửu: Vạc có đòn khiêng bằng ngọc bích ôn nhu thuần khiết, rất tốt lành, chẳng có gì là không lợi.",
        "tieu_tuong": "Tượng viết: Ngọc huyễn tại thượng, cương nhu tiết dã.",
        "luan_giai": "Đạt tới đỉnh cao đạo đức và tài năng, vừa cứng cỏi vừa ôn nhu như ngọc quý, công đức viên mãn muôn đời ngợi ca.",
        "loi_khuyen": "Rèn luyện phẩm cách cương nhu hòa hợp như ngọc quý; đem hết tâm huyết và kinh nghiệm truyền lại cho đời.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "51": {
    "id": 51,
    "code": "100100",
    "name": "Thuần Chấn",
    "alias": "Thuần Chấn",
    "chinese": "震",
    "pinyin": "Zhèn",
    "short_meaning": "Sấm vang chấn động trăm dặm, biết sợ hãi tu thân thì tiếng cười nói vẫn an nhiên",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "palace": {
      "name": "Chấn",
      "element": "Mộc",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 7.9,
    "score": 7.9,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "震：亨。震來虩虩，笑言啞啞。震驚百里，不喪匕鬯。",
      "am_han_viet": "Chấn: Hanh. Chấn lai hách hách, tiếu ngôn á á. Chấn kinh bách lý, bất táng chủy xướng.",
      "dich_nghia": "Quẻ Chấn: Hanh thông. Sấm sét ầm ầm sợ hãi kinh hoàng, sau đó cười nói vui vẻ tự nhiên. Sấm vang chấn động trăm dặm mà tay chẳng đánh rơi muỗng tế và chén rượu hương.",
      "thoan_truyen": "Thoán viết: Chấn hanh. Chấn lai hách hách, khủng trí phúc dã. Tiếu ngôn á á, hậu hữu tắc dã. Chấn kinh bách lý, kinh viễn nhi cụ nhĩ dã. Xuất khả dĩ thủ tông miếu xã tắc, dĩ vi tế chủ dã."
    },
    "thuan_tu": "Quẻ Chấn: Hanh thông. Sấm sét ầm ầm sợ hãi kinh hoàng, sau đó cười nói vui vẻ tự nhiên. Sấm vang chấn động trăm dặm mà tay chẳng đánh rơi muỗng tế và chén rượu hương.",
    "thuan_truyen": "Thoán viết: Chấn hanh. Chấn lai hách hách, khủng trí phúc dã. Tiếu ngôn á á, hậu hữu tắc dã. Chấn kinh bách lý, kinh viễn nhi cụ nhĩ dã. Xuất khả dĩ thủ tông miếu xã tắc, dĩ vi tế chủ dã.",
    "dai_tuong": "Tượng viết: Tuấn lôi, Chấn. Quân tử dĩ khủng cụ tu tỉnh.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Chấn tượng trưng cho sự chấn động, biến động bất ngờ đánh thức sự trì trệ. Người biết kinh sợ quy luật trời đất mà tự tu dưỡng thì tâm an định vững vàng.",
      "su_nghiep": "Doanh nghiệp đối diện với những thay đổi chấn động thị trường. Giữ bình tĩnh làm chủ tình thế, biến biến cố thành động lực cải cách vươn lên.",
      "tai_chinh": "Thị trường biến động dữ dội, giá cả dao động lớn. Cần giữ vững nguyên tắc quản trị rủi ro, không hoảng loạn bán tháo tài sản.",
      "tinh_cam": "Xảy ra mâu thuẫn bất ngờ gây chấn động tâm lý đôi bên. Cần bình tâm lắng nghe, thẳng thắn đối diện để củng cố lại sự tin tưởng.",
      "thoi_van": "Sấm sét liên hoàn vang dội. Bậc quân tử noi theo tiếng sấm mà biết sợ hãi tự xét mình tu dưỡng đạo đức (khủng cụ tu tỉnh)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Chấn tượng trưng cho sự chấn động, biến động bất ngờ đánh thức sự trì trệ. Người biết kinh sợ quy luật trời đất mà tự tu dưỡng thì tâm an định vững vàng.",
      "su_nghiep": "Doanh nghiệp đối diện với những thay đổi chấn động thị trường. Giữ bình tĩnh làm chủ tình thế, biến biến cố thành động lực cải cách vươn lên.",
      "tai_chinh": "Thị trường biến động dữ dội, giá cả dao động lớn. Cần giữ vững nguyên tắc quản trị rủi ro, không hoảng loạn bán tháo tài sản.",
      "tinh_cam": "Xảy ra mâu thuẫn bất ngờ gây chấn động tâm lý đôi bên. Cần bình tâm lắng nghe, thẳng thắn đối diện để củng cố lại sự tin tưởng.",
      "thoi_van": "Sấm sét liên hoàn vang dội. Bậc quân tử noi theo tiếng sấm mà biết sợ hãi tự xét mình tu dưỡng đạo đức (khủng cụ tu tỉnh)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：震來虩虩，後笑言啞啞，吉。",
        "am_han_viet": "Sơ Cửu: Chấn lai hách hách, hậu tiếu ngôn á á, cát.",
        "dich_nghia": "Sơ Cửu: Sấm sét đến sợ hãi kinh hoàng, sau đó cười nói tự nhiên vui vẻ, tốt lành.",
        "tieu_tuong": "Tượng viết: Chấn lai hách hách, khủng trí phúc dã. Tiếu ngôn á á, hậu hữu tắc dã.",
        "luan_giai": "Biết lo sợ phòng ngừa hiểm họa từ trước thì khi biến cố ập đến tâm thế vững vàng vượt qua, sau lại hoan hỷ an nhiên.",
        "loi_khuyen": "Chuẩn bị tâm lý đón nhận biến động và biết sợ hãi quy luật nhân quả để tu thân, an lành sẽ tới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：震來厲，億喪貝，躋于九陵，勿逐，七日得。",
        "am_han_viet": "Lục Nhị: Chấn lai lệ, ức táng bối, tê vu cửu lăng, vật trục, thất nhật đắc.",
        "dich_nghia": "Lục Nhị: Sấm sét kéo đến nguy hiểm, mất mát vô số tiền bạc của cải, trèo lên gò cao chín tầng lánh nạn, chớ đuổi theo tìm của, bảy ngày sẽ tự lấy lại được.",
        "tieu_tuong": "Tượng viết: Chấn lai lệ, thừa cương dã.",
        "luan_giai": "Lúc biến cố ập tới gây mất mát tài sản thì coi trọng tính mạng lên hàng đầu, tránh tranh đoạt với kẻ mạnh; sau cơn nguy biến của cải sẽ tự hoàn về.",
        "loi_khuyen": "Bảo vệ an toàn bản thân là trên hết, không tiếc của cải vật chất nhất thời; kiên nhẫn chờ hoàn cảnh bình ổn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：震蘇蘇，震行無眚。",
        "am_han_viet": "Lục Tam: Chấn tô tô, chấn hành vô sảnh.",
        "dich_nghia": "Lục Tam: Sấm sét làm cho kinh hoàng run rẩy, nhân sự chấn động đó mà biết hành động sửa mình thì không gặp tai họa.",
        "tieu_tuong": "Tượng viết: Chấn tô tô, vị bất đương dã.",
        "luan_giai": "Gặp biến cố sợ hãi đến bàng hoàng nhưng biết thức tỉnh đứng dậy hành động cải cách, sửa chữa lỗi lầm thì tai ương tiêu tan.",
        "loi_khuyen": "Mau chóng tỉnh táo thoát khỏi cơn hoảng loạn, hành động cụ thể để khắc phục hậu quả của biến cố.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：震遂泥。",
        "am_han_viet": "Cửu Tứ: Chấn toại nê.",
        "dich_nghia": "Cửu Tứ: Sấm sét chìm ngập vào trong bùn lầy, không phát huy được uy lực.",
        "tieu_tuong": "Tượng viết: Chấn toại nê, vị quang dã.",
        "luan_giai": "Bị kẹt giữa hai hào âm mềm yếu như sấm sét sa vào bãi lầy, ý chí bị thui chột không thể bộc phát sức mạnh chấn hưng.",
        "loi_khuyen": "Tránh để môi trường xung quanh kéo lùi chí tiến thủ; thoát khỏi sự trì trệ của môi trường sống tiêu cực.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：震往來厲，億無喪，有事。",
        "am_han_viet": "Lục Ngũ: Chấn vãng lai lệ, ức vô táng, hữu sự.",
        "dich_nghia": "Lục Ngũ: Sấm sét qua lại đều nguy hiểm, lo lắng nhưng chẳng mất mát gì, vẫn chu toàn việc thờ phụng tế lễ.",
        "tieu_tuong": "Tượng viết: Chấn vãng lai lệ, nguy hành dã. Sự tại trung, đại vô táng dã.",
        "luan_giai": "Ở ngôi vị cao đối mặt với muôn bề chấn động nguy hiểm, giữ vững đạo trung dung lo tròn phận sự cốt lõi thì tài sản sự nghiệp không suy suyển.",
        "loi_khuyen": "Giữ vững sự điềm tĩnh và tập trung vào các nhiệm vụ cốt lõi quan trọng nhất giữa tâm bão biến động.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：震索索，視矍矍，征凶。震不于其躬，于其鄰，無咎。婚媾有言。",
        "am_han_viet": "Thượng Lục: Chấn tác tác, thị quặc quặc, chinh hung. Chấn bất vu kỳ cung, vu kỳ lân, vô cữu. Hôn cấu hữu ngôn.",
        "dich_nghia": "Thượng Lục: Sấm sét đến nỗi run rẩy co rúm, mắt nhìn láo liên kinh hãi, vội tiến thì hung. Sấm sét chưa giáng vào thân mình mà mới giáng vào nhà láng giềng, biết phòng bị thì không lỗi. Việc hôn nhân có lời bàn tán xôn xao.",
        "tieu_tuong": "Tượng viết: Chấn tác tác, trung vị đắc dã. Tuy hung vô cữu, úy lân giới dã.",
        "luan_giai": "Ở tột cùng sự chấn động kinh hoàng mất hết bình tĩnh; nếu thấy nhà bên gặp biến mà biết lo sợ rút kinh nghiệm phòng ngừa cho mình thì thoát nạn.",
        "loi_khuyen": "Nhìn bài học thất bại của người khác để kịp thời chấn chỉnh mình, đừng để biến cố xảy ra với bản thân mới biết sợ.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：震來虩虩，後笑言啞啞，吉。",
        "am_han_viet": "Sơ Cửu: Chấn lai hách hách, hậu tiếu ngôn á á, cát.",
        "dich_nghia": "Sơ Cửu: Sấm sét đến sợ hãi kinh hoàng, sau đó cười nói tự nhiên vui vẻ, tốt lành.",
        "tieu_tuong": "Tượng viết: Chấn lai hách hách, khủng trí phúc dã. Tiếu ngôn á á, hậu hữu tắc dã.",
        "luan_giai": "Biết lo sợ phòng ngừa hiểm họa từ trước thì khi biến cố ập đến tâm thế vững vàng vượt qua, sau lại hoan hỷ an nhiên.",
        "loi_khuyen": "Chuẩn bị tâm lý đón nhận biến động và biết sợ hãi quy luật nhân quả để tu thân, an lành sẽ tới.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：震來厲，億喪貝，躋于九陵，勿逐，七日得。",
        "am_han_viet": "Lục Nhị: Chấn lai lệ, ức táng bối, tê vu cửu lăng, vật trục, thất nhật đắc.",
        "dich_nghia": "Lục Nhị: Sấm sét kéo đến nguy hiểm, mất mát vô số tiền bạc của cải, trèo lên gò cao chín tầng lánh nạn, chớ đuổi theo tìm của, bảy ngày sẽ tự lấy lại được.",
        "tieu_tuong": "Tượng viết: Chấn lai lệ, thừa cương dã.",
        "luan_giai": "Lúc biến cố ập tới gây mất mát tài sản thì coi trọng tính mạng lên hàng đầu, tránh tranh đoạt với kẻ mạnh; sau cơn nguy biến của cải sẽ tự hoàn về.",
        "loi_khuyen": "Bảo vệ an toàn bản thân là trên hết, không tiếc của cải vật chất nhất thời; kiên nhẫn chờ hoàn cảnh bình ổn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：震蘇蘇，震行無眚。",
        "am_han_viet": "Lục Tam: Chấn tô tô, chấn hành vô sảnh.",
        "dich_nghia": "Lục Tam: Sấm sét làm cho kinh hoàng run rẩy, nhân sự chấn động đó mà biết hành động sửa mình thì không gặp tai họa.",
        "tieu_tuong": "Tượng viết: Chấn tô tô, vị bất đương dã.",
        "luan_giai": "Gặp biến cố sợ hãi đến bàng hoàng nhưng biết thức tỉnh đứng dậy hành động cải cách, sửa chữa lỗi lầm thì tai ương tiêu tan.",
        "loi_khuyen": "Mau chóng tỉnh táo thoát khỏi cơn hoảng loạn, hành động cụ thể để khắc phục hậu quả của biến cố.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：震遂泥。",
        "am_han_viet": "Cửu Tứ: Chấn toại nê.",
        "dich_nghia": "Cửu Tứ: Sấm sét chìm ngập vào trong bùn lầy, không phát huy được uy lực.",
        "tieu_tuong": "Tượng viết: Chấn toại nê, vị quang dã.",
        "luan_giai": "Bị kẹt giữa hai hào âm mềm yếu như sấm sét sa vào bãi lầy, ý chí bị thui chột không thể bộc phát sức mạnh chấn hưng.",
        "loi_khuyen": "Tránh để môi trường xung quanh kéo lùi chí tiến thủ; thoát khỏi sự trì trệ của môi trường sống tiêu cực.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：震往來厲，億無喪，有事。",
        "am_han_viet": "Lục Ngũ: Chấn vãng lai lệ, ức vô táng, hữu sự.",
        "dich_nghia": "Lục Ngũ: Sấm sét qua lại đều nguy hiểm, lo lắng nhưng chẳng mất mát gì, vẫn chu toàn việc thờ phụng tế lễ.",
        "tieu_tuong": "Tượng viết: Chấn vãng lai lệ, nguy hành dã. Sự tại trung, đại vô táng dã.",
        "luan_giai": "Ở ngôi vị cao đối mặt với muôn bề chấn động nguy hiểm, giữ vững đạo trung dung lo tròn phận sự cốt lõi thì tài sản sự nghiệp không suy suyển.",
        "loi_khuyen": "Giữ vững sự điềm tĩnh và tập trung vào các nhiệm vụ cốt lõi quan trọng nhất giữa tâm bão biến động.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：震索索，視矍矍，征凶。震不于其躬，于其鄰，無咎。婚媾有言。",
        "am_han_viet": "Thượng Lục: Chấn tác tác, thị quặc quặc, chinh hung. Chấn bất vu kỳ cung, vu kỳ lân, vô cữu. Hôn cấu hữu ngôn.",
        "dich_nghia": "Thượng Lục: Sấm sét đến nỗi run rẩy co rúm, mắt nhìn láo liên kinh hãi, vội tiến thì hung. Sấm sét chưa giáng vào thân mình mà mới giáng vào nhà láng giềng, biết phòng bị thì không lỗi. Việc hôn nhân có lời bàn tán xôn xao.",
        "tieu_tuong": "Tượng viết: Chấn tác tác, trung vị đắc dã. Tuy hung vô cữu, úy lân giới dã.",
        "luan_giai": "Ở tột cùng sự chấn động kinh hoàng mất hết bình tĩnh; nếu thấy nhà bên gặp biến mà biết lo sợ rút kinh nghiệm phòng ngừa cho mình thì thoát nạn.",
        "loi_khuyen": "Nhìn bài học thất bại của người khác để kịp thời chấn chỉnh mình, đừng để biến cố xảy ra với bản thân mới biết sợ.",
        "cat_hung": "Bình"
      }
    ]
  },
  "52": {
    "id": 52,
    "code": "001001",
    "name": "Thuần Cấn",
    "alias": "Thuần Cấn",
    "chinese": "艮",
    "pinyin": "Gèn",
    "short_meaning": "Núi đứng im sừng sững, biết dừng đúng lúc đúng chỗ, tâm an định bất biến",
    "upper_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 6.9,
    "score": 6.9,
    "cat_hung": "Bình",
    "thoan_tu": {
      "han": "艮：艮其背，不獲其身，行其庭，不見其人，無咎。",
      "am_han_viet": "Cấn: Cấn kỳ bối, bất hoạch kỳ thân, hành kỳ đình, bất kiến kỳ nhân, vô cữu.",
      "dich_nghia": "Quẻ Cấn: Dừng ở nơi lưng, chẳng thấy thân mình, đi dạo nơi sân đình, chẳng thấy bóng người, không có lỗi.",
      "thoan_truyen": "Thoán viết: Cấn, chỉ dã. Thời chỉ tắc chỉ, thời hành tắc hành, động tĩnh bất thất kỳ thời, kỳ đạo quang minh. Cấn kỳ chỉ, chỉ kỳ sở dã. Thượng hạ địch ứng, bất tương dữ dã. Thị dĩ bất hoạch kỳ thân, hành kỳ đình bất kiến kỳ nhân, vô cữu dã."
    },
    "thuan_tu": "Quẻ Cấn: Dừng ở nơi lưng, chẳng thấy thân mình, đi dạo nơi sân đình, chẳng thấy bóng người, không có lỗi.",
    "thuan_truyen": "Thoán viết: Cấn, chỉ dã. Thời chỉ tắc chỉ, thời hành tắc hành, động tĩnh bất thất kỳ thời, kỳ đạo quang minh. Cấn kỳ chỉ, chỉ kỳ sở dã. Thượng hạ địch ứng, bất tương dữ dã. Thị dĩ bất hoạch kỳ thân, hành kỳ đình bất kiến kỳ nhân, vô cữu dã.",
    "dai_tuong": "Tượng viết: Kiêm sơn, Cấn. Quân tử dĩ tư bất xuất kỳ vị.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Cấn chỉ sự tĩnh lặng, an định như rặng núi trùng điệp sừng sững. Biết lúc nào nên dừng, lúc nào nên đi, động tĩnh hợp thời thì đạo sáng suốt vô cùng.",
      "su_nghiep": "Công việc cần sự ổn định, không nên mở rộng đầu tư hay thay đổi kế hoạch lúc này. Tập trung củng cố nền tảng, dừng lại đúng lúc để bảo toàn thành quả.",
      "tai_chinh": "Thực hiện chính sách phòng thủ tài chính nghiêm ngặt, giữ tiền mặt và tài sản an toàn, không tham gia các hoạt động tài chính mạo hiểm.",
      "tinh_cam": "Cảm xúc lắng đọng, cần khoảng lặng tĩnh tâm để thấu hiểu chính mình và đối phương. Tránh những đòi hỏi thái quá gây căng thẳng.",
      "thoi_van": "Núi đè lên núi, vận khí ngưng trệ an tĩnh. Người quân tử suy nghĩ không vượt ra khỏi cương vị trách nhiệm của mình (tư bất xuất kỳ vị)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Cấn chỉ sự tĩnh lặng, an định như rặng núi trùng điệp sừng sững. Biết lúc nào nên dừng, lúc nào nên đi, động tĩnh hợp thời thì đạo sáng suốt vô cùng.",
      "su_nghiep": "Công việc cần sự ổn định, không nên mở rộng đầu tư hay thay đổi kế hoạch lúc này. Tập trung củng cố nền tảng, dừng lại đúng lúc để bảo toàn thành quả.",
      "tai_chinh": "Thực hiện chính sách phòng thủ tài chính nghiêm ngặt, giữ tiền mặt và tài sản an toàn, không tham gia các hoạt động tài chính mạo hiểm.",
      "tinh_cam": "Cảm xúc lắng đọng, cần khoảng lặng tĩnh tâm để thấu hiểu chính mình và đối phương. Tránh những đòi hỏi thái quá gây căng thẳng.",
      "thoi_van": "Núi đè lên núi, vận khí ngưng trệ an tĩnh. Người quân tử suy nghĩ không vượt ra khỏi cương vị trách nhiệm của mình (tư bất xuất kỳ vị)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：艮其趾，無咎，利永貞。",
        "am_han_viet": "Sơ Lục: Cấn kỳ chỉ, vô cữu, lợi vĩnh trinh.",
        "dich_nghia": "Sơ Lục: Dừng lại ở ngón chân, không có lỗi, lợi về việc giữ vững chính bền dài lâu.",
        "tieu_tuong": "Tượng viết: Cấn kỳ chỉ, vị thất chính dã.",
        "luan_giai": "Ngay từ bước đầu đã biết dừng lại trước khi sai lầm manh nha xuất hiện, giữ tâm trong sáng bền bỉ thì không bao giờ phạm lỗi.",
        "loi_khuyen": "Dừng lại kịp thời ngay từ ý định ban đầu nếu nhận thấy dấu hiệu sai trái hoặc chưa đủ điều kiện hành động.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：艮其腓，不拯其隨，其心不快。",
        "am_han_viet": "Lục Nhị: Cấn kỳ phì, bất chứng kỳ tùy, kỳ tâm bất khoái.",
        "dich_nghia": "Lục Nhị: Dừng lại ở bắp chân, không cứu vớt được người đi theo trước mình, trong lòng chẳng vui vẻ gì.",
        "tieu_tuong": "Tượng viết: Bất chứng kỳ tùy, vị thính dã.",
        "luan_giai": "Muốn dừng lại nhưng bị người trên lôi kéo tiến bước mù quáng, không can gián được người nên trong lòng sầu muộn bất an.",
        "loi_khuyen": "Cương quyết giữ vững lập trường dừng lại của mình dẫu không can gián được hành động bốc đồng của người khác.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：艮其限，列其夤，厲薰心。",
        "am_han_viet": "Cửu Tam: Cấn kỳ hạn, liệt kỳ dần, lệ huân tâm.",
        "dich_nghia": "Cửu Tam: Dừng lại ở chỗ thắt lưng giáp giới, xé rách xương sống thịt lưng, nguy hiểm hun nóng như thiêu đốt cõi lòng.",
        "tieu_tuong": "Tượng viết: Cấn kỳ hạn, nguy huân tâm dã.",
        "luan_giai": "Cưỡng ép dừng lại một cách cứng nhắc thô bạo khiến thân thể như đứt lìa, tâm trạng bức bối căng thẳng như lửa thiêu đốt.",
        "loi_khuyen": "Không nên gượng ép dừng lại quá đột ngột hay máy móc; cần giải tỏa áp lực tâm lý từ từ một cách tự nhiên.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：艮其身，無咎。",
        "am_han_viet": "Lục Tứ: Cấn kỳ thân, vô cữu.",
        "dich_nghia": "Lục Tứ: Dừng lại ở toàn thân mình, không có lỗi.",
        "tieu_tuong": "Tượng viết: Cấn kỳ thân, chỉ chư cung dã.",
        "luan_giai": "Biết kiềm chế toàn bộ thân tâm và hành vi của bản thân, không để dục vọng cá nhân xúi bẩy làm càn nên hoàn toàn vô tội.",
        "loi_khuyen": "Làm chủ hoàn toàn cảm xúc và hành vi của mình, giữ thân thể và tâm trí an định giữa vòng xoáy cám dỗ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：艮其輔，言有序，悔亡。",
        "am_han_viet": "Lục Ngũ: Cấn kỳ phụ, ngôn hữu tự, hối vong.",
        "dich_nghia": "Lục Ngũ: Dừng lại ở quai hàm nơi miệng lưỡi, lời nói có thứ tự mạch lạc chừng mực, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Cấn kỳ phụ, dĩ trung chính dã.",
        "luan_giai": "Biết cẩn trọng lời ăn tiếng nói, uốn lưỡi bảy lần trước khi nói, lời lẽ khúc chiết có chừng mực nên không rước họa thị phi.",
        "loi_khuyen": "Kiểm soát chặt chẽ lời nói của mình, chỉ phát ngôn khi cần thiết và nói lời chân thật chuẩn mực.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：敦艮，吉。",
        "am_han_viet": "Thượng Cửu: Đôn cấn, cát.",
        "dich_nghia": "Thượng Cửu: Dừng lại một cách đôn hậu vững bền trọn vẹn, tốt lành.",
        "tieu_tuong": "Tượng viết: Đôn cấn chi cát, hậu chung dã.",
        "luan_giai": "Đạt tới cảnh giới an định đôn hậu tuyệt đối, giữ trọn vẹn chữ Dừng từ đầu đến cuối một cách thuần hậu, phúc đức vô biên.",
        "loi_khuyen": "Duy trì sự đôn hậu chân thật và kiên định với lối sống an nhiên tĩnh lặng, hưởng trọn phúc lành trường thọ.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：艮其趾，無咎，利永貞。",
        "am_han_viet": "Sơ Lục: Cấn kỳ chỉ, vô cữu, lợi vĩnh trinh.",
        "dich_nghia": "Sơ Lục: Dừng lại ở ngón chân, không có lỗi, lợi về việc giữ vững chính bền dài lâu.",
        "tieu_tuong": "Tượng viết: Cấn kỳ chỉ, vị thất chính dã.",
        "luan_giai": "Ngay từ bước đầu đã biết dừng lại trước khi sai lầm manh nha xuất hiện, giữ tâm trong sáng bền bỉ thì không bao giờ phạm lỗi.",
        "loi_khuyen": "Dừng lại kịp thời ngay từ ý định ban đầu nếu nhận thấy dấu hiệu sai trái hoặc chưa đủ điều kiện hành động.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：艮其腓，不拯其隨，其心不快。",
        "am_han_viet": "Lục Nhị: Cấn kỳ phì, bất chứng kỳ tùy, kỳ tâm bất khoái.",
        "dich_nghia": "Lục Nhị: Dừng lại ở bắp chân, không cứu vớt được người đi theo trước mình, trong lòng chẳng vui vẻ gì.",
        "tieu_tuong": "Tượng viết: Bất chứng kỳ tùy, vị thính dã.",
        "luan_giai": "Muốn dừng lại nhưng bị người trên lôi kéo tiến bước mù quáng, không can gián được người nên trong lòng sầu muộn bất an.",
        "loi_khuyen": "Cương quyết giữ vững lập trường dừng lại của mình dẫu không can gián được hành động bốc đồng của người khác.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：艮其限，列其夤，厲薰心。",
        "am_han_viet": "Cửu Tam: Cấn kỳ hạn, liệt kỳ dần, lệ huân tâm.",
        "dich_nghia": "Cửu Tam: Dừng lại ở chỗ thắt lưng giáp giới, xé rách xương sống thịt lưng, nguy hiểm hun nóng như thiêu đốt cõi lòng.",
        "tieu_tuong": "Tượng viết: Cấn kỳ hạn, nguy huân tâm dã.",
        "luan_giai": "Cưỡng ép dừng lại một cách cứng nhắc thô bạo khiến thân thể như đứt lìa, tâm trạng bức bối căng thẳng như lửa thiêu đốt.",
        "loi_khuyen": "Không nên gượng ép dừng lại quá đột ngột hay máy móc; cần giải tỏa áp lực tâm lý từ từ một cách tự nhiên.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：艮其身，無咎。",
        "am_han_viet": "Lục Tứ: Cấn kỳ thân, vô cữu.",
        "dich_nghia": "Lục Tứ: Dừng lại ở toàn thân mình, không có lỗi.",
        "tieu_tuong": "Tượng viết: Cấn kỳ thân, chỉ chư cung dã.",
        "luan_giai": "Biết kiềm chế toàn bộ thân tâm và hành vi của bản thân, không để dục vọng cá nhân xúi bẩy làm càn nên hoàn toàn vô tội.",
        "loi_khuyen": "Làm chủ hoàn toàn cảm xúc và hành vi của mình, giữ thân thể và tâm trí an định giữa vòng xoáy cám dỗ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：艮其輔，言有序，悔亡。",
        "am_han_viet": "Lục Ngũ: Cấn kỳ phụ, ngôn hữu tự, hối vong.",
        "dich_nghia": "Lục Ngũ: Dừng lại ở quai hàm nơi miệng lưỡi, lời nói có thứ tự mạch lạc chừng mực, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Cấn kỳ phụ, dĩ trung chính dã.",
        "luan_giai": "Biết cẩn trọng lời ăn tiếng nói, uốn lưỡi bảy lần trước khi nói, lời lẽ khúc chiết có chừng mực nên không rước họa thị phi.",
        "loi_khuyen": "Kiểm soát chặt chẽ lời nói của mình, chỉ phát ngôn khi cần thiết và nói lời chân thật chuẩn mực.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：敦艮，吉。",
        "am_han_viet": "Thượng Cửu: Đôn cấn, cát.",
        "dich_nghia": "Thượng Cửu: Dừng lại một cách đôn hậu vững bền trọn vẹn, tốt lành.",
        "tieu_tuong": "Tượng viết: Đôn cấn chi cát, hậu chung dã.",
        "luan_giai": "Đạt tới cảnh giới an định đôn hậu tuyệt đối, giữ trọn vẹn chữ Dừng từ đầu đến cuối một cách thuần hậu, phúc đức vô biên.",
        "loi_khuyen": "Duy trì sự đôn hậu chân thật và kiên định với lối sống an nhiên tĩnh lặng, hưởng trọn phúc lành trường thọ.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "53": {
    "id": 53,
    "code": "001011",
    "name": "Phong Sơn Tiệm",
    "alias": "Phong Sơn Tiệm",
    "chinese": "漸",
    "pinyin": "Jiàn",
    "short_meaning": "Tiến bước tuần tự vững chắc như chim nhạn bay về núi, gái về nhà chồng thuận lẽ tự nhiên",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.5,
    "score": 8.5,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "漸：女歸吉，利貞。",
      "am_han_viet": "Tiệm: Nữ quy cát, lợi trinh.",
      "dich_nghia": "Quẻ Tiệm: Gái về nhà chồng theo đúng lễ nghi thì tốt lành, giữ chính bền thì có lợi.",
      "thoan_truyen": "Thoán viết: Tiệm chi tiến dã, nữ quy cát dã. Tiến đắc vị, vãng hữu công dã. Tiến dĩ chính, khả dĩ chính bang dã. Kỳ vị cương, đắc trung dã. Chỉ nhi tốn, động bất cùng dã."
    },
    "thuan_tu": "Quẻ Tiệm: Gái về nhà chồng theo đúng lễ nghi thì tốt lành, giữ chính bền thì có lợi.",
    "thuan_truyen": "Thoán viết: Tiệm chi tiến dã, nữ quy cát dã. Tiến đắc vị, vãng hữu công dã. Tiến dĩ chính, khả dĩ chính bang dã. Kỳ vị cương, đắc trung dã. Chỉ nhi tốn, động bất cùng dã.",
    "dai_tuong": "Tượng viết: Sơn thượng hữu mộc, Tiệm. Quân tử dĩ cư hiền đức thiện tục.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tiệm dạy đạo lý tiến bước tuần tự từng bước vững vàng theo đúng quy chuẩn trật tự, như chim nhạn bay có hàng lối, không nóng vội đốt cháy giai đoạn.",
      "su_nghiep": "Công việc thăng tiến tuần tự theo năng lực và thâm niên. Xây dựng kế hoạch dài hạn, đi từng bước chắc chắn sẽ đạt được thành công vẻ vang.",
      "tai_chinh": "Tài sản tích lũy bền bỉ qua năm tháng, đầu tư vào các kênh tăng trưởng an toàn ổn định. Tránh xa các chiêu trò làm giàu cấp tốc.",
      "tinh_cam": "Tình yêu phát triển chín chắn qua từng giai đoạn tìm hiểu, đính hôn đến kết hôn trọn vẹn lễ nghi gia phong. Hôn nhân hạnh phúc bền lâu.",
      "thoi_van": "Cây trên núi cao lớn dần, vận khí tiến bước thanh thản. Bậc quân tử noi theo đó mà an cư bồi đắp đức hạnh, cải hóa phong tục tập quán tốt đẹp cho đời (cư hiền đức thiện tục)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tiệm dạy đạo lý tiến bước tuần tự từng bước vững vàng theo đúng quy chuẩn trật tự, như chim nhạn bay có hàng lối, không nóng vội đốt cháy giai đoạn.",
      "su_nghiep": "Công việc thăng tiến tuần tự theo năng lực và thâm niên. Xây dựng kế hoạch dài hạn, đi từng bước chắc chắn sẽ đạt được thành công vẻ vang.",
      "tai_chinh": "Tài sản tích lũy bền bỉ qua năm tháng, đầu tư vào các kênh tăng trưởng an toàn ổn định. Tránh xa các chiêu trò làm giàu cấp tốc.",
      "tinh_cam": "Tình yêu phát triển chín chắn qua từng giai đoạn tìm hiểu, đính hôn đến kết hôn trọn vẹn lễ nghi gia phong. Hôn nhân hạnh phúc bền lâu.",
      "thoi_van": "Cây trên núi cao lớn dần, vận khí tiến bước thanh thản. Bậc quân tử noi theo đó mà an cư bồi đắp đức hạnh, cải hóa phong tục tập quán tốt đẹp cho đời (cư hiền đức thiện tục)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鴻漸于干，小子厲，有言，無咎。",
        "am_han_viet": "Sơ Lục: Hồng tiệm vu can, tiểu tử lệ, hữu ngôn, vô cữu.",
        "dich_nghia": "Sơ Lục: Chim nhạn dần dần bay đến đậu nơi bãi nước ven bờ, đứa trẻ nhỏ gặp nguy sợ hãi, có lời chê bai bàn tán, nhưng không có lỗi.",
        "tieu_tuong": "Tượng viết: Tiểu tử chi lệ, nghĩa vô cữu dã.",
        "luan_giai": "Bước đầu khởi hành đậu ở nơi bãi nước còn trắc trở bấp bênh, chịu lời dèm pha của người đời nhưng kiên trì thì vô tội.",
        "loi_khuyen": "Bỏ ngoài tai những lời bàn tán chê bai bước đầu; kiên nhẫn tích lũy kinh nghiệm nơi chân sóng ngọn gió.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：鴻漸于磐，飲食衎衎，吉。",
        "am_han_viet": "Lục Nhị: Hồng tiệm vu bàn, ẩm thực khản khản, cát.",
        "dich_nghia": "Lục Nhị: Chim nhạn dần dần bay đến đậu nơi tảng đá bằng phẳng vững chãi, ăn uống vui vẻ hoan hỷ, tốt lành.",
        "tieu_tuong": "Tượng viết: Ẩm thực khản khản, bất tố xan dã.",
        "luan_giai": "Tiến đến nơi an toàn vững chãi như tảng đá lớn, hưởng thụ thành quả lao động xứng đáng và cuộc sống an vui thái bình.",
        "loi_khuyen": "Tận hưởng niềm vui ấm no sau những nỗ lực bền bỉ, chia sẻ thành quả với những người đồng hành.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：鴻漸于陸，夫征不復，婦孕不育，凶，利禦寇。",
        "am_han_viet": "Cửu Tam: Hồng tiệm vu lục, phu chinh bất phục, phụ dựng bất dục, hung, lợi ngự khấu.",
        "dich_nghia": "Cửu Tam: Chim nhạn bay lầm lên vùng đất cạn khô cằn, chồng đi chinh chiến chẳng về, vợ mang thai chẳng nuôi được con, hung hại, chỉ lợi về việc phòng ngự chống giặc cướp.",
        "tieu_tuong": "Tượng viết: Phu chinh bất phục, ly quần xú dã. Phụ dựng bất dục, thất kỳ đạo dã. Lợi dụng ngự khấu, thuận tương bảo dã.",
        "luan_giai": "Rời đàn bay lạc vào nơi khô cằn, hành động nóng vội làm đứt gãy trật tự tự nhiên; phải giữ thế thủ phòng ngự để tự bảo vệ mình.",
        "loi_khuyen": "Tránh đi chệch khỏi quy trình bài bản; tập trung phòng ngự tự vệ, không mạo hiểm dấn sâu vào cạm bẫy.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：鴻漸于木，或得其桷，無咎。",
        "am_han_viet": "Lục Tứ: Hồng tiệm vu mộc, hoặc đắc kỳ giác, vô cữu.",
        "dich_nghia": "Lục Tứ: Chim nhạn bay đậu lên cành cây, may mắn tìm được cành ngang bằng phẳng để đứng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoặc đắc kỳ giác, thuận dĩ tốn dã.",
        "luan_giai": "Chân màng chim nhạn vốn không đậu được trên cây, nhưng nhờ khéo léo tìm được cành phẳng nên an ổn; biết tùy cơ ứng biến thuận thảo.",
        "loi_khuyen": "Linh hoạt thích ứng với hoàn cảnh khó khăn tạm thời, tìm kiếm điểm tựa hợp lý để tạm dừng chân an toàn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：鴻漸于陵，婦三歲不孕，終莫之勝，吉。",
        "am_han_viet": "Cửu Ngũ: Hồng tiệm vu lăng, phụ tam tuế bất dựng, chung mạc chi thắng, cát.",
        "dich_nghia": "Cửu Ngũ: Chim nhạn bay dần lên đỉnh đồi cao, người vợ ba năm không thụ thai, nhưng rốt cuộc không gì ngăn trở nổi sự hòa hợp, tốt lành.",
        "tieu_tuong": "Tượng viết: Chung mạc chi thắng cát, đắc sở nguyện dã.",
        "luan_giai": "Đạt tới vị trí cao sang, dẫu có bị kẻ tiểu nhân ngăn cách tạm thời nhưng lòng chung thủy son sắt sau cùng cũng toại nguyện ước mơ.",
        "loi_khuyen": "Kiên trì vượt qua sự chia cắt thử thách của thời gian; lòng trung trinh sẽ đem lại thắng lợi và hạnh phúc viên mãn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鴻漸于陸，其羽可用為儀，吉。",
        "am_han_viet": "Thượng Cửu: Hồng tiệm vu lục, kỳ vũ khả dụng vi nghi, cát.",
        "dich_nghia": "Thượng Cửu: Chim nhạn bay dần lên tầng mây trời cao rộng, lông cánh của nó rụng xuống được dùng làm đồ nghi lễ mẫu mực cho đời, tốt lành.",
        "tieu_tuong": "Tượng viết: Kỳ vũ khả dụng vi nghi cát, bất khả loạn dã.",
        "luan_giai": "Bay vút lên trời cao thoát tục, để lại nhân cách và gương sáng đạo đức làm khuôn mẫu nghi lễ đời đời noi theo.",
        "loi_khuyen": "Giữ gìn phẩm hạnh thanh cao không vướng bụi trần; cống hiến những giá trị tinh thần trường tồn cho xã hội.",
        "cat_hung": "Đại Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：鴻漸于干，小子厲，有言，無咎。",
        "am_han_viet": "Sơ Lục: Hồng tiệm vu can, tiểu tử lệ, hữu ngôn, vô cữu.",
        "dich_nghia": "Sơ Lục: Chim nhạn dần dần bay đến đậu nơi bãi nước ven bờ, đứa trẻ nhỏ gặp nguy sợ hãi, có lời chê bai bàn tán, nhưng không có lỗi.",
        "tieu_tuong": "Tượng viết: Tiểu tử chi lệ, nghĩa vô cữu dã.",
        "luan_giai": "Bước đầu khởi hành đậu ở nơi bãi nước còn trắc trở bấp bênh, chịu lời dèm pha của người đời nhưng kiên trì thì vô tội.",
        "loi_khuyen": "Bỏ ngoài tai những lời bàn tán chê bai bước đầu; kiên nhẫn tích lũy kinh nghiệm nơi chân sóng ngọn gió.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：鴻漸于磐，飲食衎衎，吉。",
        "am_han_viet": "Lục Nhị: Hồng tiệm vu bàn, ẩm thực khản khản, cát.",
        "dich_nghia": "Lục Nhị: Chim nhạn dần dần bay đến đậu nơi tảng đá bằng phẳng vững chãi, ăn uống vui vẻ hoan hỷ, tốt lành.",
        "tieu_tuong": "Tượng viết: Ẩm thực khản khản, bất tố xan dã.",
        "luan_giai": "Tiến đến nơi an toàn vững chãi như tảng đá lớn, hưởng thụ thành quả lao động xứng đáng và cuộc sống an vui thái bình.",
        "loi_khuyen": "Tận hưởng niềm vui ấm no sau những nỗ lực bền bỉ, chia sẻ thành quả với những người đồng hành.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：鴻漸于陸，夫征不復，婦孕不育，凶，利禦寇。",
        "am_han_viet": "Cửu Tam: Hồng tiệm vu lục, phu chinh bất phục, phụ dựng bất dục, hung, lợi ngự khấu.",
        "dich_nghia": "Cửu Tam: Chim nhạn bay lầm lên vùng đất cạn khô cằn, chồng đi chinh chiến chẳng về, vợ mang thai chẳng nuôi được con, hung hại, chỉ lợi về việc phòng ngự chống giặc cướp.",
        "tieu_tuong": "Tượng viết: Phu chinh bất phục, ly quần xú dã. Phụ dựng bất dục, thất kỳ đạo dã. Lợi dụng ngự khấu, thuận tương bảo dã.",
        "luan_giai": "Rời đàn bay lạc vào nơi khô cằn, hành động nóng vội làm đứt gãy trật tự tự nhiên; phải giữ thế thủ phòng ngự để tự bảo vệ mình.",
        "loi_khuyen": "Tránh đi chệch khỏi quy trình bài bản; tập trung phòng ngự tự vệ, không mạo hiểm dấn sâu vào cạm bẫy.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：鴻漸于木，或得其桷，無咎。",
        "am_han_viet": "Lục Tứ: Hồng tiệm vu mộc, hoặc đắc kỳ giác, vô cữu.",
        "dich_nghia": "Lục Tứ: Chim nhạn bay đậu lên cành cây, may mắn tìm được cành ngang bằng phẳng để đứng, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoặc đắc kỳ giác, thuận dĩ tốn dã.",
        "luan_giai": "Chân màng chim nhạn vốn không đậu được trên cây, nhưng nhờ khéo léo tìm được cành phẳng nên an ổn; biết tùy cơ ứng biến thuận thảo.",
        "loi_khuyen": "Linh hoạt thích ứng với hoàn cảnh khó khăn tạm thời, tìm kiếm điểm tựa hợp lý để tạm dừng chân an toàn.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：鴻漸于陵，婦三歲不孕，終莫之勝，吉。",
        "am_han_viet": "Cửu Ngũ: Hồng tiệm vu lăng, phụ tam tuế bất dựng, chung mạc chi thắng, cát.",
        "dich_nghia": "Cửu Ngũ: Chim nhạn bay dần lên đỉnh đồi cao, người vợ ba năm không thụ thai, nhưng rốt cuộc không gì ngăn trở nổi sự hòa hợp, tốt lành.",
        "tieu_tuong": "Tượng viết: Chung mạc chi thắng cát, đắc sở nguyện dã.",
        "luan_giai": "Đạt tới vị trí cao sang, dẫu có bị kẻ tiểu nhân ngăn cách tạm thời nhưng lòng chung thủy son sắt sau cùng cũng toại nguyện ước mơ.",
        "loi_khuyen": "Kiên trì vượt qua sự chia cắt thử thách của thời gian; lòng trung trinh sẽ đem lại thắng lợi và hạnh phúc viên mãn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鴻漸于陸，其羽可用為儀，吉。",
        "am_han_viet": "Thượng Cửu: Hồng tiệm vu lục, kỳ vũ khả dụng vi nghi, cát.",
        "dich_nghia": "Thượng Cửu: Chim nhạn bay dần lên tầng mây trời cao rộng, lông cánh của nó rụng xuống được dùng làm đồ nghi lễ mẫu mực cho đời, tốt lành.",
        "tieu_tuong": "Tượng viết: Kỳ vũ khả dụng vi nghi cát, bất khả loạn dã.",
        "luan_giai": "Bay vút lên trời cao thoát tục, để lại nhân cách và gương sáng đạo đức làm khuôn mẫu nghi lễ đời đời noi theo.",
        "loi_khuyen": "Giữ gìn phẩm hạnh thanh cao không vướng bụi trần; cống hiến những giá trị tinh thần trường tồn cho xã hội.",
        "cat_hung": "Đại Cát"
      }
    ]
  },
  "54": {
    "id": 54,
    "code": "110100",
    "name": "Lôi Trạch Quy Muội",
    "alias": "Lôi Trạch Quy Muội",
    "chinese": "歸妹",
    "pinyin": "Guī Mèi",
    "short_meaning": "Gái về nhà chồng sai đạo lễ, hành động theo cảm tính dục vọng chuốc lấy tai họa",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Quy Hồn",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 3.6,
    "score": 3.6,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "歸妹：征凶，無攸利。",
      "am_han_viet": "Quy Muội: Chinh hung, vô du lợi.",
      "dich_nghia": "Quẻ Quy Muội: Tiến đi thì hung hại, chẳng có gì lợi.",
      "thoan_truyen": "Thoán viết: Quy Muội, thiên địa chi đại nghĩa dã. Thiên địa bất giao, nhi vạn vật bất hưng. Quy Muội, nhân chi chung thủy dã. Duyệt dĩ động, sở quy muội dã. Chinh hung, vị bất đương dã. Vô du lợi, nhu thừa cương dã."
    },
    "thuan_tu": "Quẻ Quy Muội: Tiến đi thì hung hại, chẳng có gì lợi.",
    "thuan_truyen": "Thoán viết: Quy Muội, thiên địa chi đại nghĩa dã. Thiên địa bất giao, nhi vạn vật bất hưng. Quy Muội, nhân chi chung thủy dã. Duyệt dĩ động, sở quy muội dã. Chinh hung, vị bất đương dã. Vô du lợi, nhu thừa cương dã.",
    "dai_tuong": "Tượng viết: Trạch thượng hữu lôi, Quy Muội. Quân tử dĩ vĩnh chung tri tệ.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Quy Muội cảnh báo hành động hấp tấp chạy theo cảm tính mù quáng, làm trái quy chuẩn đạo đức và trật tự pháp luật sẽ dẫn đến kết cục bế tắc.",
      "su_nghiep": "Hợp tác làm ăn vội vã thiếu hợp đồng pháp lý chặt chẽ, dễ bị đối tác qua mặt lừa dối. Dừng ngay các dự án chui, vi phạm quy định.",
      "tai_chinh": "Chi tiêu theo cảm xúc bốc đồng gây thất thoát tài sản lớn. Tránh xa các phi vụ đầu cơ lướt sóng mạo hiểm.",
      "tinh_cam": "Tình cảm phát triển quá nhanh dựa trên đam mê thể xác nhất thời, thiếu nền tảng thấu hiểu và tôn trọng. Hôn nhân dễ đổ vỡ bẽ bàng.",
      "thoi_van": "Sấm trên đầm nước, vận khí xáo trộn bất ổn. Người quân tử nghĩ đến hồi kết cục lâu dài mà lường trước những tệ đoan sai trái (vĩnh chung tri tệ)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Quy Muội cảnh báo hành động hấp tấp chạy theo cảm tính mù quáng, làm trái quy chuẩn đạo đức và trật tự pháp luật sẽ dẫn đến kết cục bế tắc.",
      "su_nghiep": "Hợp tác làm ăn vội vã thiếu hợp đồng pháp lý chặt chẽ, dễ bị đối tác qua mặt lừa dối. Dừng ngay các dự án chui, vi phạm quy định.",
      "tai_chinh": "Chi tiêu theo cảm xúc bốc đồng gây thất thoát tài sản lớn. Tránh xa các phi vụ đầu cơ lướt sóng mạo hiểm.",
      "tinh_cam": "Tình cảm phát triển quá nhanh dựa trên đam mê thể xác nhất thời, thiếu nền tảng thấu hiểu và tôn trọng. Hôn nhân dễ đổ vỡ bẽ bàng.",
      "thoi_van": "Sấm trên đầm nước, vận khí xáo trộn bất ổn. Người quân tử nghĩ đến hồi kết cục lâu dài mà lường trước những tệ đoan sai trái (vĩnh chung tri tệ)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：歸妹以娣，跛能履，征吉。",
        "am_han_viet": "Sơ Cửu: Quy muội dĩ đệ, bả năng lý, chinh cát.",
        "dich_nghia": "Sơ Cửu: Gái về nhà chồng phận làm nàng hầu em gái theo hầu, như kẻ thọt chân vẫn cố gắng bước đi được, tiến đi thì tốt lành.",
        "tieu_tuong": "Tượng viết: Quy muội dĩ đệ, dĩ hằng dã. Bả năng lý cát, tương thừa dã.",
        "luan_giai": "Biết thân biết phận ở vị trí phụ tá khiêm nhường, tuy có khiếm khuyết nhưng biết an phận thủ thường giúp đỡ người thì vẫn có kết cục tốt.",
        "loi_khuyen": "Nhận thức rõ vị thế hạn chế của mình, khiêm tốn làm tròn vai trò hỗ trợ hậu phương để tránh tai họa.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：眇能視，利幽人之貞。",
        "am_han_viet": "Cửu Nhị: Miễu năng thị, lợi u nhân chi trinh.",
        "dich_nghia": "Cửu Nhị: Chột một mắt mà vẫn nhìn thấy lờ mờ, lợi cho sự giữ chính bền của người ẩn dật phòng khuê.",
        "tieu_tuong": "Tượng viết: Lợi u nhân chi trinh, vị biến thường dã.",
        "luan_giai": "Dù hoàn cảnh không như ý và đối tác chẳng xứng đôi, vẫn giữ trọn đạo chung thủy sắt son như người con gái giữ tiết hạnh nơi buồng the.",
        "loi_khuyen": "Kiên định giữ gìn phẩm hạnh và sự chính trực dẫu cho hoàn cảnh xung quanh đầy rẫy sự bất toàn khiếm khuyết.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：歸妹以須，反歸以娣。",
        "am_han_viet": "Lục Tam: Quy muội dĩ tu, phản quy dĩ đệ.",
        "dich_nghia": "Lục Tam: Gái về nhà chồng mà cầu mong thái quá không ai lấy, phải quay về làm thân nàng hầu mọn.",
        "tieu_tuong": "Tượng viết: Quy muội dĩ tu, vị bất đương dã.",
        "luan_giai": "Đòi hỏi quá cao mà phẩm hạnh lại nông cạn buông tuồng, tự hạ thấp giá trị bản thân rốt cuộc chuốc lấy bẽ bàng tủi nhục.",
        "loi_khuyen": "Hạ bớt ảo tưởng và tham vọng viển vông; tập trung tu dưỡng phẩm chất đạo đức thay vì đòi hỏi đãi ngộ cao.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：歸妹愆期，遲歸有時。",
        "am_han_viet": "Cửu Tứ: Quy muội khiên kỳ, trì quy hữu thời.",
        "dich_nghia": "Cửu Tứ: Gái về nhà chồng lỡ mất kỳ hẹn thanh xuân, muộn màng xuất giá nhưng chọn đúng thời điểm tốt.",
        "tieu_tuong": "Tượng viết: Khiên kỳ chi chí, hữu đãi nhi hành dã.",
        "luan_giai": "Thà muộn màng mà tìm được người xứng đáng đàng hoàng, còn hơn vội vàng lấy nhầm kẻ bất lương; biết kiên nhẫn đợi đúng thời cơ.",
        "loi_khuyen": "Chậm mà chắc, thà chờ đợi cơ hội thực sự chín muồi còn hơn nhắm mắt đưa chân vào các quyết định vội vã.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：帝乙歸妹，其君之袂，不如其娣之袂良，月幾望，吉。",
        "am_han_viet": "Lục Ngũ: Đế Ất quy muội, kỳ quân chi mệ, bất như kỳ đệ chi mệ lương, nguyệt cơ vọng, cát.",
        "dich_nghia": "Lục Ngũ: Vua Đế Ất gả em gái, áo cưới của nàng công chúa giản dị chẳng lộng lẫy bằng áo của người hầu em gái, trăng gần tròn, tốt lành.",
        "tieu_tuong": "Tượng viết: Đế Ất quy muội, bất như kỳ đệ chi mệ lương dã. Kỳ vị tại trung, dĩ quý hành dã.",
        "luan_giai": "Bậc vương giả quyền quý gả con nhưng coi trọng đức hạnh hơn vẻ hào nhoáng xa hoa bên ngoài, giữ đức trung thuận đôn hậu hưởng phúc trọn đời.",
        "loi_khuyen": "Lấy đức hạnh và sự giản dị khiêm nhường làm trọng, không phô trương hình thức xa hoa bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：女承筐無實，士刲羊無血，無攸利。",
        "am_han_viet": "Thượng Lục: Nữ thừa khuông vô thực, sĩ khuy dương vô huyết, vô du lợi.",
        "dich_nghia": "Thượng Lục: Người nữ bưng giỏ cúng tế mà giỏ trống không có quả, chàng trai mổ dê cúng tế mà dê chẳng có giọt máu nào, chẳng có gì lợi.",
        "tieu_tuong": "Tượng viết: Thượng lục vô thực, thừa hư khuông dã.",
        "luan_giai": "Lễ cưới hỏi tế tự hoàn toàn giả tạo rỗng tuếch không có lòng thành kính thực chất, cả hai bên đều dối trá nên kết cục tan vỡ diệt vong.",
        "loi_khuyen": "Tránh xa những mối quan hệ hay hợp đồng hình thức rỗng tuếch không có thực chất; sự dối trá sẽ chỉ đem lại thất bại cay đắng.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：歸妹以娣，跛能履，征吉。",
        "am_han_viet": "Sơ Cửu: Quy muội dĩ đệ, bả năng lý, chinh cát.",
        "dich_nghia": "Sơ Cửu: Gái về nhà chồng phận làm nàng hầu em gái theo hầu, như kẻ thọt chân vẫn cố gắng bước đi được, tiến đi thì tốt lành.",
        "tieu_tuong": "Tượng viết: Quy muội dĩ đệ, dĩ hằng dã. Bả năng lý cát, tương thừa dã.",
        "luan_giai": "Biết thân biết phận ở vị trí phụ tá khiêm nhường, tuy có khiếm khuyết nhưng biết an phận thủ thường giúp đỡ người thì vẫn có kết cục tốt.",
        "loi_khuyen": "Nhận thức rõ vị thế hạn chế của mình, khiêm tốn làm tròn vai trò hỗ trợ hậu phương để tránh tai họa.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：眇能視，利幽人之貞。",
        "am_han_viet": "Cửu Nhị: Miễu năng thị, lợi u nhân chi trinh.",
        "dich_nghia": "Cửu Nhị: Chột một mắt mà vẫn nhìn thấy lờ mờ, lợi cho sự giữ chính bền của người ẩn dật phòng khuê.",
        "tieu_tuong": "Tượng viết: Lợi u nhân chi trinh, vị biến thường dã.",
        "luan_giai": "Dù hoàn cảnh không như ý và đối tác chẳng xứng đôi, vẫn giữ trọn đạo chung thủy sắt son như người con gái giữ tiết hạnh nơi buồng the.",
        "loi_khuyen": "Kiên định giữ gìn phẩm hạnh và sự chính trực dẫu cho hoàn cảnh xung quanh đầy rẫy sự bất toàn khiếm khuyết.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：歸妹以須，反歸以娣。",
        "am_han_viet": "Lục Tam: Quy muội dĩ tu, phản quy dĩ đệ.",
        "dich_nghia": "Lục Tam: Gái về nhà chồng mà cầu mong thái quá không ai lấy, phải quay về làm thân nàng hầu mọn.",
        "tieu_tuong": "Tượng viết: Quy muội dĩ tu, vị bất đương dã.",
        "luan_giai": "Đòi hỏi quá cao mà phẩm hạnh lại nông cạn buông tuồng, tự hạ thấp giá trị bản thân rốt cuộc chuốc lấy bẽ bàng tủi nhục.",
        "loi_khuyen": "Hạ bớt ảo tưởng và tham vọng viển vông; tập trung tu dưỡng phẩm chất đạo đức thay vì đòi hỏi đãi ngộ cao.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：歸妹愆期，遲歸有時。",
        "am_han_viet": "Cửu Tứ: Quy muội khiên kỳ, trì quy hữu thời.",
        "dich_nghia": "Cửu Tứ: Gái về nhà chồng lỡ mất kỳ hẹn thanh xuân, muộn màng xuất giá nhưng chọn đúng thời điểm tốt.",
        "tieu_tuong": "Tượng viết: Khiên kỳ chi chí, hữu đãi nhi hành dã.",
        "luan_giai": "Thà muộn màng mà tìm được người xứng đáng đàng hoàng, còn hơn vội vàng lấy nhầm kẻ bất lương; biết kiên nhẫn đợi đúng thời cơ.",
        "loi_khuyen": "Chậm mà chắc, thà chờ đợi cơ hội thực sự chín muồi còn hơn nhắm mắt đưa chân vào các quyết định vội vã.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：帝乙歸妹，其君之袂，不如其娣之袂良，月幾望，吉。",
        "am_han_viet": "Lục Ngũ: Đế Ất quy muội, kỳ quân chi mệ, bất như kỳ đệ chi mệ lương, nguyệt cơ vọng, cát.",
        "dich_nghia": "Lục Ngũ: Vua Đế Ất gả em gái, áo cưới của nàng công chúa giản dị chẳng lộng lẫy bằng áo của người hầu em gái, trăng gần tròn, tốt lành.",
        "tieu_tuong": "Tượng viết: Đế Ất quy muội, bất như kỳ đệ chi mệ lương dã. Kỳ vị tại trung, dĩ quý hành dã.",
        "luan_giai": "Bậc vương giả quyền quý gả con nhưng coi trọng đức hạnh hơn vẻ hào nhoáng xa hoa bên ngoài, giữ đức trung thuận đôn hậu hưởng phúc trọn đời.",
        "loi_khuyen": "Lấy đức hạnh và sự giản dị khiêm nhường làm trọng, không phô trương hình thức xa hoa bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：女承筐無實，士刲羊無血，無攸利。",
        "am_han_viet": "Thượng Lục: Nữ thừa khuông vô thực, sĩ khuy dương vô huyết, vô du lợi.",
        "dich_nghia": "Thượng Lục: Người nữ bưng giỏ cúng tế mà giỏ trống không có quả, chàng trai mổ dê cúng tế mà dê chẳng có giọt máu nào, chẳng có gì lợi.",
        "tieu_tuong": "Tượng viết: Thượng lục vô thực, thừa hư khuông dã.",
        "luan_giai": "Lễ cưới hỏi tế tự hoàn toàn giả tạo rỗng tuếch không có lòng thành kính thực chất, cả hai bên đều dối trá nên kết cục tan vỡ diệt vong.",
        "loi_khuyen": "Tránh xa những mối quan hệ hay hợp đồng hình thức rỗng tuếch không có thực chất; sự dối trá sẽ chỉ đem lại thất bại cay đắng.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "55": {
    "id": 55,
    "code": "101100",
    "name": "Lôi Hỏa Phong",
    "alias": "Lôi Hỏa Phong",
    "chinese": "豐",
    "pinyin": "Fēng",
    "short_meaning": "Thịnh đại dồi dào, như mặt trời đứng bóng ban trưa, cần lo phòng suy thoái lúc chiều tà",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 8.1,
    "score": 8.1,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "豐：亨，王假之，勿恤，宜日中。",
      "am_han_viet": "Phong: Hanh, vương cách chi, vật tuất, nghi nhật trung.",
      "dich_nghia": "Quẻ Phong: Hanh thông, bậc vương giả mới làm nên sự thịnh đại đó, chớ lo âu, nên như mặt trời lúc giữa trưa chiếu sáng khắp chốn.",
      "thoan_truyen": "Thoán viết: Phong, đại dã. Minh dĩ động, cố phong. Vương cách chi, thượng đại dã. Vật tuất nghi nhật trung, nghi chiếu thiên hạ dã. Nhật trung tắc trắc, nguyệt doanh tắc thực, thiên địa doanh hư, dữ thời tiêu tức, nhi huống vu nhân hồ, huống vu quỷ thần hồ!"
    },
    "thuan_tu": "Quẻ Phong: Hanh thông, bậc vương giả mới làm nên sự thịnh đại đó, chớ lo âu, nên như mặt trời lúc giữa trưa chiếu sáng khắp chốn.",
    "thuan_truyen": "Thoán viết: Phong, đại dã. Minh dĩ động, cố phong. Vương cách chi, thượng đại dã. Vật tuất nghi nhật trung, nghi chiếu thiên hạ dã. Nhật trung tắc trắc, nguyệt doanh tắc thực, thiên địa doanh hư, dữ thời tiêu tức, nhi huống vu nhân hồ, huống vu quỷ thần hồ!",
    "dai_tuong": "Tượng viết: Lôi điện giai chí, Phong. Quân tử dĩ chiết ngục trí hình.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Phong là đỉnh cao của sự phồn vinh giàu có. Tuy nhiên quy luật thịnh cực tất suy, mặt trời đứng bóng rồi sẽ xế bóng tà, cần tỉnh táo lo xa.",
      "su_nghiep": "Doanh thu và quy mô công ty đạt đỉnh cao rực rỡ. Cần giữ thái độ minh bạch chuẩn mực trong quản trị, phán xét công minh thưởng phạt phân minh.",
      "tai_chinh": "Tài lộc dồi dào cực điểm. Nên chuyển dịch bớt lợi nhuận sang các quỹ an toàn dài hạn, phòng khi thị trường hạ nhiệt đi xuống.",
      "tinh_cam": "Tình cảm nồng thắm viên mãn. Chú ý giữ hòa khí, tránh vì bận rộn tiệc tùng công việc mà lơ là chăm sóc bạn đời.",
      "thoi_van": "Sấm chớp cùng nổi dậy, vận khí thịnh vượng tột cùng. Bậc quân tử noi theo đó mà xử án phân minh (chiết ngục), thi hành hình phạt chuẩn xác (trí hình)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Phong là đỉnh cao của sự phồn vinh giàu có. Tuy nhiên quy luật thịnh cực tất suy, mặt trời đứng bóng rồi sẽ xế bóng tà, cần tỉnh táo lo xa.",
      "su_nghiep": "Doanh thu và quy mô công ty đạt đỉnh cao rực rỡ. Cần giữ thái độ minh bạch chuẩn mực trong quản trị, phán xét công minh thưởng phạt phân minh.",
      "tai_chinh": "Tài lộc dồi dào cực điểm. Nên chuyển dịch bớt lợi nhuận sang các quỹ an toàn dài hạn, phòng khi thị trường hạ nhiệt đi xuống.",
      "tinh_cam": "Tình cảm nồng thắm viên mãn. Chú ý giữ hòa khí, tránh vì bận rộn tiệc tùng công việc mà lơ là chăm sóc bạn đời.",
      "thoi_van": "Sấm chớp cùng nổi dậy, vận khí thịnh vượng tột cùng. Bậc quân tử noi theo đó mà xử án phân minh (chiết ngục), thi hành hình phạt chuẩn xác (trí hình)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：遇其配主，雖旬無咎，往有尚。",
        "am_han_viet": "Sơ Cửu: Ngộ kỳ phối chủ, tuy tuần vô cữu, vãng hữu thượng.",
        "dich_nghia": "Sơ Cửu: Gặp được người bạn đồng hành xứng đôi vừa lứa, dẫu ngang hàng hợp tác mười ngày cũng không lỗi, tiến đi được khen thưởng.",
        "tieu_tuong": "Tượng viết: Tuy tuần vô cữu, quá tuần tai dã.",
        "luan_giai": "Gặp được đối tác có cùng năng lực và chí hướng bình đẳng hợp tác, cùng nhau làm nên đại sự thịnh vượng.",
        "loi_khuyen": "Tìm kiếm sự cộng tác bình đẳng với người cùng tài đức, tương trợ lẫn nhau để phát triển sự nghiệp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：豐其fd, 日中見斗，往得疑疾，有孚發若，吉。",
        "am_han_viet": "Lục Nhị: Phong kỳ bộ, nhật trung kiến đẩu, vãng đắc nghi tật, hữu phu phát nhược, cát.",
        "dich_nghia": "Lục Nhị: Bức màn che chắn quá dày đặc, giữa trưa mà nhìn thấy sao Bắc Đẩu mờ mịt, tiến đi bị nghi kỵ ganh ghét, lấy lòng chí thành cảm hóa thì tốt lành.",
        "tieu_tuong": "Tượng viết: Hữu phu phát nhược, tín dĩ phát chí dã.",
        "luan_giai": "Người trên bị kẻ xấu che mắt như bức màn che khuất mặt trời; giữ lòng trung thành dùng tấm lòng trong sạch cảm hóa thì tai qua nạn khỏi.",
        "loi_khuyen": "Giữ vững sự trong sạch và lòng thành tín kiên trì, không tranh cãi khi bị hiểu lầm; thời gian sẽ chứng minh sự thật.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：豐其沛，日中見沬，折其右肱，無咎。",
        "am_han_viet": "Cửu Tam: Phong kỳ phái, nhật trung kiến muội, chiết kỳ hữu quăng, vô cữu.",
        "dich_nghia": "Cửu Tam: Màn che che kín mít, giữa ban trưa chỉ thấy ánh sao nhỏ le lói, gãy mất cánh tay phải, không có lỗi.",
        "tieu_tuong": "Tượng viết: Phong kỳ phái, bất khả đại sự dã. Chiết kỳ hữu quăng, chung bất khả dụng dã.",
        "luan_giai": "Bị tăm tối che khuất, mất đi cánh tay đắc lực nên bất lực không thể làm nên đại sự, nhưng giữ mình trong sạch nên không có lỗi.",
        "loi_khuyen": "Tạm thời buông tay trước những việc vượt quá tầm với khi thiếu vắng cộng sự hỗ trợ; bảo toàn lực lượng là trên hết.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：豐其fd, 日中見斗，遇其夷主，吉。",
        "am_han_viet": "Cửu Tứ: Phong kỳ bộ, nhật trung kiến đẩu, ngộ kỳ di chủ, cát.",
        "dich_nghia": "Cửu Tứ: Màn che dày đặc, giữa trưa thấy sao Bắc Đẩu, may gặp được người bạn ngang hàng cùng chí hướng, tốt lành.",
        "tieu_tuong": "Tượng viết: Phong kỳ bộ, vị bất đương dã. Nhật trung kiến đẩu, u bất minh dã. Ngộ kỳ di chủ, cát hành dã.",
        "luan_giai": "Trong cảnh hỗn loạn tăm tối tìm được bậc hiền tài đồng liêu tương trợ giúp đỡ nhau cùng vượt qua thử thách.",
        "loi_khuyen": "Chủ động kết nối với những đồng nghiệp chân chính xung quanh để cùng nhau tháo gỡ bế tắc nội bộ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：來章，有慶譽，吉。",
        "am_han_viet": "Lục Ngũ: Lai chương, hữu khánh dự, cát.",
        "dich_nghia": "Lục Ngũ: Chiêu mộ được bậc hiền tài sáng suốt đến giúp rập, có phúc mừng và danh dự ngợi ca, tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Biết hạ mình cầu hiền tài sáng suốt về phò tá giúp việc, xua tan màn đêm tăm tối, đem lại sự phồn vinh rực rỡ cho thiên hạ.",
        "loi_khuyen": "Khiêm tốn chiêu mộ và lắng nghe ý kiến của những chuyên gia xuất sắc; phúc lộc và vinh quang sẽ đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：豐其屋，蔀其家，闚其戶，闃其無人，三歲不覿，凶。",
        "am_han_viet": "Thượng Lục: Phong kỳ ốc, bộ kỳ gia, khuy kỳ hộ, kích kỳ vô nhân, tam tuế bất địch, hung.",
        "dich_nghia": "Thượng Lục: Làm nhà cho thật to lớn phô trương, che kín nhà mình ngăn cách với đời, dòm qua cửa sổ thấy vắng ngắt không một bóng người, ba năm chẳng thấy ai, hung hại khôn cùng.",
        "tieu_tuong": "Tượng viết: Phong kỳ ốc, thiên tế tường dã. Khuy kỳ hộ kích kỳ vô nhân, tự tàng dã.",
        "luan_giai": "Cậy giàu sang kiêu ngạo tự cao tự đại, xây tường cao cửa rộng tách biệt với muôn dân rốt cuộc bị cô lập hoàn toàn, chuốc lấy diệt vong.",
        "loi_khuyen": "Tránh thói kiêu ngạo phô trương của cải; hòa đồng sẻ chia với cộng đồng để tránh rơi vào cảnh cô độc khốn cùng.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：遇其配主，雖旬無咎，往有尚。",
        "am_han_viet": "Sơ Cửu: Ngộ kỳ phối chủ, tuy tuần vô cữu, vãng hữu thượng.",
        "dich_nghia": "Sơ Cửu: Gặp được người bạn đồng hành xứng đôi vừa lứa, dẫu ngang hàng hợp tác mười ngày cũng không lỗi, tiến đi được khen thưởng.",
        "tieu_tuong": "Tượng viết: Tuy tuần vô cữu, quá tuần tai dã.",
        "luan_giai": "Gặp được đối tác có cùng năng lực và chí hướng bình đẳng hợp tác, cùng nhau làm nên đại sự thịnh vượng.",
        "loi_khuyen": "Tìm kiếm sự cộng tác bình đẳng với người cùng tài đức, tương trợ lẫn nhau để phát triển sự nghiệp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：豐其fd, 日中見斗，往得疑疾，有孚發若，吉。",
        "am_han_viet": "Lục Nhị: Phong kỳ bộ, nhật trung kiến đẩu, vãng đắc nghi tật, hữu phu phát nhược, cát.",
        "dich_nghia": "Lục Nhị: Bức màn che chắn quá dày đặc, giữa trưa mà nhìn thấy sao Bắc Đẩu mờ mịt, tiến đi bị nghi kỵ ganh ghét, lấy lòng chí thành cảm hóa thì tốt lành.",
        "tieu_tuong": "Tượng viết: Hữu phu phát nhược, tín dĩ phát chí dã.",
        "luan_giai": "Người trên bị kẻ xấu che mắt như bức màn che khuất mặt trời; giữ lòng trung thành dùng tấm lòng trong sạch cảm hóa thì tai qua nạn khỏi.",
        "loi_khuyen": "Giữ vững sự trong sạch và lòng thành tín kiên trì, không tranh cãi khi bị hiểu lầm; thời gian sẽ chứng minh sự thật.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：豐其沛，日中見沬，折其右肱，無咎。",
        "am_han_viet": "Cửu Tam: Phong kỳ phái, nhật trung kiến muội, chiết kỳ hữu quăng, vô cữu.",
        "dich_nghia": "Cửu Tam: Màn che che kín mít, giữa ban trưa chỉ thấy ánh sao nhỏ le lói, gãy mất cánh tay phải, không có lỗi.",
        "tieu_tuong": "Tượng viết: Phong kỳ phái, bất khả đại sự dã. Chiết kỳ hữu quăng, chung bất khả dụng dã.",
        "luan_giai": "Bị tăm tối che khuất, mất đi cánh tay đắc lực nên bất lực không thể làm nên đại sự, nhưng giữ mình trong sạch nên không có lỗi.",
        "loi_khuyen": "Tạm thời buông tay trước những việc vượt quá tầm với khi thiếu vắng cộng sự hỗ trợ; bảo toàn lực lượng là trên hết.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：豐其fd, 日中見斗，遇其夷主，吉。",
        "am_han_viet": "Cửu Tứ: Phong kỳ bộ, nhật trung kiến đẩu, ngộ kỳ di chủ, cát.",
        "dich_nghia": "Cửu Tứ: Màn che dày đặc, giữa trưa thấy sao Bắc Đẩu, may gặp được người bạn ngang hàng cùng chí hướng, tốt lành.",
        "tieu_tuong": "Tượng viết: Phong kỳ bộ, vị bất đương dã. Nhật trung kiến đẩu, u bất minh dã. Ngộ kỳ di chủ, cát hành dã.",
        "luan_giai": "Trong cảnh hỗn loạn tăm tối tìm được bậc hiền tài đồng liêu tương trợ giúp đỡ nhau cùng vượt qua thử thách.",
        "loi_khuyen": "Chủ động kết nối với những đồng nghiệp chân chính xung quanh để cùng nhau tháo gỡ bế tắc nội bộ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：來章，有慶譽，吉。",
        "am_han_viet": "Lục Ngũ: Lai chương, hữu khánh dự, cát.",
        "dich_nghia": "Lục Ngũ: Chiêu mộ được bậc hiền tài sáng suốt đến giúp rập, có phúc mừng và danh dự ngợi ca, tốt lành.",
        "tieu_tuong": "Tượng viết: Lục ngũ chi cát, hữu khánh dã.",
        "luan_giai": "Biết hạ mình cầu hiền tài sáng suốt về phò tá giúp việc, xua tan màn đêm tăm tối, đem lại sự phồn vinh rực rỡ cho thiên hạ.",
        "loi_khuyen": "Khiêm tốn chiêu mộ và lắng nghe ý kiến của những chuyên gia xuất sắc; phúc lộc và vinh quang sẽ đến.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：豐其屋，蔀其家，闚其戶，闃其無人，三歲不覿，凶。",
        "am_han_viet": "Thượng Lục: Phong kỳ ốc, bộ kỳ gia, khuy kỳ hộ, kích kỳ vô nhân, tam tuế bất địch, hung.",
        "dich_nghia": "Thượng Lục: Làm nhà cho thật to lớn phô trương, che kín nhà mình ngăn cách với đời, dòm qua cửa sổ thấy vắng ngắt không một bóng người, ba năm chẳng thấy ai, hung hại khôn cùng.",
        "tieu_tuong": "Tượng viết: Phong kỳ ốc, thiên tế tường dã. Khuy kỳ hộ kích kỳ vô nhân, tự tàng dã.",
        "luan_giai": "Cậy giàu sang kiêu ngạo tự cao tự đại, xây tường cao cửa rộng tách biệt với muôn dân rốt cuộc bị cô lập hoàn toàn, chuốc lấy diệt vong.",
        "loi_khuyen": "Tránh thói kiêu ngạo phô trương của cải; hòa đồng sẻ chia với cộng đồng để tránh rơi vào cảnh cô độc khốn cùng.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "56": {
    "id": 56,
    "code": "001101",
    "name": "Hỏa Sơn Lữ",
    "alias": "Hỏa Sơn Lữ",
    "chinese": "旅",
    "pinyin": "Lǚ",
    "short_meaning": "Lữ khách tha hương, nơi đất khách quê người cần nhún nhường cẩn trọng giữ mình",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 4.6,
    "score": 4.6,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "旅：小亨，旅貞吉。",
      "am_han_viet": "Lữ: Tiểu hanh, lữ trinh cát.",
      "dich_nghia": "Quẻ Lữ: Hanh thông việc nhỏ, người lữ khách giữ chính bền thì tốt lành.",
      "thoan_truyen": "Thoán viết: Lữ, tiểu hanh, nhu đắc trung hồ ngoại, nhi thuận hồ cương, chỉ nhi lệ hồ minh, thị dĩ tiểu hanh lữ trinh cát dã. Lữ chi thời nghĩa đại hĩ tai!"
    },
    "thuan_tu": "Quẻ Lữ: Hanh thông việc nhỏ, người lữ khách giữ chính bền thì tốt lành.",
    "thuan_truyen": "Thoán viết: Lữ, tiểu hanh, nhu đắc trung hồ ngoại, nhi thuận hồ cương, chỉ nhi lệ hồ minh, thị dĩ tiểu hanh lữ trinh cát dã. Lữ chi thời nghĩa đại hĩ tai!",
    "dai_tuong": "Tượng viết: Sơn thượng hữu hỏa, Lữ. Quân tử dĩ minh thận dụng hình, nhi bất lưu ngục.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Lữ tượng trưng cho cảnh tha hương nơi đất khách quê người, thân cô thế cô. Cần khiêm nhường nhũn nhặn, cẩn trọng trong từng lời ăn tiếng nói.",
      "su_nghiep": "Đi công tác xa, mở rộng thị trường ra nước ngoài hoặc chuyển đổi môi trường làm việc mới. Cần tôn trọng phong tục địa phương, giữ mình nhún nhường.",
      "tai_chinh": "Chi tiêu tốn kém trên đường đi lại. Cần giữ gìn tài sản cẩn mật, tránh khoe khoang của cải nơi đất khách kẻo gặp trộm cướp.",
      "tinh_cam": "Tình duyên bấp bênh nay đây mai đó, khó ổn định lâu dài. Cần sự chân thành và thấu hiểu chia sẻ hoàn cảnh xa cách.",
      "thoi_van": "Lửa cháy lướt qua trên núi, vận khí lưu lạc bấp bênh. Người quân tử noi theo đó mà sáng suốt cẩn trọng khi dùng hình phạt, không giam giữ ngục tù dây dưa (minh thận dụng hình, nhi bất lưu ngục)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Lữ tượng trưng cho cảnh tha hương nơi đất khách quê người, thân cô thế cô. Cần khiêm nhường nhũn nhặn, cẩn trọng trong từng lời ăn tiếng nói.",
      "su_nghiep": "Đi công tác xa, mở rộng thị trường ra nước ngoài hoặc chuyển đổi môi trường làm việc mới. Cần tôn trọng phong tục địa phương, giữ mình nhún nhường.",
      "tai_chinh": "Chi tiêu tốn kém trên đường đi lại. Cần giữ gìn tài sản cẩn mật, tránh khoe khoang của cải nơi đất khách kẻo gặp trộm cướp.",
      "tinh_cam": "Tình duyên bấp bênh nay đây mai đó, khó ổn định lâu dài. Cần sự chân thành và thấu hiểu chia sẻ hoàn cảnh xa cách.",
      "thoi_van": "Lửa cháy lướt qua trên núi, vận khí lưu lạc bấp bênh. Người quân tử noi theo đó mà sáng suốt cẩn trọng khi dùng hình phạt, không giam giữ ngục tù dây dưa (minh thận dụng hình, nhi bất lưu ngục)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：旅瑣瑣，斯其所取災。",
        "am_han_viet": "Sơ Lục: Lữ tỏa tỏa, tư kỳ sở thủ tai.",
        "dich_nghia": "Sơ Lục: Khách tha hương mà tính tình vụn vặt bủn xỉn hẹp hòi, tự chuốc lấy tai vạ vào thân.",
        "tieu_tuong": "Tượng viết: Lữ tỏa tỏa, chí cùng tai dã.",
        "luan_giai": "Làm khách tha hương đã thế cô mà còn so đo tính toán những chuyện nhỏ nhặt hạ tiện, tất bị người bản xứ khinh ghét hãm hại.",
        "loi_khuyen": "Rộng rãi hào phóng và hòa nhã với mọi người xung quanh, bỏ thói so đo vụn vặt khi ở nơi xa.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：旅即次，懷其資，得童僕貞。",
        "am_han_viet": "Lục Nhị: Lữ tức thứ, hoài kỳ tư, đắc đồng bộc trinh.",
        "dich_nghia": "Lục Nhị: Khách tha hương tới được quán trọ an toàn, trong túi có sẵn tiền của lộ phí, lại có đứa đầy tớ trung thành phục vụ, tốt lành.",
        "tieu_tuong": "Tượng viết: Đắc đồng bộc trinh, chung vô vưu dã.",
        "luan_giai": "Biết xử thế nhu thuận trung chính nên đi đến đâu cũng tìm được nơi nương náu an toàn, tiền bạc đầy đủ và có người trung thành giúp đỡ.",
        "loi_khuyen": "Duy trì sự khiêm tốn nhã nhặn và chuẩn bị tài chính chu đáo; đối đãi tử tế với người giúp việc để có hậu phương vững chắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：旅焚其次，喪其童僕，貞厲。",
        "am_han_viet": "Cửu Tam: Lữ phần kỳ thứ, táng kỳ đồng bộc, trinh lệ.",
        "dich_nghia": "Cửu Tam: Khách tha hương làm cháy mất quán trọ của mình, mất luôn đứa đầy tớ trung thành, giữ chính cũng nguy hiểm.",
        "tieu_tuong": "Tượng viết: Lữ phần kỳ thứ, diệc dĩ thương hĩ. Dĩ lữ dữ hạ, kỳ nghĩa táng dã.",
        "luan_giai": "Ở đất khách mà tính tình hung hăng ngạo mạn, đối xử bạo ngược với kẻ dưới khiến quán trọ bị thiêu rụi, tôi tớ bỏ trốn, rơi vào hiểm cảnh.",
        "loi_khuyen": "Kiềm chế tính nóng nảy và đối xử nhân ái với cộng sự cấp dưới; tránh tự cao tự đại gây thù chuốc oán nơi đất khách.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：旅于處，得其資斧，我心不快。",
        "am_han_viet": "Cửu Tứ: Lữ vu xứ, đắc kỳ tư phủ, ngã tâm bất khoái.",
        "dich_nghia": "Cửu Tứ: Khách tha hương có được chỗ ở tạm thời, có sẵn tiền bạc và rìu búa phòng thân, nhưng lòng ta vẫn chẳng thấy vui vẻ thanh thản.",
        "tieu_tuong": "Tượng viết: Lữ vu xứ, vị đắc vị dã. Đắc kỳ tư phủ, tâm vị khoái dã.",
        "luan_giai": "Tuy có chỗ dừng chân và đầy đủ phương tiện tài chính bảo vệ mình, nhưng chưa đạt được ngôi vị chính đáng nên lòng vẫn trăn trở bất an.",
        "loi_khuyen": "Hài lòng với nơi trú ngụ an toàn tạm thời; giữ tâm thế cẩn trọng chuẩn bị cho chặng đường tiếp theo.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：射雉，一矢亡，終以譽命。",
        "am_han_viet": "Lục Ngũ: Xạ trĩ, nhất thỉ vong, chung dĩ dự mệnh.",
        "dich_nghia": "Lục Ngũ: Bắn chim trĩ đẹp, chỉ mất một mũi tên mà bắn trúng, sau cùng được tiếng khen ngợi và vua ban ân mệnh.",
        "tieu_tuong": "Tượng viết: Chung dĩ dự mệnh, thượng đãi dã.",
        "luan_giai": "Lấy tài năng thực thụ và đức khiêm thuận hòa nhã tiến thân nơi đất khách, chỉ tốn chút công sức nhỏ mà được bề trên trọng dụng ban thưởng vinh quang.",
        "loi_khuyen": "Phát huy tài năng đúng lúc với thái độ khiêm nhu; cơ hội được công nhận và thăng tiến sẽ mở ra.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鳥焚其巢，旅人先笑後號咷，喪牛于易，凶。",
        "am_han_viet": "Thượng Cửu: Điểu phần kỳ sào, lữ nhân tiên tiếu hậu hào đào, táng ngưu vu dị, hung.",
        "dich_nghia": "Thượng Cửu: Chim bị cháy mất tổ, khách tha hương trước cười hả hê sau khóc than thảm thiết, mất bò nơi dễ dãi, hung họa khôn cùng.",
        "tieu_tuong": "Tượng viết: Dĩ lữ tại thượng, kỳ nghĩa phần sào dã. Táng ngưu vu dị, chung mạc chi văn dã.",
        "luan_giai": "Ở vị thế cao ngạo nơi đất khách quên mất thân phận lưu vong, đắc chí cười cợt để rồi nhà tan cửa nát, mất sạch chỗ dựa khóc than muộn màng.",
        "loi_khuyen": "Tuyệt đối không được kiêu ngạo tự phụ khi gặt hái chút thành quả nơi xứ người; giữ đức khiêm tốn kẻo mất hết tất cả.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：旅瑣瑣，斯其所取災。",
        "am_han_viet": "Sơ Lục: Lữ tỏa tỏa, tư kỳ sở thủ tai.",
        "dich_nghia": "Sơ Lục: Khách tha hương mà tính tình vụn vặt bủn xỉn hẹp hòi, tự chuốc lấy tai vạ vào thân.",
        "tieu_tuong": "Tượng viết: Lữ tỏa tỏa, chí cùng tai dã.",
        "luan_giai": "Làm khách tha hương đã thế cô mà còn so đo tính toán những chuyện nhỏ nhặt hạ tiện, tất bị người bản xứ khinh ghét hãm hại.",
        "loi_khuyen": "Rộng rãi hào phóng và hòa nhã với mọi người xung quanh, bỏ thói so đo vụn vặt khi ở nơi xa.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：旅即次，懷其資，得童僕貞。",
        "am_han_viet": "Lục Nhị: Lữ tức thứ, hoài kỳ tư, đắc đồng bộc trinh.",
        "dich_nghia": "Lục Nhị: Khách tha hương tới được quán trọ an toàn, trong túi có sẵn tiền của lộ phí, lại có đứa đầy tớ trung thành phục vụ, tốt lành.",
        "tieu_tuong": "Tượng viết: Đắc đồng bộc trinh, chung vô vưu dã.",
        "luan_giai": "Biết xử thế nhu thuận trung chính nên đi đến đâu cũng tìm được nơi nương náu an toàn, tiền bạc đầy đủ và có người trung thành giúp đỡ.",
        "loi_khuyen": "Duy trì sự khiêm tốn nhã nhặn và chuẩn bị tài chính chu đáo; đối đãi tử tế với người giúp việc để có hậu phương vững chắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：旅焚其次，喪其童僕，貞厲。",
        "am_han_viet": "Cửu Tam: Lữ phần kỳ thứ, táng kỳ đồng bộc, trinh lệ.",
        "dich_nghia": "Cửu Tam: Khách tha hương làm cháy mất quán trọ của mình, mất luôn đứa đầy tớ trung thành, giữ chính cũng nguy hiểm.",
        "tieu_tuong": "Tượng viết: Lữ phần kỳ thứ, diệc dĩ thương hĩ. Dĩ lữ dữ hạ, kỳ nghĩa táng dã.",
        "luan_giai": "Ở đất khách mà tính tình hung hăng ngạo mạn, đối xử bạo ngược với kẻ dưới khiến quán trọ bị thiêu rụi, tôi tớ bỏ trốn, rơi vào hiểm cảnh.",
        "loi_khuyen": "Kiềm chế tính nóng nảy và đối xử nhân ái với cộng sự cấp dưới; tránh tự cao tự đại gây thù chuốc oán nơi đất khách.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：旅于處，得其資斧，我心不快。",
        "am_han_viet": "Cửu Tứ: Lữ vu xứ, đắc kỳ tư phủ, ngã tâm bất khoái.",
        "dich_nghia": "Cửu Tứ: Khách tha hương có được chỗ ở tạm thời, có sẵn tiền bạc và rìu búa phòng thân, nhưng lòng ta vẫn chẳng thấy vui vẻ thanh thản.",
        "tieu_tuong": "Tượng viết: Lữ vu xứ, vị đắc vị dã. Đắc kỳ tư phủ, tâm vị khoái dã.",
        "luan_giai": "Tuy có chỗ dừng chân và đầy đủ phương tiện tài chính bảo vệ mình, nhưng chưa đạt được ngôi vị chính đáng nên lòng vẫn trăn trở bất an.",
        "loi_khuyen": "Hài lòng với nơi trú ngụ an toàn tạm thời; giữ tâm thế cẩn trọng chuẩn bị cho chặng đường tiếp theo.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：射雉，一矢亡，終以譽命。",
        "am_han_viet": "Lục Ngũ: Xạ trĩ, nhất thỉ vong, chung dĩ dự mệnh.",
        "dich_nghia": "Lục Ngũ: Bắn chim trĩ đẹp, chỉ mất một mũi tên mà bắn trúng, sau cùng được tiếng khen ngợi và vua ban ân mệnh.",
        "tieu_tuong": "Tượng viết: Chung dĩ dự mệnh, thượng đãi dã.",
        "luan_giai": "Lấy tài năng thực thụ và đức khiêm thuận hòa nhã tiến thân nơi đất khách, chỉ tốn chút công sức nhỏ mà được bề trên trọng dụng ban thưởng vinh quang.",
        "loi_khuyen": "Phát huy tài năng đúng lúc với thái độ khiêm nhu; cơ hội được công nhận và thăng tiến sẽ mở ra.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：鳥焚其巢，旅人先笑後號咷，喪牛于易，凶。",
        "am_han_viet": "Thượng Cửu: Điểu phần kỳ sào, lữ nhân tiên tiếu hậu hào đào, táng ngưu vu dị, hung.",
        "dich_nghia": "Thượng Cửu: Chim bị cháy mất tổ, khách tha hương trước cười hả hê sau khóc than thảm thiết, mất bò nơi dễ dãi, hung họa khôn cùng.",
        "tieu_tuong": "Tượng viết: Dĩ lữ tại thượng, kỳ nghĩa phần sào dã. Táng ngưu vu dị, chung mạc chi văn dã.",
        "luan_giai": "Ở vị thế cao ngạo nơi đất khách quên mất thân phận lưu vong, đắc chí cười cợt để rồi nhà tan cửa nát, mất sạch chỗ dựa khóc than muộn màng.",
        "loi_khuyen": "Tuyệt đối không được kiêu ngạo tự phụ khi gặt hái chút thành quả nơi xứ người; giữ đức khiêm tốn kẻo mất hết tất cả.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "57": {
    "id": 57,
    "code": "011011",
    "name": "Thuần Tốn",
    "alias": "Thuần Tốn",
    "chinese": "巽",
    "pinyin": "Xùn",
    "short_meaning": "Gió thổi thuận chiều len lỏi khắp nơi, khiêm tốn nhún nhường làm cho mệnh lệnh thấu suốt",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "palace": {
      "name": "Tốn",
      "element": "Mộc",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 7.7,
    "score": 7.7,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "巽：小亨，利有攸往，利見大人。",
      "am_han_viet": "Tốn: Tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân.",
      "dich_nghia": "Quẻ Tốn: Hanh thông việc nhỏ, lợi về việc có nơi tiến tới, lợi về việc ra mắt bậc đại nhân.",
      "thoan_truyen": "Thoán viết: Trọng Tốn dĩ thân mệnh, cương tốn hồ trung chính nhi chí hành, nhu giai thuận hồ cương, thị dĩ tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân."
    },
    "thuan_tu": "Quẻ Tốn: Hanh thông việc nhỏ, lợi về việc có nơi tiến tới, lợi về việc ra mắt bậc đại nhân.",
    "thuan_truyen": "Thoán viết: Trọng Tốn dĩ thân mệnh, cương tốn hồ trung chính nhi chí hành, nhu giai thuận hồ cương, thị dĩ tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân.",
    "dai_tuong": "Tượng viết: Tùy phong, Tốn. Quân tử dĩ thân mệnh hành sự.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tốn dạy đạo lý thuận tòng, khiêm nhường uyển chuyển như làn gió mát len lỏi vào khắp ngõ ngách làm lòng người quy phục.",
      "su_nghiep": "Doanh nghiệp ban bố mệnh lệnh rõ ràng, truyền thông nội bộ xuyên suốt. Khéo léo thuyết phục đối tác bằng lý lẽ mềm mỏng và sự nhẫn nại.",
      "tai_chinh": "Dòng tiền luân chuyển linh hoạt, đầu tư theo xu hướng thị trường. Tránh đối đầu với các biến động kinh tế vĩ mô.",
      "tinh_cam": "Đôi bên đối đãi với nhau bằng sự dịu dàng ân cần và tôn trọng. Nhường nhịn lắng nghe giúp tình cảm thêm bền chặt thắm thiết.",
      "thoi_van": "Gió thuận theo gió, vận khí lan tỏa sâu rộng. Người quân tử noi theo đó mà nhắc lại mệnh lệnh rõ ràng để thực thi công việc hiệu quả (thân mệnh hành sự)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tốn dạy đạo lý thuận tòng, khiêm nhường uyển chuyển như làn gió mát len lỏi vào khắp ngõ ngách làm lòng người quy phục.",
      "su_nghiep": "Doanh nghiệp ban bố mệnh lệnh rõ ràng, truyền thông nội bộ xuyên suốt. Khéo léo thuyết phục đối tác bằng lý lẽ mềm mỏng và sự nhẫn nại.",
      "tai_chinh": "Dòng tiền luân chuyển linh hoạt, đầu tư theo xu hướng thị trường. Tránh đối đầu với các biến động kinh tế vĩ mô.",
      "tinh_cam": "Đôi bên đối đãi với nhau bằng sự dịu dàng ân cần và tôn trọng. Nhường nhịn lắng nghe giúp tình cảm thêm bền chặt thắm thiết.",
      "thoi_van": "Gió thuận theo gió, vận khí lan tỏa sâu rộng. Người quân tử noi theo đó mà nhắc lại mệnh lệnh rõ ràng để thực thi công việc hiệu quả (thân mệnh hành sự)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：進退，利武人之貞。",
        "am_han_viet": "Sơ Lục: Tiến thoái, lợi vũ nhân chi trinh.",
        "dich_nghia": "Sơ Lục: Tiến thoái lưỡng lự thiếu quyết đoán, lợi về việc giữ vững chí khí cương quyết của bậc võ nhân dũng cảm.",
        "tieu_tuong": "Tượng viết: Tiến thoái, chí nghi dã. Lợi vũ nhân chi trinh, chí trị dã.",
        "luan_giai": "Tính tình quá mềm yếu do dự không dứt khoát; cần rèn luyện ý chí kiên định quả quyết như người lính xông pha trận mạc.",
        "loi_khuyen": "Chấm dứt thái độ do dự dùng dằng; rèn luyện sự quyết đoán và dũng cảm hành động theo mục tiêu.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：巽在牀下，用史巫紛若，吉，無咎。",
        "am_han_viet": "Cửu Nhị: Tốn tại sàng hạ, dụng sử vu phân nhược, cát, vô cữu.",
        "dich_nghia": "Cửu Nhị: Nhún nhường quỳ lạy dưới gầm giường, mời thầy bói thầy cúng tế lễ giải trừ tà khí đông đảo, tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Phân nhược chi cát, đắc trung dã.",
        "luan_giai": "Biết hết sức khiêm nhường hạ mình cầu xin thần linh và người hiền giúp đỡ giải trừ mối hoài nghi khuất tất, giữ tâm thành kính thì được cát tường.",
        "loi_khuyen": "Hạ bớt sĩ diện, chân thành tìm kiếm sự hỗ trợ tư vấn từ các chuyên gia đáng tin cậy để làm sáng tỏ khúc mắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：頻巽，吝。",
        "am_han_viet": "Cửu Tam: Tần tốn, lận.",
        "dich_nghia": "Cửu Tam: Nhún nhường quá nhiều lần liên tiếp một cách gượng gạo, đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Tần tốn chi lận, chí cùng dã.",
        "luan_giai": "Nhún nhường quá đáng biến thành luồn cúi hèn hạ, mất hết cốt cách tự tôn khiến người đời coi thường, cùng đường bế tắc.",
        "loi_khuyen": "Giữ vững lòng tự trọng, nhún nhường phải có chừng mực và nguyên tắc chứ không hạ mình luồn cúi mù quáng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：悔亡，田獲三品。",
        "am_han_viet": "Lục Tứ: Hối vong, điền hoạch tam phẩm.",
        "dich_nghia": "Lục Tứ: Hối hận tiêu tan, đi săn bắt được ba loại muông thú quý giá để dâng tế.",
        "tieu_tuong": "Tượng viết: Điền hoạch tam phẩm, hữu công dã.",
        "luan_giai": "Khéo léo nhún thuận phụng sự minh quân và dẫn dắt kẻ dưới, lập nên công trạng lớn lao gặt hái thành quả phong phú vẹn toàn.",
        "loi_khuyen": "Làm cầu nối trung thành khéo léo giữa các bên, sự uyển chuyển mềm mỏng sẽ mang lại thành công vang dội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：貞吉悔亡，無不利。無初有終，先庚三日，後庚三日，吉。",
        "am_han_viet": "Cửu Ngũ: Trinh cát hối vong, vô bất lợi. Vô sơ hữu chung, tiên canh tam nhật, hậu canh tam nhật, cát.",
        "dich_nghia": "Cửu Ngũ: Giữ chính thì tốt lành hối hận tiêu tan, chẳng có gì là không lợi. Trước chưa tốt sau tốt đẹp, trước ngày Canh ba ngày suy xét, sau ngày Canh ba ngày kiểm tra, tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu ngũ chi cát, vị chính trung dã.",
        "luan_giai": "Ở ngôi chí tôn ban bố mệnh lệnh cải cách phải suy xét cẩn trọng trước sau, lấy đức trung chính thực thi thì muôn dân quy phục, đại sự thành công.",
        "loi_khuyen": "Chuẩn bị kỹ lưỡng trước khi hành động và kiểm tra sát sao sau khi thực hiện; sự chu toàn sẽ bảo đảm thắng lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：巽在牀下，喪其資斧，貞凶。",
        "am_han_viet": "Thượng Cửu: Tốn tại sàng hạ, táng kỳ tư phủ, trinh hung.",
        "dich_nghia": "Thượng Cửu: Nhún nhường nép dưới gầm giường, đánh mất cả tiền của và rìu búa phòng thân, cố chấp thì hung hại.",
        "tieu_tuong": "Tượng viết: Tốn tại sàng hạ, thượng cùng dã. Táng kỳ tư phủ, chính hung dã.",
        "luan_giai": "Đã ở ngôi cao tột cùng mà vẫn hèn nhát trốn tránh dưới gầm giường, đánh mất uy quyền và phương tiện phòng vệ, chuốc lấy thất bại thảm hại.",
        "loi_khuyen": "Không được hèn nhát thoái thác trách nhiệm khi ở vị trí lãnh đạo; dũng cảm đứng mũi chịu sào bảo vệ thành quả.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：進退，利武人之貞。",
        "am_han_viet": "Sơ Lục: Tiến thoái, lợi vũ nhân chi trinh.",
        "dich_nghia": "Sơ Lục: Tiến thoái lưỡng lự thiếu quyết đoán, lợi về việc giữ vững chí khí cương quyết của bậc võ nhân dũng cảm.",
        "tieu_tuong": "Tượng viết: Tiến thoái, chí nghi dã. Lợi vũ nhân chi trinh, chí trị dã.",
        "luan_giai": "Tính tình quá mềm yếu do dự không dứt khoát; cần rèn luyện ý chí kiên định quả quyết như người lính xông pha trận mạc.",
        "loi_khuyen": "Chấm dứt thái độ do dự dùng dằng; rèn luyện sự quyết đoán và dũng cảm hành động theo mục tiêu.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：巽在牀下，用史巫紛若，吉，無咎。",
        "am_han_viet": "Cửu Nhị: Tốn tại sàng hạ, dụng sử vu phân nhược, cát, vô cữu.",
        "dich_nghia": "Cửu Nhị: Nhún nhường quỳ lạy dưới gầm giường, mời thầy bói thầy cúng tế lễ giải trừ tà khí đông đảo, tốt lành, không có lỗi.",
        "tieu_tuong": "Tượng viết: Phân nhược chi cát, đắc trung dã.",
        "luan_giai": "Biết hết sức khiêm nhường hạ mình cầu xin thần linh và người hiền giúp đỡ giải trừ mối hoài nghi khuất tất, giữ tâm thành kính thì được cát tường.",
        "loi_khuyen": "Hạ bớt sĩ diện, chân thành tìm kiếm sự hỗ trợ tư vấn từ các chuyên gia đáng tin cậy để làm sáng tỏ khúc mắc.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：頻巽，吝。",
        "am_han_viet": "Cửu Tam: Tần tốn, lận.",
        "dich_nghia": "Cửu Tam: Nhún nhường quá nhiều lần liên tiếp một cách gượng gạo, đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Tần tốn chi lận, chí cùng dã.",
        "luan_giai": "Nhún nhường quá đáng biến thành luồn cúi hèn hạ, mất hết cốt cách tự tôn khiến người đời coi thường, cùng đường bế tắc.",
        "loi_khuyen": "Giữ vững lòng tự trọng, nhún nhường phải có chừng mực và nguyên tắc chứ không hạ mình luồn cúi mù quáng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：悔亡，田獲三品。",
        "am_han_viet": "Lục Tứ: Hối vong, điền hoạch tam phẩm.",
        "dich_nghia": "Lục Tứ: Hối hận tiêu tan, đi săn bắt được ba loại muông thú quý giá để dâng tế.",
        "tieu_tuong": "Tượng viết: Điền hoạch tam phẩm, hữu công dã.",
        "luan_giai": "Khéo léo nhún thuận phụng sự minh quân và dẫn dắt kẻ dưới, lập nên công trạng lớn lao gặt hái thành quả phong phú vẹn toàn.",
        "loi_khuyen": "Làm cầu nối trung thành khéo léo giữa các bên, sự uyển chuyển mềm mỏng sẽ mang lại thành công vang dội.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：貞吉悔亡，無不利。無初有終，先庚三日，後庚三日，吉。",
        "am_han_viet": "Cửu Ngũ: Trinh cát hối vong, vô bất lợi. Vô sơ hữu chung, tiên canh tam nhật, hậu canh tam nhật, cát.",
        "dich_nghia": "Cửu Ngũ: Giữ chính thì tốt lành hối hận tiêu tan, chẳng có gì là không lợi. Trước chưa tốt sau tốt đẹp, trước ngày Canh ba ngày suy xét, sau ngày Canh ba ngày kiểm tra, tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu ngũ chi cát, vị chính trung dã.",
        "luan_giai": "Ở ngôi chí tôn ban bố mệnh lệnh cải cách phải suy xét cẩn trọng trước sau, lấy đức trung chính thực thi thì muôn dân quy phục, đại sự thành công.",
        "loi_khuyen": "Chuẩn bị kỹ lưỡng trước khi hành động và kiểm tra sát sao sau khi thực hiện; sự chu toàn sẽ bảo đảm thắng lợi.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：巽在牀下，喪其資斧，貞凶。",
        "am_han_viet": "Thượng Cửu: Tốn tại sàng hạ, táng kỳ tư phủ, trinh hung.",
        "dich_nghia": "Thượng Cửu: Nhún nhường nép dưới gầm giường, đánh mất cả tiền của và rìu búa phòng thân, cố chấp thì hung hại.",
        "tieu_tuong": "Tượng viết: Tốn tại sàng hạ, thượng cùng dã. Táng kỳ tư phủ, chính hung dã.",
        "luan_giai": "Đã ở ngôi cao tột cùng mà vẫn hèn nhát trốn tránh dưới gầm giường, đánh mất uy quyền và phương tiện phòng vệ, chuốc lấy thất bại thảm hại.",
        "loi_khuyen": "Không được hèn nhát thoái thác trách nhiệm khi ở vị trí lãnh đạo; dũng cảm đứng mũi chịu sào bảo vệ thành quả.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "58": {
    "id": 58,
    "code": "110110",
    "name": "Thuần Đoài",
    "alias": "Thuần Đoài",
    "chinese": "兌",
    "pinyin": "Duì",
    "short_meaning": "Đầm nước liền nhau hòa vui hoan hỷ, bạn bè cùng nhau trao đổi học tập trau dồi đức hạnh",
    "upper_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Bát Thuần",
      "the": 6,
      "ung": 3
    },
    "the_pos": 6,
    "ung_pos": 3,
    "hexagram_score": 8.2,
    "score": 8.2,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "兌：亨，利貞。",
      "am_han_viet": "Đoài: Hanh, lợi trinh.",
      "dich_nghia": "Quẻ Đoài: Hanh thông, giữ vững chính đạo thì có lợi.",
      "thoan_truyen": "Thoán viết: Đoài, duyệt dã. Cương trung nhi nhu ngoại, duyệt dĩ lợi trinh, thị dĩ thuận hồ thiên nhi ứng hồ nhân. Duyệt dĩ tiên dân, dân vong kỳ lao; duyệt dĩ phạm nan, dân vong kỳ tử. Duyệt chi đại, dân khuyến hĩ tai!"
    },
    "thuan_tu": "Quẻ Đoài: Hanh thông, giữ vững chính đạo thì có lợi.",
    "thuan_truyen": "Thoán viết: Đoài, duyệt dã. Cương trung nhi nhu ngoại, duyệt dĩ lợi trinh, thị dĩ thuận hồ thiên nhi ứng hồ nhân. Duyệt dĩ tiên dân, dân vong kỳ lao; duyệt dĩ phạm nan, dân vong kỳ tử. Duyệt chi đại, dân khuyến hĩ tai!",
    "dai_tuong": "Tượng viết: Lệ trạch, Đoài. Quân tử dĩ bằng hữu giảng tập.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Đoài tượng trưng cho sự hoan hỷ, vui tươi hòa hợp, giao tiếp khéo léo kết nối lòng người. Bên ngoài mềm mỏng hòa ái nhưng bên trong phải cương trực kiên định.",
      "su_nghiep": "Đàm phán thương thảo hợp đồng thuận lợi, xây dựng mối quan hệ đối tác tin cậy. Dịch vụ chăm sóc khách hàng và truyền thông đem lại hiệu quả vượt trội.",
      "tai_chinh": "Tài chính lưu thông hanh thông, thu lợi nhuận từ các hoạt động dịch vụ, giải trí, thương mại. Tránh vung tay quá trán vì vui vẻ tiệc tùng.",
      "tinh_cam": "Tình yêu đôi lứa ngọt ngào lãng mạn, tràn ngập tiếng cười hạnh phúc. Đôi bên cởi mở chia sẻ tâm tư, tình cảm gắn kết sâu sắc.",
      "thoi_van": "Hai đầm nước nối liền nuôi dưỡng nhau. Bậc quân tử noi theo đó mà cùng bạn bè đàm đạo học tập, trau dồi đạo đức và kỹ năng (bằng hữu giảng tập)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Đoài tượng trưng cho sự hoan hỷ, vui tươi hòa hợp, giao tiếp khéo léo kết nối lòng người. Bên ngoài mềm mỏng hòa ái nhưng bên trong phải cương trực kiên định.",
      "su_nghiep": "Đàm phán thương thảo hợp đồng thuận lợi, xây dựng mối quan hệ đối tác tin cậy. Dịch vụ chăm sóc khách hàng và truyền thông đem lại hiệu quả vượt trội.",
      "tai_chinh": "Tài chính lưu thông hanh thông, thu lợi nhuận từ các hoạt động dịch vụ, giải trí, thương mại. Tránh vung tay quá trán vì vui vẻ tiệc tùng.",
      "tinh_cam": "Tình yêu đôi lứa ngọt ngào lãng mạn, tràn ngập tiếng cười hạnh phúc. Đôi bên cởi mở chia sẻ tâm tư, tình cảm gắn kết sâu sắc.",
      "thoi_van": "Hai đầm nước nối liền nuôi dưỡng nhau. Bậc quân tử noi theo đó mà cùng bạn bè đàm đạo học tập, trau dồi đạo đức và kỹ năng (bằng hữu giảng tập)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：和兌，吉。",
        "am_han_viet": "Sơ Cửu: Hòa đoài, cát.",
        "dich_nghia": "Sơ Cửu: Hòa vui một cách chân thành thuần khiết, tốt lành.",
        "tieu_tuong": "Tượng viết: Hòa đoài chi cát, hành vị nghi dã.",
        "luan_giai": "Lấy tấm lòng chân thật hòa ái đối đãi với mọi người, không xu nịnh mưu toan vụ lợi riêng tư nên được phúc lành mỹ mãn.",
        "loi_khuyen": "Giữ tâm hồn trong sáng hòa nhã với mọi người; niềm vui thuần khiết sẽ thu hút những điều may mắn tốt đẹp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：孚兌，吉，悔亡。",
        "am_han_viet": "Cửu Nhị: Phu đoài, cát, hối vong.",
        "dich_nghia": "Cửu Nhị: Hòa vui có lòng thành tín, tốt lành, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Phu đoài chi cát, tín chí dã.",
        "luan_giai": "Giữ vững đạo trung chính không a dua theo thói vui chơi tầm thường của kẻ xấu, lấy lòng thành tín kết giao nên việc tốt lành.",
        "loi_khuyen": "Đặt sự thành tín lên hàng đầu trong giao tiếp hợp tác; tránh sa đà vào những cuộc vui phù phiếm vô bổ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：來兌，凶。",
        "am_han_viet": "Lục Tam: Lai đoài, hung.",
        "dich_nghia": "Lục Tam: Cố tình tìm kiếm niềm vui buông tuồng hời hợt từ bên ngoài, hung hại.",
        "tieu_tuong": "Tượng viết: Lai đoài chi hung, vị bất đương dã.",
        "luan_giai": "Chạy theo những thú vui nhục dục thấp kém bên ngoài để thỏa mãn dục vọng, tự đánh mất phẩm giá chuốc lấy tai họa.",
        "loi_khuyen": "Dừng ngay việc tìm kiếm niềm vui nhất thời từ những cám dỗ độc hại bên ngoài; quay về tu dưỡng nội tâm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：商兌，未寧，介疾有喜。",
        "am_han_viet": "Cửu Tứ: Thương đoài, vị ninh, giới tật hữu hỉ.",
        "dich_nghia": "Cửu Tứ: Đắn đo cân nhắc lựa chọn niềm vui thanh cao hay thấp kém, lòng chưa yên định, biết dứt khoát xa lánh tật xấu thì có niềm vui lớn.",
        "tieu_tuong": "Tượng viết: Cửu tứ chi hỉ, hữu khánh dã.",
        "luan_giai": "Biết suy xét đắn đo phân định giữa điều thiện và điều ác, dứt khoát từ bỏ thói hư tật xấu để hướng về chính đạo, phúc lộc tìm về.",
        "loi_khuyen": "Tỉnh táo cân nhắc trước các lựa chọn vui chơi và hợp tác; kiên quyết chọn con đường chân chính dẫu có khó khăn ban đầu.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：孚于剝，有厲。",
        "am_han_viet": "Cửu Ngũ: Phu vu bác, hữu lệ.",
        "dich_nghia": "Cửu Ngũ: Tin cậy kẻ tiểu nhân đang làm tổn hại bóc lột mình, có nguy hiểm.",
        "tieu_tuong": "Tượng viết: Phu vu bác, vị bất đương dã.",
        "luan_giai": "Ở ngôi vị cao mà quá dễ dãi tin dùng kẻ nịnh hót xu nịnh xảo quyệt bên cạnh, ắt bị chúng đục khoét làm lung lay sự nghiệp.",
        "loi_khuyen": "Cảnh giác cao độ trước những lời tâng bốc đường mật; tỉnh táo nhận diện kẻ xấu đang mưu toan trục lợi.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：引兌。",
        "am_han_viet": "Thượng Lục: Dẫn đoài.",
        "dich_nghia": "Thượng Lục: Dẫn dụ lôi kéo người khác cùng hòa vui buông tuồng.",
        "tieu_tuong": "Tượng viết: Thượng lục dẫn đoài, vị quang dã.",
        "luan_giai": "Dùng lời ngon ngọt và trò vui vẻ quyến rũ người khác theo mình, thiếu đức trung chính nên dễ bị cuốn vào vòng sa đọa mù quáng.",
        "loi_khuyen": "Không để mình bị dẫn dụ lôi kéo vào các cuộc vui thiếu lành mạnh; giữ vững sự tỉnh thức của bản thân.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：和兌，吉。",
        "am_han_viet": "Sơ Cửu: Hòa đoài, cát.",
        "dich_nghia": "Sơ Cửu: Hòa vui một cách chân thành thuần khiết, tốt lành.",
        "tieu_tuong": "Tượng viết: Hòa đoài chi cát, hành vị nghi dã.",
        "luan_giai": "Lấy tấm lòng chân thật hòa ái đối đãi với mọi người, không xu nịnh mưu toan vụ lợi riêng tư nên được phúc lành mỹ mãn.",
        "loi_khuyen": "Giữ tâm hồn trong sáng hòa nhã với mọi người; niềm vui thuần khiết sẽ thu hút những điều may mắn tốt đẹp.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：孚兌，吉，悔亡。",
        "am_han_viet": "Cửu Nhị: Phu đoài, cát, hối vong.",
        "dich_nghia": "Cửu Nhị: Hòa vui có lòng thành tín, tốt lành, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Phu đoài chi cát, tín chí dã.",
        "luan_giai": "Giữ vững đạo trung chính không a dua theo thói vui chơi tầm thường của kẻ xấu, lấy lòng thành tín kết giao nên việc tốt lành.",
        "loi_khuyen": "Đặt sự thành tín lên hàng đầu trong giao tiếp hợp tác; tránh sa đà vào những cuộc vui phù phiếm vô bổ.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：來兌，凶。",
        "am_han_viet": "Lục Tam: Lai đoài, hung.",
        "dich_nghia": "Lục Tam: Cố tình tìm kiếm niềm vui buông tuồng hời hợt từ bên ngoài, hung hại.",
        "tieu_tuong": "Tượng viết: Lai đoài chi hung, vị bất đương dã.",
        "luan_giai": "Chạy theo những thú vui nhục dục thấp kém bên ngoài để thỏa mãn dục vọng, tự đánh mất phẩm giá chuốc lấy tai họa.",
        "loi_khuyen": "Dừng ngay việc tìm kiếm niềm vui nhất thời từ những cám dỗ độc hại bên ngoài; quay về tu dưỡng nội tâm.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：商兌，未寧，介疾有喜。",
        "am_han_viet": "Cửu Tứ: Thương đoài, vị ninh, giới tật hữu hỉ.",
        "dich_nghia": "Cửu Tứ: Đắn đo cân nhắc lựa chọn niềm vui thanh cao hay thấp kém, lòng chưa yên định, biết dứt khoát xa lánh tật xấu thì có niềm vui lớn.",
        "tieu_tuong": "Tượng viết: Cửu tứ chi hỉ, hữu khánh dã.",
        "luan_giai": "Biết suy xét đắn đo phân định giữa điều thiện và điều ác, dứt khoát từ bỏ thói hư tật xấu để hướng về chính đạo, phúc lộc tìm về.",
        "loi_khuyen": "Tỉnh táo cân nhắc trước các lựa chọn vui chơi và hợp tác; kiên quyết chọn con đường chân chính dẫu có khó khăn ban đầu.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：孚于剝，有厲。",
        "am_han_viet": "Cửu Ngũ: Phu vu bác, hữu lệ.",
        "dich_nghia": "Cửu Ngũ: Tin cậy kẻ tiểu nhân đang làm tổn hại bóc lột mình, có nguy hiểm.",
        "tieu_tuong": "Tượng viết: Phu vu bác, vị bất đương dã.",
        "luan_giai": "Ở ngôi vị cao mà quá dễ dãi tin dùng kẻ nịnh hót xu nịnh xảo quyệt bên cạnh, ắt bị chúng đục khoét làm lung lay sự nghiệp.",
        "loi_khuyen": "Cảnh giác cao độ trước những lời tâng bốc đường mật; tỉnh táo nhận diện kẻ xấu đang mưu toan trục lợi.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：引兌。",
        "am_han_viet": "Thượng Lục: Dẫn đoài.",
        "dich_nghia": "Thượng Lục: Dẫn dụ lôi kéo người khác cùng hòa vui buông tuồng.",
        "tieu_tuong": "Tượng viết: Thượng lục dẫn đoài, vị quang dã.",
        "luan_giai": "Dùng lời ngon ngọt và trò vui vẻ quyến rũ người khác theo mình, thiếu đức trung chính nên dễ bị cuốn vào vòng sa đọa mù quáng.",
        "loi_khuyen": "Không để mình bị dẫn dụ lôi kéo vào các cuộc vui thiếu lành mạnh; giữ vững sự tỉnh thức của bản thân.",
        "cat_hung": "Bình"
      }
    ]
  },
  "59": {
    "id": 59,
    "code": "010011",
    "name": "Phong Thủy Hoán",
    "alias": "Phong Thủy Hoán",
    "chinese": "渙",
    "pinyin": "Huàn",
    "short_meaning": "Gió thổi tan băng tuyết, giải tỏa bế tắc ngăn cách, cứu vớt hiểm nạn quy tụ lòng người",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Ngũ Thế",
      "the": 5,
      "ung": 2
    },
    "the_pos": 5,
    "ung_pos": 2,
    "hexagram_score": 7.8,
    "score": 7.8,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "渙：亨。王假有廟，利涉大川，利貞。",
      "am_han_viet": "Hoán: Hanh. Vương cách hữu miếu, lợi thiệp đại xuyên, lợi trinh.",
      "dich_nghia": "Quẻ Hoán: Hanh thông. Vua đến nhà miếu tế tự cảm thông lòng người, lợi về việc vượt qua sông lớn hiểm trở, giữ chính bền thì có lợi.",
      "thoan_truyen": "Thoán viết: Hoán hanh, cương lai nhi bất cùng, nhu đắc vị hồ ngoại nhi thượng đồng. Vương cách hữu miếu, vương nãi tại trung dã. Lợi thiệp đại xuyên, thừa mộc hữu công dã."
    },
    "thuan_tu": "Quẻ Hoán: Hanh thông. Vua đến nhà miếu tế tự cảm thông lòng người, lợi về việc vượt qua sông lớn hiểm trở, giữ chính bền thì có lợi.",
    "thuan_truyen": "Thoán viết: Hoán hanh, cương lai nhi bất cùng, nhu đắc vị hồ ngoại nhi thượng đồng. Vương cách hữu miếu, vương nãi tại trung dã. Lợi thiệp đại xuyên, thừa mộc hữu công dã.",
    "dai_tuong": "Tượng viết: Phong hành thủy thượng, Hoán. Tiên vương dĩ hưởng vu Đế lập miếu.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Hoán là lúc gió thổi tan đi mọi ngăn cách nghi kỵ, tháo gỡ bế tắc hiểm nguy như băng tan mùa xuân. Lấy đức độ và niềm tin tâm linh quy tụ nhân tâm.",
      "su_nghiep": "Hóa giải các xung đột nội bộ, dỡ bỏ rào cản ngăn cách giữa các phòng ban. Mạnh dạn triển khai các dự án mạo hiểm vượt biển lớn vươn ra quốc tế.",
      "tai_chinh": "Giải tỏa các tài sản đóng băng, dòng tiền lưu thông trở lại. Tán tài để tụ nhân, đầu tư vào con người và hoạt động cộng đồng.",
      "tinh_cam": "Xóa bỏ mọi hiểu lầm nghi kỵ bấy lâu, lòng cởi mở tha thứ cho nhau. Tình cảm ấm áp trở lại sau chuỗi ngày xa cách lạnh nhạt.",
      "thoi_van": "Gió lướt trên mặt nước làm sóng tan. Các bậc tiên vương noi theo đó mà tế lễ Thượng Đế, lập tông miếu quy tụ lòng dân (hưởng vu Đế lập miếu)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Hoán là lúc gió thổi tan đi mọi ngăn cách nghi kỵ, tháo gỡ bế tắc hiểm nguy như băng tan mùa xuân. Lấy đức độ và niềm tin tâm linh quy tụ nhân tâm.",
      "su_nghiep": "Hóa giải các xung đột nội bộ, dỡ bỏ rào cản ngăn cách giữa các phòng ban. Mạnh dạn triển khai các dự án mạo hiểm vượt biển lớn vươn ra quốc tế.",
      "tai_chinh": "Giải tỏa các tài sản đóng băng, dòng tiền lưu thông trở lại. Tán tài để tụ nhân, đầu tư vào con người và hoạt động cộng đồng.",
      "tinh_cam": "Xóa bỏ mọi hiểu lầm nghi kỵ bấy lâu, lòng cởi mở tha thứ cho nhau. Tình cảm ấm áp trở lại sau chuỗi ngày xa cách lạnh nhạt.",
      "thoi_van": "Gió lướt trên mặt nước làm sóng tan. Các bậc tiên vương noi theo đó mà tế lễ Thượng Đế, lập tông miếu quy tụ lòng dân (hưởng vu Đế lập miếu)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：用拯馬壯，吉。",
        "am_han_viet": "Sơ Lục: Dụng chứng mã tráng, cát.",
        "dich_nghia": "Sơ Lục: Nhờ có ngựa khỏe mà cứu thoát khỏi hiểm nạn tan tác, tốt lành.",
        "tieu_tuong": "Tượng viết: Sơ lục chi cát, thuận dã.",
        "luan_giai": "Ngay từ đầu cơn biến loạn tan tác đã nhanh chóng tìm được phương tiện và người giúp đỡ mạnh mẽ giải cứu, thoát nạn an toàn.",
        "loi_khuyen": "Hành động mau lẹ tìm kiếm sự tương trợ đắc lực ngay khi mầm mống bất hòa rạn nứt vừa xuất hiện.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：渙奔其机，悔亡。",
        "am_han_viet": "Cửu Nhị: Hoán bôn kỳ cơ, hối vong.",
        "dich_nghia": "Cửu Nhị: Trong cơn tan tác chạy nhanh về chỗ dựa vững chắc của mình, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Hoán bôn kỳ cơ, đắc nguyện dã.",
        "luan_giai": "Giữa lúc nguy biến biết tìm về điểm tựa an toàn và đồng minh vững chắc để nương tựa, bảo toàn được lực lượng thoát hiểm.",
        "loi_khuyen": "Nhanh chóng quay về dựa vào những giá trị nền tảng và chỗ dựa tin cậy nhất của bạn để củng cố lại tinh thần.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：渙其躬，無咎。",
        "am_han_viet": "Lục Tam: Hoán kỳ cung, vô cữu.",
        "dich_nghia": "Lục Tam: Quên bỏ thân mình vì đại cuộc chung, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoán kỳ cung, chí tại ngoại dã.",
        "luan_giai": "Gạt bỏ tư lợi cá nhân sang một bên, hy sinh thân mình phụng sự cứu giúp đồng bào trong cơn hoạn nạn, được người đời ngợi ca.",
        "loi_khuyen": "Quên đi những lợi ích vị kỷ nhỏ nhen của cá nhân để chung tay cứu vãn tình thế tập thể.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：渙其群，元吉。渙有丘，匪夷所思。",
        "am_han_viet": "Lục Tứ: Hoán kỳ quần, nguyên cát. Hoán hữu khâu, phỉ di sở tư.",
        "dich_nghia": "Lục Tứ: Phá tan bè phái cục bộ, rất tốt lành. Gom tụ lại thành gò đống to lớn, việc làm phi thường người bình thường không thể nghĩ tới.",
        "tieu_tuong": "Tượng viết: Hoán kỳ quần nguyên cát, quang đại dã.",
        "luan_giai": "Xóa bỏ các nhóm lợi ích nhỏ hẹp cục bộ để quy tụ toàn dân thành một khối đoàn kết vĩ đại như gò cao, công đức rạng rỡ phi thường.",
        "loi_khuyen": "Phá bỏ ranh giới cục bộ bè phái; đoàn kết các nhóm khác biệt lại thành một khối thống nhất vì mục tiêu chung.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：渙汗其大號，渙王居，無咎。",
        "am_han_viet": "Cửu Ngũ: Hoán hãn kỳ đại hào, hoán vương cư, vô cữu.",
        "dich_nghia": "Cửu Ngũ: Ban bố mệnh lệnh lớn như mồ hôi toát ra khắp châu thân không thu lại được, mở kho tàng của vua phát chẩn cứu dân tan tác, không có lỗi.",
        "tieu_tuong": "Tượng viết: Vương cư vô cữu, chính vị dã.",
        "luan_giai": "Ở ngôi chí tôn ban bố đại xá và xuất của cải công khố cứu tế muôn dân trong cơn nguy khốn, lòng dân cảm kích quy phục, giang sơn vững bền.",
        "loi_khuyen": "Quyết đoán ban hành những chính sách ân huệ cứu giúp cộng đồng; hành động hào phóng đúng lúc sẽ thu phục trọn vẹn nhân tâm.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：渙其血，去逖出，無咎。",
        "am_han_viet": "Thượng Cửu: Hoán kỳ huyết, khứ địch xuất, vô cữu.",
        "dich_nghia": "Thượng Cửu: Xua tan nỗi đau đổ máu, lánh xa khỏi hiểm nguy tai họa, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoán kỳ huyết, viễn hại dã.",
        "luan_giai": "Dũng cảm thoát ly khỏi nơi chém giết đổ máu hiểm nguy, cứu vớt được bản thân và người thân thoát khỏi vòng tai họa.",
        "loi_khuyen": "Chủ động tránh xa mọi xung đột bạo lực nguy hiểm; bảo vệ an toàn tính mạng cho mình và người thân.",
        "cat_hung": "Cát"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：用拯馬壯，吉。",
        "am_han_viet": "Sơ Lục: Dụng chứng mã tráng, cát.",
        "dich_nghia": "Sơ Lục: Nhờ có ngựa khỏe mà cứu thoát khỏi hiểm nạn tan tác, tốt lành.",
        "tieu_tuong": "Tượng viết: Sơ lục chi cát, thuận dã.",
        "luan_giai": "Ngay từ đầu cơn biến loạn tan tác đã nhanh chóng tìm được phương tiện và người giúp đỡ mạnh mẽ giải cứu, thoát nạn an toàn.",
        "loi_khuyen": "Hành động mau lẹ tìm kiếm sự tương trợ đắc lực ngay khi mầm mống bất hòa rạn nứt vừa xuất hiện.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：渙奔其机，悔亡。",
        "am_han_viet": "Cửu Nhị: Hoán bôn kỳ cơ, hối vong.",
        "dich_nghia": "Cửu Nhị: Trong cơn tan tác chạy nhanh về chỗ dựa vững chắc của mình, hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Hoán bôn kỳ cơ, đắc nguyện dã.",
        "luan_giai": "Giữa lúc nguy biến biết tìm về điểm tựa an toàn và đồng minh vững chắc để nương tựa, bảo toàn được lực lượng thoát hiểm.",
        "loi_khuyen": "Nhanh chóng quay về dựa vào những giá trị nền tảng và chỗ dựa tin cậy nhất của bạn để củng cố lại tinh thần.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：渙其躬，無咎。",
        "am_han_viet": "Lục Tam: Hoán kỳ cung, vô cữu.",
        "dich_nghia": "Lục Tam: Quên bỏ thân mình vì đại cuộc chung, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoán kỳ cung, chí tại ngoại dã.",
        "luan_giai": "Gạt bỏ tư lợi cá nhân sang một bên, hy sinh thân mình phụng sự cứu giúp đồng bào trong cơn hoạn nạn, được người đời ngợi ca.",
        "loi_khuyen": "Quên đi những lợi ích vị kỷ nhỏ nhen của cá nhân để chung tay cứu vãn tình thế tập thể.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：渙其群，元吉。渙有丘，匪夷所思。",
        "am_han_viet": "Lục Tứ: Hoán kỳ quần, nguyên cát. Hoán hữu khâu, phỉ di sở tư.",
        "dich_nghia": "Lục Tứ: Phá tan bè phái cục bộ, rất tốt lành. Gom tụ lại thành gò đống to lớn, việc làm phi thường người bình thường không thể nghĩ tới.",
        "tieu_tuong": "Tượng viết: Hoán kỳ quần nguyên cát, quang đại dã.",
        "luan_giai": "Xóa bỏ các nhóm lợi ích nhỏ hẹp cục bộ để quy tụ toàn dân thành một khối đoàn kết vĩ đại như gò cao, công đức rạng rỡ phi thường.",
        "loi_khuyen": "Phá bỏ ranh giới cục bộ bè phái; đoàn kết các nhóm khác biệt lại thành một khối thống nhất vì mục tiêu chung.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：渙汗其大號，渙王居，無咎。",
        "am_han_viet": "Cửu Ngũ: Hoán hãn kỳ đại hào, hoán vương cư, vô cữu.",
        "dich_nghia": "Cửu Ngũ: Ban bố mệnh lệnh lớn như mồ hôi toát ra khắp châu thân không thu lại được, mở kho tàng của vua phát chẩn cứu dân tan tác, không có lỗi.",
        "tieu_tuong": "Tượng viết: Vương cư vô cữu, chính vị dã.",
        "luan_giai": "Ở ngôi chí tôn ban bố đại xá và xuất của cải công khố cứu tế muôn dân trong cơn nguy khốn, lòng dân cảm kích quy phục, giang sơn vững bền.",
        "loi_khuyen": "Quyết đoán ban hành những chính sách ân huệ cứu giúp cộng đồng; hành động hào phóng đúng lúc sẽ thu phục trọn vẹn nhân tâm.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：渙其血，去逖出，無咎。",
        "am_han_viet": "Thượng Cửu: Hoán kỳ huyết, khứ địch xuất, vô cữu.",
        "dich_nghia": "Thượng Cửu: Xua tan nỗi đau đổ máu, lánh xa khỏi hiểm nguy tai họa, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hoán kỳ huyết, viễn hại dã.",
        "luan_giai": "Dũng cảm thoát ly khỏi nơi chém giết đổ máu hiểm nguy, cứu vớt được bản thân và người thân thoát khỏi vòng tai họa.",
        "loi_khuyen": "Chủ động tránh xa mọi xung đột bạo lực nguy hiểm; bảo vệ an toàn tính mạng cho mình và người thân.",
        "cat_hung": "Cát"
      }
    ]
  },
  "60": {
    "id": 60,
    "code": "110010",
    "name": "Thủy Trạch Tiết",
    "alias": "Thủy Trạch Tiết",
    "chinese": "節",
    "pinyin": "Jié",
    "short_meaning": "Tiết chế chừng mực như lóng tre đốt trúc, tiết kiệm có mức độ thì vui vẻ lâu bền",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Nhất Thế",
      "the": 1,
      "ung": 4
    },
    "the_pos": 1,
    "ung_pos": 4,
    "hexagram_score": 8.0,
    "score": 8.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "節：亨。苦節不可貞。",
      "am_han_viet": "Tiết: Hanh. Khổ tiết bất khả trinh.",
      "dich_nghia": "Quẻ Tiết: Hanh thông. Tiết chế quá kham khổ cay đắng thì chẳng thể giữ bền lâu được.",
      "thoan_truyen": "Thoán viết: Tiết hanh, cương nhu phân nhi cương đắc trung. Khổ tiết bất khả trinh, kỳ đạo cùng dã. Duyệt dĩ hành hiểm, đương vị dĩ tiết, trung chính dĩ thông. Thiên địa tiết nhi tứ thời thành, tiết dĩ chế độ, bất thương tài, bất hại dân."
    },
    "thuan_tu": "Quẻ Tiết: Hanh thông. Tiết chế quá kham khổ cay đắng thì chẳng thể giữ bền lâu được.",
    "thuan_truyen": "Thoán viết: Tiết hanh, cương nhu phân nhi cương đắc trung. Khổ tiết bất khả trinh, kỳ đạo cùng dã. Duyệt dĩ hành hiểm, đương vị dĩ tiết, trung chính dĩ thông. Thiên địa tiết nhi tứ thời thành, tiết dĩ chế độ, bất thương tài, bất hại dân.",
    "dai_tuong": "Tượng viết: Trạch thượng hữu thủy, Tiết. Quân tử dĩ chế số độ, nghị đức hạnh.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tiết dạy đạo lý tiết chế, giữ gìn chừng mực kỷ cương trong mọi hành vi. Tiết kiệm và kỷ luật phải hợp tình hợp lý, không được hà khắc cay đắng kẻo phản tác dụng.",
      "su_nghiep": "Thiết lập quy chế làm việc rõ ràng, phân bổ ngân sách hợp lý. Tuân thủ nghiêm ngặt các quy định an toàn và tiêu chuẩn chất lượng sản phẩm.",
      "tai_chinh": "Quản lý tài chính chặt chẽ, chi tiêu đúng kế hoạch dự toán. Tiết kiệm thông minh để đầu tư chứ không bủn xỉn kẹt xỉ làm tổn hại quan hệ.",
      "tinh_cam": "Tình cảm cần giữ chừng mực, tôn trọng không gian riêng tư của nhau. Không kiểm soát quá đà làm ngột ngạt mối quan hệ.",
      "thoi_van": "Nước đọng trong đầm có bờ ngăn, vận khí điều hòa ổn định. Bậc quân tử noi theo đó mà định ra thể chế đo lường (chế số độ), bàn định chuẩn mực đức hạnh (nghị đức hạnh)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tiết dạy đạo lý tiết chế, giữ gìn chừng mực kỷ cương trong mọi hành vi. Tiết kiệm và kỷ luật phải hợp tình hợp lý, không được hà khắc cay đắng kẻo phản tác dụng.",
      "su_nghiep": "Thiết lập quy chế làm việc rõ ràng, phân bổ ngân sách hợp lý. Tuân thủ nghiêm ngặt các quy định an toàn và tiêu chuẩn chất lượng sản phẩm.",
      "tai_chinh": "Quản lý tài chính chặt chẽ, chi tiêu đúng kế hoạch dự toán. Tiết kiệm thông minh để đầu tư chứ không bủn xỉn kẹt xỉ làm tổn hại quan hệ.",
      "tinh_cam": "Tình cảm cần giữ chừng mực, tôn trọng không gian riêng tư của nhau. Không kiểm soát quá đà làm ngột ngạt mối quan hệ.",
      "thoi_van": "Nước đọng trong đầm có bờ ngăn, vận khí điều hòa ổn định. Bậc quân tử noi theo đó mà định ra thể chế đo lường (chế số độ), bàn định chuẩn mực đức hạnh (nghị đức hạnh)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：不出戶庭，無咎。",
        "am_han_viet": "Sơ Cửu: Bất xuất hộ đình, vô cữu.",
        "dich_nghia": "Sơ Cửu: Chẳng bước chân ra khỏi sân nhà, không có lỗi.",
        "tieu_tuong": "Tượng viết: Bất xuất hộ đình, tri thông tắc dã.",
        "luan_giai": "Biết thời thế thông tắc chưa thuận nên biết tự tiết chế ở yên trong nhà không manh động, tránh được mọi tai họa thị phi.",
        "loi_khuyen": "Giữ mình kín đáo ở yên tại chỗ, không vội vàng xuất đầu lộ diện khi hoàn cảnh chưa cho phép.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：不出門庭，凶。",
        "am_han_viet": "Cửu Nhị: Bất xuất môn đình, hung.",
        "dich_nghia": "Cửu Nhị: Thời cơ đã mở mà chẳng chịu bước ra khỏi cổng nhà, chuốc lấy hung hại.",
        "tieu_tuong": "Tượng viết: Bất xuất môn đình hung, thất thời cực dã.",
        "luan_giai": "Thời cơ thuận lợi đã đến mà cố chấp giữ khư khư kỷ luật cũ không chịu bước ra hành động, bỏ lỡ cơ hội ngàn vàng ắt chuốc lấy thất bại.",
        "loi_khuyen": "Linh hoạt nắm bắt thời cơ khi cánh cửa cơ hội đã mở ra; không câu nệ quy tắc cũ mà để vuột mất cơ hội.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：不節若，則嗟若，無咎。",
        "am_han_viet": "Lục Tam: Bất tiết nhược, tắc ta nhược, vô cữu.",
        "dich_nghia": "Lục Tam: Chẳng biết tiết chế chừng mực, tất sẽ phải than thở buồn rầu, chẳng trách được ai.",
        "tieu_tuong": "Tượng viết: Bất tiết chi ta, hựu thùy cữu dã.",
        "luan_giai": "Buông thả dục vọng không biết kiềm chế bản thân, để rồi chuốc lấy hậu quả cay đắng ngồi than khóc, lỗi hoàn toàn do chính mình gây ra.",
        "loi_khuyen": "Tự giác rèn luyện tính kỷ luật và kiềm chế ham muốn cá nhân; đừng để đến khi gánh chịu hậu quả mới hối hận than vãn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：安節，亨。",
        "am_han_viet": "Lục Tứ: An tiết, hanh.",
        "dich_nghia": "Lục Tứ: An vui thuận theo sự tiết chế chừng mực, hanh thông.",
        "tieu_tuong": "Tượng viết: An tiết chi hanh, thừa thượng đạo dã.",
        "luan_giai": "Tự giác tuân thủ kỷ luật quy chế một cách vui vẻ tự nhiên, coi sự chừng mực là lối sống an bình nên việc gì cũng hanh thông tốt lành.",
        "loi_khuyen": "Xem kỷ luật và sự tiết chế như nếp sống văn minh an nhiên tự tại; tuân thủ quy tắc sẽ đem lại sự bình an dài lâu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：甘節，吉，往有尚。",
        "am_han_viet": "Cửu Ngũ: Cam tiết, cát, vãng hữu thượng.",
        "dich_nghia": "Cửu Ngũ: Tiết chế ngọt ngào hợp lòng người, tốt lành, tiến đi được khen thưởng quý trọng.",
        "tieu_tuong": "Tượng viết: Cam tiết chi cát, cư vị trung dã.",
        "luan_giai": "Ở ngôi lãnh đạo ban hành chính sách tiết kiệm kỷ cương vừa vặn hợp tình hợp lý, khiến muôn dân vui vẻ hưởng ứng, xã tắc hưng thịnh.",
        "loi_khuyen": "Đề ra các quy định công bằng hợp lý và bản thân phải nêu gương thực hiện trước; sự khéo léo sẽ tạo nên sự đồng thuận cao.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：苦節，貞凶，悔亡。",
        "am_han_viet": "Thượng Lục: Khổ tiết, trinh hung, hối vong.",
        "dich_nghia": "Thượng Lục: Tiết chế quá kham khổ cay đắng hà khắc, giữ đường đó thì hung, biết ăn năn sửa đổi thì hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Khổ tiết trinh hung, kỳ đạo cùng dã.",
        "luan_giai": "Hà khắc bủn xỉn quá mức khiến bản thân và người xung quanh khổ sở cùng cực, đạo cùng bế tắc; nếu biết nới lỏng điều hòa lại thì thoát họa.",
        "loi_khuyen": "Tránh lối sống hà tiện kham khổ cực đoan; mở rộng lòng bao dung và nới lỏng kỷ luật cho phù hợp với hoàn cảnh thực tế.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：不出戶庭，無咎。",
        "am_han_viet": "Sơ Cửu: Bất xuất hộ đình, vô cữu.",
        "dich_nghia": "Sơ Cửu: Chẳng bước chân ra khỏi sân nhà, không có lỗi.",
        "tieu_tuong": "Tượng viết: Bất xuất hộ đình, tri thông tắc dã.",
        "luan_giai": "Biết thời thế thông tắc chưa thuận nên biết tự tiết chế ở yên trong nhà không manh động, tránh được mọi tai họa thị phi.",
        "loi_khuyen": "Giữ mình kín đáo ở yên tại chỗ, không vội vàng xuất đầu lộ diện khi hoàn cảnh chưa cho phép.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：不出門庭，凶。",
        "am_han_viet": "Cửu Nhị: Bất xuất môn đình, hung.",
        "dich_nghia": "Cửu Nhị: Thời cơ đã mở mà chẳng chịu bước ra khỏi cổng nhà, chuốc lấy hung hại.",
        "tieu_tuong": "Tượng viết: Bất xuất môn đình hung, thất thời cực dã.",
        "luan_giai": "Thời cơ thuận lợi đã đến mà cố chấp giữ khư khư kỷ luật cũ không chịu bước ra hành động, bỏ lỡ cơ hội ngàn vàng ắt chuốc lấy thất bại.",
        "loi_khuyen": "Linh hoạt nắm bắt thời cơ khi cánh cửa cơ hội đã mở ra; không câu nệ quy tắc cũ mà để vuột mất cơ hội.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：不節若，則嗟若，無咎。",
        "am_han_viet": "Lục Tam: Bất tiết nhược, tắc ta nhược, vô cữu.",
        "dich_nghia": "Lục Tam: Chẳng biết tiết chế chừng mực, tất sẽ phải than thở buồn rầu, chẳng trách được ai.",
        "tieu_tuong": "Tượng viết: Bất tiết chi ta, hựu thùy cữu dã.",
        "luan_giai": "Buông thả dục vọng không biết kiềm chế bản thân, để rồi chuốc lấy hậu quả cay đắng ngồi than khóc, lỗi hoàn toàn do chính mình gây ra.",
        "loi_khuyen": "Tự giác rèn luyện tính kỷ luật và kiềm chế ham muốn cá nhân; đừng để đến khi gánh chịu hậu quả mới hối hận than vãn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：安節，亨。",
        "am_han_viet": "Lục Tứ: An tiết, hanh.",
        "dich_nghia": "Lục Tứ: An vui thuận theo sự tiết chế chừng mực, hanh thông.",
        "tieu_tuong": "Tượng viết: An tiết chi hanh, thừa thượng đạo dã.",
        "luan_giai": "Tự giác tuân thủ kỷ luật quy chế một cách vui vẻ tự nhiên, coi sự chừng mực là lối sống an bình nên việc gì cũng hanh thông tốt lành.",
        "loi_khuyen": "Xem kỷ luật và sự tiết chế như nếp sống văn minh an nhiên tự tại; tuân thủ quy tắc sẽ đem lại sự bình an dài lâu.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：甘節，吉，往有尚。",
        "am_han_viet": "Cửu Ngũ: Cam tiết, cát, vãng hữu thượng.",
        "dich_nghia": "Cửu Ngũ: Tiết chế ngọt ngào hợp lòng người, tốt lành, tiến đi được khen thưởng quý trọng.",
        "tieu_tuong": "Tượng viết: Cam tiết chi cát, cư vị trung dã.",
        "luan_giai": "Ở ngôi lãnh đạo ban hành chính sách tiết kiệm kỷ cương vừa vặn hợp tình hợp lý, khiến muôn dân vui vẻ hưởng ứng, xã tắc hưng thịnh.",
        "loi_khuyen": "Đề ra các quy định công bằng hợp lý và bản thân phải nêu gương thực hiện trước; sự khéo léo sẽ tạo nên sự đồng thuận cao.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：苦節，貞凶，悔亡。",
        "am_han_viet": "Thượng Lục: Khổ tiết, trinh hung, hối vong.",
        "dich_nghia": "Thượng Lục: Tiết chế quá kham khổ cay đắng hà khắc, giữ đường đó thì hung, biết ăn năn sửa đổi thì hối hận tiêu tan.",
        "tieu_tuong": "Tượng viết: Khổ tiết trinh hung, kỳ đạo cùng dã.",
        "luan_giai": "Hà khắc bủn xỉn quá mức khiến bản thân và người xung quanh khổ sở cùng cực, đạo cùng bế tắc; nếu biết nới lỏng điều hòa lại thì thoát họa.",
        "loi_khuyen": "Tránh lối sống hà tiện kham khổ cực đoan; mở rộng lòng bao dung và nới lỏng kỷ luật cho phù hợp với hoàn cảnh thực tế.",
        "cat_hung": "Bình"
      }
    ]
  },
  "61": {
    "id": 61,
    "code": "110011",
    "name": "Phong Trạch Trung Phu",
    "alias": "Phong Trạch Trung Phu",
    "chinese": "中孚",
    "pinyin": "Zhōng Fú",
    "short_meaning": "Lòng thành tín từ đáy lòng cảm hóa đến loài heo cá, vượt qua sông lớn bình an",
    "upper_trigram": {
      "name": "Tốn",
      "element": "Mộc",
      "nature": "Phong (Gió)",
      "symbol": "☴",
      "lines": [
        0,
        1,
        1
      ]
    },
    "lower_trigram": {
      "name": "Đoài",
      "element": "Kim",
      "nature": "Trạch (Đầm)",
      "symbol": "☱",
      "lines": [
        1,
        1,
        0
      ]
    },
    "palace": {
      "name": "Cấn",
      "element": "Thổ",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 8.9,
    "score": 8.9,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "中孚：豚魚吉，利涉大川，利貞。",
      "am_han_viet": "Trung Phu: Đồn ngư cát, lợi thiệp đại xuyên, lợi trinh.",
      "dich_nghia": "Quẻ Trung Phu: Cảm hóa được cả loài heo cá ngu muội, tốt lành, lợi về việc vượt qua sông lớn, giữ chính bền thì có lợi.",
      "thoan_truyen": "Thoán viết: Trung Phu, nhu tại nội nhi cương đắc trung. Duyệt nhi tốn, phu nãi hóa bang dã. Đồn ngư cát, tín cập đồn ngư dã. Lợi thiệp đại xuyên, thừa mộc chu hư dã. Trung phu dĩ lợi trinh, nãi ứng hồ thiên dã."
    },
    "thuan_tu": "Quẻ Trung Phu: Cảm hóa được cả loài heo cá ngu muội, tốt lành, lợi về việc vượt qua sông lớn, giữ chính bền thì có lợi.",
    "thuan_truyen": "Thoán viết: Trung Phu, nhu tại nội nhi cương đắc trung. Duyệt nhi tốn, phu nãi hóa bang dã. Đồn ngư cát, tín cập đồn ngư dã. Lợi thiệp đại xuyên, thừa mộc chu hư dã. Trung phu dĩ lợi trinh, nãi ứng hồ thiên dã.",
    "dai_tuong": "Tượng viết: Trạch thượng hữu phong, Trung Phu. Quân tử dĩ nghị ngục hoãn tử.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Trung Phu dạy đạo lý thành tín xuất phát từ tâm can trong sáng. Tấm lòng chí thành có sức mạnh cảm hóa muôn loài, biến nguy nan thành bình an.",
      "su_nghiep": "Xây dựng thương hiệu dựa trên sự uy tín và chất lượng trung thực tuyệt đối. Đối tác và khách hàng hết lòng tin cậy, hợp tác lâu dài bền vững.",
      "tai_chinh": "Minh bạch tài chính đem lại niềm tin vững chắc cho nhà đầu tư. Cơ hội huy động vốn thành công dễ dàng nhờ danh tiếng uy tín.",
      "tinh_cam": "Tình yêu chân thành thủy chung sâu sắc, tâm đầu ý hợp không chút nghi kỵ dối lừa. Đôi lứa đồng lòng cùng xây dựng tổ ấm hạnh phúc.",
      "thoi_van": "Gió lướt trên đầm nước hòa vui, vận khí đại cát thành tín. Bậc quân tử noi theo đó mà xét xử ngục tù công minh, tha giảm án chết cho kẻ lầm lỡ (nghị ngục hoãn tử)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Trung Phu dạy đạo lý thành tín xuất phát từ tâm can trong sáng. Tấm lòng chí thành có sức mạnh cảm hóa muôn loài, biến nguy nan thành bình an.",
      "su_nghiep": "Xây dựng thương hiệu dựa trên sự uy tín và chất lượng trung thực tuyệt đối. Đối tác và khách hàng hết lòng tin cậy, hợp tác lâu dài bền vững.",
      "tai_chinh": "Minh bạch tài chính đem lại niềm tin vững chắc cho nhà đầu tư. Cơ hội huy động vốn thành công dễ dàng nhờ danh tiếng uy tín.",
      "tinh_cam": "Tình yêu chân thành thủy chung sâu sắc, tâm đầu ý hợp không chút nghi kỵ dối lừa. Đôi lứa đồng lòng cùng xây dựng tổ ấm hạnh phúc.",
      "thoi_van": "Gió lướt trên đầm nước hòa vui, vận khí đại cát thành tín. Bậc quân tử noi theo đó mà xét xử ngục tù công minh, tha giảm án chết cho kẻ lầm lỡ (nghị ngục hoãn tử)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：虞吉，有它不燕。",
        "am_han_viet": "Sơ Cửu: Ngu cát, hữu tha bất yến.",
        "dich_nghia": "Sơ Cửu: Tự giữ gìn sự thành tín an định từ đầu thì tốt, nếu có toan tính tâm ý khác thì chẳng được yên vui.",
        "tieu_tuong": "Tượng viết: Sơ cửu ngu cát, chí vị biến dã.",
        "luan_giai": "Ngay từ đầu đã giữ tâm chân thành chuyên nhất, không tơ tưởng toan tính mưu lợi ngoài luồng thì tâm an vạn sự cát lành.",
        "loi_khuyen": "Giữ tâm ý trong sáng chuyên nhất từ ban đầu, không phân tâm dao động trước những cám dỗ bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：鳴鶴在陰，其子和之。我有好爵，吾與爾靡之。",
        "am_han_viet": "Cửu Nhị: Minh hạc tại âm, kỳ tử hòa chi. Ngã hữu hảo tước, ngô dữ nhĩ mĩ chi.",
        "dich_nghia": "Cửu Nhị: Chim hạc kêu nơi bóng râm mát mẻ, chim con cất tiếng hòa theo. Ta có chén rượu ngon, ta cùng chia sẻ san sẻ với ngươi.",
        "tieu_tuong": "Tượng viết: Kỳ tử hòa chi, trung tâm nguyện dã.",
        "luan_giai": "Tấm lòng chân thành từ đáy lòng tự nhiên tạo nên sự đồng cảm sâu sắc với tri âm tri kỷ dẫu ở nơi kín đáo, cùng nhau chia ngọt sẻ bùi.",
        "loi_khuyen": "Phát xuất từ lòng chân thành sẽ chạm đến trái tim người khác; sẵn lòng sẻ chia thành quả với bạn đồng hành tri kỷ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：得敵，或鼓或罷，或泣或歌。",
        "am_han_viet": "Lục Tam: Đắc địch, hoặc cổ hoặc bãi, hoặc khấp hoặc ca.",
        "dich_nghia": "Lục Tam: Gặp đối thủ ngang sức, lúc đánh trống hăng hái lúc dừng mệt mỏi, lúc khóc lóc bi thương lúc ca hát vui vẻ.",
        "tieu_tuong": "Tượng viết: Hoặc cổ hoặc bãi, vị bất đương dã.",
        "luan_giai": "Tâm trí bất an dao động, quá phụ thuộc vào thái độ của người khác khiến cảm xúc lúc thăng lúc trầm thất thường, thiếu tự chủ.",
        "loi_khuyen": "Giữ tâm thế vững vàng tự chủ, không để cảm xúc bị thao túng bởi thái độ khen chê của đối phương.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：月幾望，馬匹亡，無咎。",
        "am_han_viet": "Lục Tứ: Nguyệt cơ vọng, mã thất vong, vô cữu.",
        "dich_nghia": "Lục Tứ: Trăng gần đến ngày rằm tròn sáng, đôi ngựa kéo xe mất đi một con chẳng thèm tìm, không có lỗi.",
        "tieu_tuong": "Tượng viết: Mã thất vong, tuyệt loại thượng dã.",
        "luan_giai": "Hướng trọn vẹn niềm tin vào bậc minh quân trên cao, dứt bỏ bè cánh bạn bè cùng trang lứa để toàn tâm phụng sự đại nghiệp, không lỗi lầm.",
        "loi_khuyen": "Tập trung phụng sự mục tiêu cao cả, sẵn sàng cắt bỏ những mối liên kết bè phái cục bộ để giữ lòng trung thành.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚攣如，無咎。",
        "am_han_viet": "Cửu Ngũ: Hữu phu luyến như, vô cữu.",
        "dich_nghia": "Cửu Ngũ: Có lòng thành tín gắn bó keo sơn bền chặt với muôn dân, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hữu phu luyến như, vị chính đương dã.",
        "luan_giai": "Ở ngôi chí tôn lấy lòng thành tín tuyệt đối gắn kết muôn dân lại thành một khối vững như bàn thạch, vạn người đồng lòng phò tá.",
        "loi_khuyen": "Dùng sự chân thành và uy tín để liên kết mọi người; sự gắn kết đồng lòng sẽ đem lại sức mạnh vô địch.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：翰音登于天，貞凶。",
        "am_han_viet": "Thượng Cửu: Hàn âm đăng vu thiên, trinh hung.",
        "dich_nghia": "Thượng Cửu: Tiếng gáy của gà trống muốn bay vút lên tận trời xanh, cố chấp đường ấy thì hung hại.",
        "tieu_tuong": "Tượng viết: Hàn âm đăng vu thiên, hà khả trường dã.",
        "luan_giai": "Lòng thành tín rỗng tuếch chỉ biết khoe khoang huênh hoang ngoài miệng như tiếng gà gáy hão huyền, thiếu thực chất ắt chuốc lấy diệt vong.",
        "loi_khuyen": "Tránh thói khoác lác phô trương những điều không có thực; hành động thiết thực thay vì nói lời sáo rỗng.",
        "cat_hung": "Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：虞吉，有它不燕。",
        "am_han_viet": "Sơ Cửu: Ngu cát, hữu tha bất yến.",
        "dich_nghia": "Sơ Cửu: Tự giữ gìn sự thành tín an định từ đầu thì tốt, nếu có toan tính tâm ý khác thì chẳng được yên vui.",
        "tieu_tuong": "Tượng viết: Sơ cửu ngu cát, chí vị biến dã.",
        "luan_giai": "Ngay từ đầu đã giữ tâm chân thành chuyên nhất, không tơ tưởng toan tính mưu lợi ngoài luồng thì tâm an vạn sự cát lành.",
        "loi_khuyen": "Giữ tâm ý trong sáng chuyên nhất từ ban đầu, không phân tâm dao động trước những cám dỗ bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：鳴鶴在陰，其子和之。我有好爵，吾與爾靡之。",
        "am_han_viet": "Cửu Nhị: Minh hạc tại âm, kỳ tử hòa chi. Ngã hữu hảo tước, ngô dữ nhĩ mĩ chi.",
        "dich_nghia": "Cửu Nhị: Chim hạc kêu nơi bóng râm mát mẻ, chim con cất tiếng hòa theo. Ta có chén rượu ngon, ta cùng chia sẻ san sẻ với ngươi.",
        "tieu_tuong": "Tượng viết: Kỳ tử hòa chi, trung tâm nguyện dã.",
        "luan_giai": "Tấm lòng chân thành từ đáy lòng tự nhiên tạo nên sự đồng cảm sâu sắc với tri âm tri kỷ dẫu ở nơi kín đáo, cùng nhau chia ngọt sẻ bùi.",
        "loi_khuyen": "Phát xuất từ lòng chân thành sẽ chạm đến trái tim người khác; sẵn lòng sẻ chia thành quả với bạn đồng hành tri kỷ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：得敵，或鼓或罷，或泣或歌。",
        "am_han_viet": "Lục Tam: Đắc địch, hoặc cổ hoặc bãi, hoặc khấp hoặc ca.",
        "dich_nghia": "Lục Tam: Gặp đối thủ ngang sức, lúc đánh trống hăng hái lúc dừng mệt mỏi, lúc khóc lóc bi thương lúc ca hát vui vẻ.",
        "tieu_tuong": "Tượng viết: Hoặc cổ hoặc bãi, vị bất đương dã.",
        "luan_giai": "Tâm trí bất an dao động, quá phụ thuộc vào thái độ của người khác khiến cảm xúc lúc thăng lúc trầm thất thường, thiếu tự chủ.",
        "loi_khuyen": "Giữ tâm thế vững vàng tự chủ, không để cảm xúc bị thao túng bởi thái độ khen chê của đối phương.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：月幾望，馬匹亡，無咎。",
        "am_han_viet": "Lục Tứ: Nguyệt cơ vọng, mã thất vong, vô cữu.",
        "dich_nghia": "Lục Tứ: Trăng gần đến ngày rằm tròn sáng, đôi ngựa kéo xe mất đi một con chẳng thèm tìm, không có lỗi.",
        "tieu_tuong": "Tượng viết: Mã thất vong, tuyệt loại thượng dã.",
        "luan_giai": "Hướng trọn vẹn niềm tin vào bậc minh quân trên cao, dứt bỏ bè cánh bạn bè cùng trang lứa để toàn tâm phụng sự đại nghiệp, không lỗi lầm.",
        "loi_khuyen": "Tập trung phụng sự mục tiêu cao cả, sẵn sàng cắt bỏ những mối liên kết bè phái cục bộ để giữ lòng trung thành.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：有孚攣如，無咎。",
        "am_han_viet": "Cửu Ngũ: Hữu phu luyến như, vô cữu.",
        "dich_nghia": "Cửu Ngũ: Có lòng thành tín gắn bó keo sơn bền chặt với muôn dân, không có lỗi.",
        "tieu_tuong": "Tượng viết: Hữu phu luyến như, vị chính đương dã.",
        "luan_giai": "Ở ngôi chí tôn lấy lòng thành tín tuyệt đối gắn kết muôn dân lại thành một khối vững như bàn thạch, vạn người đồng lòng phò tá.",
        "loi_khuyen": "Dùng sự chân thành và uy tín để liên kết mọi người; sự gắn kết đồng lòng sẽ đem lại sức mạnh vô địch.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：翰音登于天，貞凶。",
        "am_han_viet": "Thượng Cửu: Hàn âm đăng vu thiên, trinh hung.",
        "dich_nghia": "Thượng Cửu: Tiếng gáy của gà trống muốn bay vút lên tận trời xanh, cố chấp đường ấy thì hung hại.",
        "tieu_tuong": "Tượng viết: Hàn âm đăng vu thiên, hà khả trường dã.",
        "luan_giai": "Lòng thành tín rỗng tuếch chỉ biết khoe khoang huênh hoang ngoài miệng như tiếng gà gáy hão huyền, thiếu thực chất ắt chuốc lấy diệt vong.",
        "loi_khuyen": "Tránh thói khoác lác phô trương những điều không có thực; hành động thiết thực thay vì nói lời sáo rỗng.",
        "cat_hung": "Hung"
      }
    ]
  },
  "62": {
    "id": 62,
    "code": "001100",
    "name": "Lôi Sơn Tiểu Quá",
    "alias": "Lôi Sơn Tiểu Quá",
    "chinese": "小過",
    "pinyin": "Xiǎo Guò",
    "short_meaning": "Vượt quá mức nhỏ một chút, chỉ nên làm việc nhỏ ở dưới, không nên làm việc lớn ở trên",
    "upper_trigram": {
      "name": "Chấn",
      "element": "Mộc",
      "nature": "Lôi (Sấm)",
      "symbol": "☳",
      "lines": [
        1,
        0,
        0
      ]
    },
    "lower_trigram": {
      "name": "Cấn",
      "element": "Thổ",
      "nature": "Sơn (Núi)",
      "symbol": "☶",
      "lines": [
        0,
        0,
        1
      ]
    },
    "palace": {
      "name": "Đoài",
      "element": "Kim",
      "order_name": "Du Hồn",
      "the": 4,
      "ung": 1
    },
    "the_pos": 4,
    "ung_pos": 1,
    "hexagram_score": 4.1,
    "score": 4.1,
    "cat_hung": "Hung",
    "thoan_tu": {
      "han": "小過：亨，利貞，可小事，不可大事。飛鳥遺之音，不宜上，宜下，大吉。",
      "am_han_viet": "Tiểu Quá: Hanh, lợi trinh, khả tiểu sự, bất khả đại sự. Phi điểu di chi âm, bất nghi thượng, nghi hạ, đại cát.",
      "dich_nghia": "Quẻ Tiểu Quá: Hanh thông, giữ chính bền thì có lợi, có thể làm việc nhỏ, không thể làm việc lớn. Chim bay để lại tiếng kêu, không nên bay lên cao, nên đáp xuống thấp, rất tốt lành.",
      "thoan_truyen": "Thoán viết: Tiểu Quá, tiểu giả quá nhi hanh dã. Quá dĩ lợi trinh, dữ thời hành dã. Nhu đắc trung, thị dĩ tiểu sự cát dã. Cương thất vị nhi bất trung, thị dĩ bất khả đại sự dã. Hữu phi điểu chi tượng yên, phi điểu di chi âm bất nghi thượng nghi hạ đại cát, thượng nghịch hạ thuận dã."
    },
    "thuan_tu": "Quẻ Tiểu Quá: Hanh thông, giữ chính bền thì có lợi, có thể làm việc nhỏ, không thể làm việc lớn. Chim bay để lại tiếng kêu, không nên bay lên cao, nên đáp xuống thấp, rất tốt lành.",
    "thuan_truyen": "Thoán viết: Tiểu Quá, tiểu giả quá nhi hanh dã. Quá dĩ lợi trinh, dữ thời hành dã. Nhu đắc trung, thị dĩ tiểu sự cát dã. Cương thất vị nhi bất trung, thị dĩ bất khả đại sự dã. Hữu phi điểu chi tượng yên, phi điểu di chi âm bất nghi thượng nghi hạ đại cát, thượng nghịch hạ thuận dã.",
    "dai_tuong": "Tượng viết: Sơn thượng hữu lôi, Tiểu Quá. Quân tử dĩ hành quá hồ cung, táng quá hồ ai, dụng quá hồ kiệm.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Tiểu Quá dạy cách xử thế vượt quá mức bình thường một chút về phương diện khiêm cung, cần kiệm và đau xót để bù đắp khuyết điểm của thời cuộc. Chỉ nên làm việc nhỏ vừa sức.",
      "su_nghiep": "Không nên khởi xướng các dự án vĩ mô mạo hiểm. Tập trung giải quyết các công việc chi tiết vi mô, cẩn trọng tỉ mỉ kiểm tra từng con số số liệu.",
      "tai_chinh": "Thắt chặt chi tiêu tối đa, chi tiêu vượt mức bình thường về tiết kiệm. Tránh các khoản vay mượn lớn.",
      "tinh_cam": "Cần nhún nhường nhẫn nhịn hơn bình thường một chút để xoa dịu cái tôi của đối phương. Tránh tranh luận thắng thua trong gia đình.",
      "thoi_van": "Sấm nổ trên đỉnh núi, vận khí chỉ hợp việc nhỏ. Người quân tử hành động hơi quá phần cung kính (quá hồ cung), tang lễ hơi quá phần bi ai (quá hồ ai), chi dùng hơi quá phần tiết kiệm (quá hồ kiệm)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Tiểu Quá dạy cách xử thế vượt quá mức bình thường một chút về phương diện khiêm cung, cần kiệm và đau xót để bù đắp khuyết điểm của thời cuộc. Chỉ nên làm việc nhỏ vừa sức.",
      "su_nghiep": "Không nên khởi xướng các dự án vĩ mô mạo hiểm. Tập trung giải quyết các công việc chi tiết vi mô, cẩn trọng tỉ mỉ kiểm tra từng con số số liệu.",
      "tai_chinh": "Thắt chặt chi tiêu tối đa, chi tiêu vượt mức bình thường về tiết kiệm. Tránh các khoản vay mượn lớn.",
      "tinh_cam": "Cần nhún nhường nhẫn nhịn hơn bình thường một chút để xoa dịu cái tôi của đối phương. Tránh tranh luận thắng thua trong gia đình.",
      "thoi_van": "Sấm nổ trên đỉnh núi, vận khí chỉ hợp việc nhỏ. Người quân tử hành động hơi quá phần cung kính (quá hồ cung), tang lễ hơi quá phần bi ai (quá hồ ai), chi dùng hơi quá phần tiết kiệm (quá hồ kiệm)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：飛鳥以凶。",
        "am_han_viet": "Sơ Lục: Phi điểu dĩ hung.",
        "dich_nghia": "Sơ Lục: Chim non vội vàng cất cánh bay cao, chuốc lấy hung họa.",
        "tieu_tuong": "Tượng viết: Phi điểu dĩ hung, bất khả như hà dã.",
        "luan_giai": "Lông cánh chưa đủ cứng cáp mà đã hăng hái bay vút lên cao, không biết lượng sức mình tất sẽ bị săn bắn hoặc kiệt sức rơi chết.",
        "loi_khuyen": "Biết rõ giới hạn năng lực của mình, chớ nên vội vàng mạo hiểm thử sức với những nhiệm vụ vượt tầm kiểm soát.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：過其祖，遇其妣，不及其君，遇其臣，無咎。",
        "am_han_viet": "Lục Nhị: Quá kỳ tổ, ngộ kỳ tỷ, bất cập kỳ quân, ngộ kỳ thần, vô cữu.",
        "dich_nghia": "Lục Nhị: Vượt qua ông nội mà gặp bà nội, chẳng với tới được đấng quân vương mà gặp được bề tôi phụng sự, không có lỗi.",
        "tieu_tuong": "Tượng viết: Bất cập kỳ quân, thần bất khả quá dã.",
        "luan_giai": "Biết giữ chừng mực nhu thuận, không dám mạo phạm người có vị thế quá cao mà tìm sự nâng đỡ từ người gần gũi vừa sức, an toàn vô tội.",
        "loi_khuyen": "Tìm kiếm sự hỗ trợ từ cấp quản lý trực tiếp phù hợp thay vì nhảy cóc tiếp cận cấp lãnh đạo cao nhất.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：弗過防之，從或戕之，凶。",
        "am_han_viet": "Cửu Tam: Phất quá phòng chi, tòng hoặc tường chi, hung.",
        "dich_nghia": "Cửu Tam: Chẳng biết cẩn trọng đề phòng quá mức bình thường, kẻ theo sau có thể ám hại đâm sau lưng, hung hại.",
        "tieu_tuong": "Tượng viết: Tòng hoặc tường chi, hung như hà dã.",
        "luan_giai": "Chủ quan mất cảnh giác không phòng bị nghiêm ngặt, để cho kẻ tiểu nhân âm mưu tập kích hãm hại sau lưng, nguy khốn khôn cùng.",
        "loi_khuyen": "Nâng cao tinh thần cảnh giác vượt mức bình thường để phòng ngừa rủi ro bị đối thủ ám hại sau lưng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：無咎，弗過遇之，往厲必戒，勿用永貞。",
        "am_han_viet": "Cửu Tứ: Vô cữu, phất quá ngộ chi, vãng lệ tất giới, vật dụng vĩnh trinh.",
        "dich_nghia": "Cửu Tứ: Không có lỗi, chẳng vượt quá mà khéo léo hòa hợp với hoàn cảnh, tiến đi thì nguy phải răn đe cảnh giác, chớ giữ mãi đường cứng nhắc.",
        "tieu_tuong": "Tượng viết: Phất quá ngộ chi, vị bất đương dã. Vãng lệ tất giới, chung bất khả trường dã.",
        "luan_giai": "Cương nhu đúng lúc, không hành động thái quá mà tùy cơ ứng biến khéo léo, luôn cảnh giác tự răn mình thì tránh được tai họa.",
        "loi_khuyen": "Linh hoạt mềm dẻo thích ứng với tình hình, không cố chấp hành động khi nguy cơ đang rình rập.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：密雲不雨，自我西郊，公弋取彼在穴。",
        "am_han_viet": "Lục Ngũ: Mật vân bất vũ, tự ngã tây giao, công dặc thủ bỉ tại huyệt.",
        "dich_nghia": "Lục Ngũ: Mây đen dày đặc mà chẳng mưa, từ góc tây thành kéo đến, bậc quan công bắn tên lấy con mồi đang ẩn trong hang.",
        "tieu_tuong": "Tượng viết: Mật vân bất vũ, dĩ thượng cao dã.",
        "luan_giai": "Ở ngôi vị cao nhưng lực lượng âm nhu chưa đủ để ban mưa nhuần gội khắp thiên hạ; cần tìm kiếm hiền tài ẩn dật nơi hang sâu giúp sức.",
        "loi_khuyen": "Kiên trì tìm kiếm và trọng dụng những nhân tài ẩn dật để bù đắp năng lực cho tổ chức.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：弗遇過之，飛鳥離之，凶，是謂災眚。",
        "am_han_viet": "Thượng Lục: Phất ngộ quá chi, phi điểu ly chi, hung, thị vị tai sảnh.",
        "dich_nghia": "Thượng Lục: Chẳng biết hòa hợp mà hành động vượt quá mức tột cùng, như chim bay sa vào lưới săn, hung hại, đó gọi là tự chuốc lấy tai họa.",
        "tieu_tuong": "Tượng viết: Phất ngộ quá chi, dĩ kháng dã.",
        "luan_giai": "Đã ở vị thế nguy hiểm mà tính tình kiêu ngạo hành động thái quá mù quáng, như chim bay sa chân vào bẫy lưới, tự rước lấy diệt vong.",
        "loi_khuyen": "Dừng ngay những hành vi ngạo mạn thái quá; biết điểm dừng để cứu lấy bản thân trước khi quá muộn.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：飛鳥以凶。",
        "am_han_viet": "Sơ Lục: Phi điểu dĩ hung.",
        "dich_nghia": "Sơ Lục: Chim non vội vàng cất cánh bay cao, chuốc lấy hung họa.",
        "tieu_tuong": "Tượng viết: Phi điểu dĩ hung, bất khả như hà dã.",
        "luan_giai": "Lông cánh chưa đủ cứng cáp mà đã hăng hái bay vút lên cao, không biết lượng sức mình tất sẽ bị săn bắn hoặc kiệt sức rơi chết.",
        "loi_khuyen": "Biết rõ giới hạn năng lực của mình, chớ nên vội vàng mạo hiểm thử sức với những nhiệm vụ vượt tầm kiểm soát.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：過其祖，遇其妣，不及其君，遇其臣，無咎。",
        "am_han_viet": "Lục Nhị: Quá kỳ tổ, ngộ kỳ tỷ, bất cập kỳ quân, ngộ kỳ thần, vô cữu.",
        "dich_nghia": "Lục Nhị: Vượt qua ông nội mà gặp bà nội, chẳng với tới được đấng quân vương mà gặp được bề tôi phụng sự, không có lỗi.",
        "tieu_tuong": "Tượng viết: Bất cập kỳ quân, thần bất khả quá dã.",
        "luan_giai": "Biết giữ chừng mực nhu thuận, không dám mạo phạm người có vị thế quá cao mà tìm sự nâng đỡ từ người gần gũi vừa sức, an toàn vô tội.",
        "loi_khuyen": "Tìm kiếm sự hỗ trợ từ cấp quản lý trực tiếp phù hợp thay vì nhảy cóc tiếp cận cấp lãnh đạo cao nhất.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：弗過防之，從或戕之，凶。",
        "am_han_viet": "Cửu Tam: Phất quá phòng chi, tòng hoặc tường chi, hung.",
        "dich_nghia": "Cửu Tam: Chẳng biết cẩn trọng đề phòng quá mức bình thường, kẻ theo sau có thể ám hại đâm sau lưng, hung hại.",
        "tieu_tuong": "Tượng viết: Tòng hoặc tường chi, hung như hà dã.",
        "luan_giai": "Chủ quan mất cảnh giác không phòng bị nghiêm ngặt, để cho kẻ tiểu nhân âm mưu tập kích hãm hại sau lưng, nguy khốn khôn cùng.",
        "loi_khuyen": "Nâng cao tinh thần cảnh giác vượt mức bình thường để phòng ngừa rủi ro bị đối thủ ám hại sau lưng.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：無咎，弗過遇之，往厲必戒，勿用永貞。",
        "am_han_viet": "Cửu Tứ: Vô cữu, phất quá ngộ chi, vãng lệ tất giới, vật dụng vĩnh trinh.",
        "dich_nghia": "Cửu Tứ: Không có lỗi, chẳng vượt quá mà khéo léo hòa hợp với hoàn cảnh, tiến đi thì nguy phải răn đe cảnh giác, chớ giữ mãi đường cứng nhắc.",
        "tieu_tuong": "Tượng viết: Phất quá ngộ chi, vị bất đương dã. Vãng lệ tất giới, chung bất khả trường dã.",
        "luan_giai": "Cương nhu đúng lúc, không hành động thái quá mà tùy cơ ứng biến khéo léo, luôn cảnh giác tự răn mình thì tránh được tai họa.",
        "loi_khuyen": "Linh hoạt mềm dẻo thích ứng với tình hình, không cố chấp hành động khi nguy cơ đang rình rập.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：密雲不雨，自我西郊，公弋取彼在穴。",
        "am_han_viet": "Lục Ngũ: Mật vân bất vũ, tự ngã tây giao, công dặc thủ bỉ tại huyệt.",
        "dich_nghia": "Lục Ngũ: Mây đen dày đặc mà chẳng mưa, từ góc tây thành kéo đến, bậc quan công bắn tên lấy con mồi đang ẩn trong hang.",
        "tieu_tuong": "Tượng viết: Mật vân bất vũ, dĩ thượng cao dã.",
        "luan_giai": "Ở ngôi vị cao nhưng lực lượng âm nhu chưa đủ để ban mưa nhuần gội khắp thiên hạ; cần tìm kiếm hiền tài ẩn dật nơi hang sâu giúp sức.",
        "loi_khuyen": "Kiên trì tìm kiếm và trọng dụng những nhân tài ẩn dật để bù đắp năng lực cho tổ chức.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：弗遇過之，飛鳥離之，凶，是謂災眚。",
        "am_han_viet": "Thượng Lục: Phất ngộ quá chi, phi điểu ly chi, hung, thị vị tai sảnh.",
        "dich_nghia": "Thượng Lục: Chẳng biết hòa hợp mà hành động vượt quá mức tột cùng, như chim bay sa vào lưới săn, hung hại, đó gọi là tự chuốc lấy tai họa.",
        "tieu_tuong": "Tượng viết: Phất ngộ quá chi, dĩ kháng dã.",
        "luan_giai": "Đã ở vị thế nguy hiểm mà tính tình kiêu ngạo hành động thái quá mù quáng, như chim bay sa chân vào bẫy lưới, tự rước lấy diệt vong.",
        "loi_khuyen": "Dừng ngay những hành vi ngạo mạn thái quá; biết điểm dừng để cứu lấy bản thân trước khi quá muộn.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "63": {
    "id": 63,
    "code": "101010",
    "name": "Thủy Hỏa Ký Tế",
    "alias": "Thủy Hỏa Ký Tế",
    "chinese": "既濟",
    "pinyin": "Jì Jì",
    "short_meaning": "Việc đã hoàn tất chu toàn, trật tự âm dương toàn vẹn, lo phòng thoái hóa về sau",
    "upper_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "lower_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "palace": {
      "name": "Khảm",
      "element": "Thủy",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 8.0,
    "score": 8.0,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "既濟：亨小，利貞，初吉終亂。",
      "am_han_viet": "Ký Tế: Hanh tiểu, lợi trinh, sơ cát chung loạn.",
      "dich_nghia": "Quẻ Ký Tế: Hanh thông việc nhỏ, giữ chính bền thì có lợi, ban đầu tốt lành sau cùng hỗn loạn.",
      "thoan_truyen": "Thoán viết: Ký Tế hanh, tiểu giả hanh dã. Lợi trinh, cương nhu chính nhi vị đương dã. Sơ cát, nhu đắc trung dã. Chung chỉ tắc loạn, kỳ đạo cùng dã."
    },
    "thuan_tu": "Quẻ Ký Tế: Hanh thông việc nhỏ, giữ chính bền thì có lợi, ban đầu tốt lành sau cùng hỗn loạn.",
    "thuan_truyen": "Thoán viết: Ký Tế hanh, tiểu giả hanh dã. Lợi trinh, cương nhu chính nhi vị đương dã. Sơ cát, nhu đắc trung dã. Chung chỉ tắc loạn, kỳ đạo cùng dã.",
    "dai_tuong": "Tượng viết: Thủy tại hỏa thượng, Ký Tế. Quân tử dĩ tư hoạn nhi dự phòng chi.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Ký Tế là lúc mọi sự đã hoàn thành trọn vẹn, trật tự âm dương đắc vị hoàn hảo. Khi mọi thứ đã hoàn tất thì mầm mống suy thoái bắt đầu nảy sinh, cần lo nghĩ đến hoạn nạn mà dự phòng từ sớm.",
      "su_nghiep": "Dự án đã cán đích thành công mỹ mãn. Không được ngủ quên trên chiến thắng, phải lập tức rà soát quy trình củng cố chất lượng duy trì phong độ.",
      "tai_chinh": "Tài chính đạt mục tiêu lợi nhuận đề ra. Cần cẩn trọng bảo toàn vốn liếng, không nên mạo hiểm mở rộng phiêu lưu sang lĩnh vực mới.",
      "tinh_cam": "Tình cảm hôn nhân hòa hợp viên mãn. Cần chủ động làm mới đời sống gia đình, tránh để sự nhàm chán thói quen làm nguội lạnh ngọn lửa yêu thương.",
      "thoi_van": "Nước đun sôi trên lửa, công việc đã xong xuôi. Bậc quân tử noi theo đó mà suy nghĩ đến mầm mống hoạn nạn để lo phòng bị trước (tư hoạn nhi dự phòng chi)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Ký Tế là lúc mọi sự đã hoàn thành trọn vẹn, trật tự âm dương đắc vị hoàn hảo. Khi mọi thứ đã hoàn tất thì mầm mống suy thoái bắt đầu nảy sinh, cần lo nghĩ đến hoạn nạn mà dự phòng từ sớm.",
      "su_nghiep": "Dự án đã cán đích thành công mỹ mãn. Không được ngủ quên trên chiến thắng, phải lập tức rà soát quy trình củng cố chất lượng duy trì phong độ.",
      "tai_chinh": "Tài chính đạt mục tiêu lợi nhuận đề ra. Cần cẩn trọng bảo toàn vốn liếng, không nên mạo hiểm mở rộng phiêu lưu sang lĩnh vực mới.",
      "tinh_cam": "Tình cảm hôn nhân hòa hợp viên mãn. Cần chủ động làm mới đời sống gia đình, tránh để sự nhàm chán thói quen làm nguội lạnh ngọn lửa yêu thương.",
      "thoi_van": "Nước đun sôi trên lửa, công việc đã xong xuôi. Bậc quân tử noi theo đó mà suy nghĩ đến mầm mống hoạn nạn để lo phòng bị trước (tư hoạn nhi dự phòng chi)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：曳其輪，濡其尾，無咎。",
        "am_han_viet": "Sơ Cửu: Duệ kỳ luân, nhu kỳ vĩ, vô cữu.",
        "dich_nghia": "Sơ Cửu: Hãm kéo bánh xe lại, ướt cái đuôi khi qua sông, không có lỗi.",
        "tieu_tuong": "Tượng viết: Duệ kỳ luân, nghĩa vô cữu dã.",
        "luan_giai": "Biết hãm phanh kéo bánh xe chậm lại không lao nhanh qua sông, dù có ướt đuôi chút đỉnh nhưng cẩn trọng phanh kịp thời nên không xảy ra tai nạn.",
        "loi_khuyen": "Chủ động hãm phanh tốc độ tiến trình công việc, kiểm tra cẩn thận từng chi tiết để bảo đảm an toàn tuyệt đối.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：婦喪其茀，勿逐，七日得。",
        "am_han_viet": "Lục Nhị: Phụ táng kỳ phất, vật trục, thất nhật đắc.",
        "dich_nghia": "Lục Nhị: Người đàn bà làm mất bức màn che xe của mình, chớ đuổi theo tìm kiếm, bảy ngày sẽ tự lấy lại được.",
        "tieu_tuong": "Tượng viết: Thất nhật đắc, dĩ trung đạo dã.",
        "luan_giai": "Giữ vững đức trung chính nhu thuận, mất mát đồ vật phòng thân chớ nóng vội tìm kiếm tranh giành; cứ giữ đạo trung thì của cải sẽ tự hoàn về.",
        "loi_khuyen": "Bình tĩnh trước những mất mát nhỏ nhặt nhất thời; giữ vững sự chính trực thì vận may sẽ tự nhiên quay trở lại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：高宗伐鬼方，三年克之，小人勿用。",
        "am_han_viet": "Cửu Tam: Cao Tông phạt Quỷ Phương, tam tuế khắc chi, tiểu nhân vật dụng.",
        "dich_nghia": "Cửu Tam: Vua Cao Tông nhà Ân đánh dẹp nước Quỷ Phương, ba năm gian nan mới thắng được, kẻ tiểu nhân chớ nên dùng.",
        "tieu_tuong": "Tượng viết: Tam tuế khắc chi, bái dã.",
        "luan_giai": "Lập nên công trạng to lớn dẹp tan giặc dữ sau muôn vàn gian nan tiêu hao sức lực; chớ vì ham công mà dùng kẻ tiểu nhân kẻo làm hỏng đại nghiệp.",
        "loi_khuyen": "Thận trọng trong việc dùng người sau chiến thắng; tuyệt đối không giao quyền lực cho kẻ tiểu nhân tư lợi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：繻有衣袽，終日戒。",
        "am_han_viet": "Lục Tứ: Nhu hữu y như, chung nhật giới.",
        "dich_nghia": "Lục Tứ: Thuyền qua sông chuẩn bị sẵn giẻ rách nhét chỗ rò rỉ nước, suốt ngày nơm nớp đề phòng cảnh giác.",
        "tieu_tuong": "Tượng viết: Chung nhật giới, hữu sở nghi dã.",
        "luan_giai": "Ở vị trí then chốt luôn chuẩn bị sẵn sàng các phương án khắc phục sự cố rò rỉ bất ngờ, luôn duy trì tinh thần cảnh giác cao độ suốt ngày.",
        "loi_khuyen": "Luôn chuẩn bị sẵn các giải pháp xử lý khủng hoảng dự phòng, không bao giờ lơ là mất cảnh giác.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：東鄰殺牛，不如西鄰之禴祭，實受其福。",
        "am_han_viet": "Cửu Ngũ: Đông lân sát ngưu, bất như tây lân chi dược tế, thực thụ kỳ phúc.",
        "dich_nghia": "Cửu Ngũ: Nhà láng giềng phía đông mổ bò tế lễ linh đình hình thức, chẳng bằng nhà láng giềng phía tây dâng lễ tế mỏng đơn sơ mà có lòng thành kính, thực sự nhận được phúc lành thần ban.",
        "tieu_tuong": "Tượng viết: Đông lân sát ngưu, bất như tây lân chi thời dã. Thực thụ kỳ phúc, cát đại lai dã.",
        "luan_giai": "Coi trọng tấm lòng chân thành thực chất hơn là mâm cao cỗ đầy phô trương hình thức giả tạo; lòng thành kính sẽ nhận được đại phúc trời ban.",
        "loi_khuyen": "Tập trung vào giá trị thực chất và lòng chân thành trong mọi việc, không lãng phí tiền của vào hình thức phô trương bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：濡其首，厲。",
        "am_han_viet": "Thượng Lục: Nhu kỳ thủ, lệ.",
        "dich_nghia": "Thượng Lục: Qua sông mà để ngập nước ướt cả đầu, nguy hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Nhu kỳ thủ lệ, hà khả cửu dã.",
        "luan_giai": "Đã qua sông xong xuôi mà còn ham hố tiến sâu để nước dâng ngập đầu, say sưa thắng lợi quên hiểm nguy ắt bị chìm đắm diệt vong.",
        "loi_khuyen": "Dừng lại ngay lập tức khi công việc đã hoàn thành trọn vẹn; không tham lam dấn sâu kẻo bị nhấn chìm trong tai họa.",
        "cat_hung": "Đại Hung"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Cửu",
        "yin_yang": 1,
        "han": "初九：曳其輪，濡其尾，無咎。",
        "am_han_viet": "Sơ Cửu: Duệ kỳ luân, nhu kỳ vĩ, vô cữu.",
        "dich_nghia": "Sơ Cửu: Hãm kéo bánh xe lại, ướt cái đuôi khi qua sông, không có lỗi.",
        "tieu_tuong": "Tượng viết: Duệ kỳ luân, nghĩa vô cữu dã.",
        "luan_giai": "Biết hãm phanh kéo bánh xe chậm lại không lao nhanh qua sông, dù có ướt đuôi chút đỉnh nhưng cẩn trọng phanh kịp thời nên không xảy ra tai nạn.",
        "loi_khuyen": "Chủ động hãm phanh tốc độ tiến trình công việc, kiểm tra cẩn thận từng chi tiết để bảo đảm an toàn tuyệt đối.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 2,
        "line_name": "Lục Nhị",
        "yin_yang": 0,
        "han": "六二：婦喪其茀，勿逐，七日得。",
        "am_han_viet": "Lục Nhị: Phụ táng kỳ phất, vật trục, thất nhật đắc.",
        "dich_nghia": "Lục Nhị: Người đàn bà làm mất bức màn che xe của mình, chớ đuổi theo tìm kiếm, bảy ngày sẽ tự lấy lại được.",
        "tieu_tuong": "Tượng viết: Thất nhật đắc, dĩ trung đạo dã.",
        "luan_giai": "Giữ vững đức trung chính nhu thuận, mất mát đồ vật phòng thân chớ nóng vội tìm kiếm tranh giành; cứ giữ đạo trung thì của cải sẽ tự hoàn về.",
        "loi_khuyen": "Bình tĩnh trước những mất mát nhỏ nhặt nhất thời; giữ vững sự chính trực thì vận may sẽ tự nhiên quay trở lại.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Cửu Tam",
        "yin_yang": 1,
        "han": "九三：高宗伐鬼方，三年克之，小人勿用。",
        "am_han_viet": "Cửu Tam: Cao Tông phạt Quỷ Phương, tam tuế khắc chi, tiểu nhân vật dụng.",
        "dich_nghia": "Cửu Tam: Vua Cao Tông nhà Ân đánh dẹp nước Quỷ Phương, ba năm gian nan mới thắng được, kẻ tiểu nhân chớ nên dùng.",
        "tieu_tuong": "Tượng viết: Tam tuế khắc chi, bái dã.",
        "luan_giai": "Lập nên công trạng to lớn dẹp tan giặc dữ sau muôn vàn gian nan tiêu hao sức lực; chớ vì ham công mà dùng kẻ tiểu nhân kẻo làm hỏng đại nghiệp.",
        "loi_khuyen": "Thận trọng trong việc dùng người sau chiến thắng; tuyệt đối không giao quyền lực cho kẻ tiểu nhân tư lợi.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 4,
        "line_name": "Lục Tứ",
        "yin_yang": 0,
        "han": "六四：繻有衣袽，終日戒。",
        "am_han_viet": "Lục Tứ: Nhu hữu y như, chung nhật giới.",
        "dich_nghia": "Lục Tứ: Thuyền qua sông chuẩn bị sẵn giẻ rách nhét chỗ rò rỉ nước, suốt ngày nơm nớp đề phòng cảnh giác.",
        "tieu_tuong": "Tượng viết: Chung nhật giới, hữu sở nghi dã.",
        "luan_giai": "Ở vị trí then chốt luôn chuẩn bị sẵn sàng các phương án khắc phục sự cố rò rỉ bất ngờ, luôn duy trì tinh thần cảnh giác cao độ suốt ngày.",
        "loi_khuyen": "Luôn chuẩn bị sẵn các giải pháp xử lý khủng hoảng dự phòng, không bao giờ lơ là mất cảnh giác.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 5,
        "line_name": "Cửu Ngũ",
        "yin_yang": 1,
        "han": "九五：東鄰殺牛，不如西鄰之禴祭，實受其福。",
        "am_han_viet": "Cửu Ngũ: Đông lân sát ngưu, bất như tây lân chi dược tế, thực thụ kỳ phúc.",
        "dich_nghia": "Cửu Ngũ: Nhà láng giềng phía đông mổ bò tế lễ linh đình hình thức, chẳng bằng nhà láng giềng phía tây dâng lễ tế mỏng đơn sơ mà có lòng thành kính, thực sự nhận được phúc lành thần ban.",
        "tieu_tuong": "Tượng viết: Đông lân sát ngưu, bất như tây lân chi thời dã. Thực thụ kỳ phúc, cát đại lai dã.",
        "luan_giai": "Coi trọng tấm lòng chân thành thực chất hơn là mâm cao cỗ đầy phô trương hình thức giả tạo; lòng thành kính sẽ nhận được đại phúc trời ban.",
        "loi_khuyen": "Tập trung vào giá trị thực chất và lòng chân thành trong mọi việc, không lãng phí tiền của vào hình thức phô trương bên ngoài.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Lục",
        "yin_yang": 0,
        "han": "上六：濡其首，厲。",
        "am_han_viet": "Thượng Lục: Nhu kỳ thủ, lệ.",
        "dich_nghia": "Thượng Lục: Qua sông mà để ngập nước ướt cả đầu, nguy hiểm khôn cùng.",
        "tieu_tuong": "Tượng viết: Nhu kỳ thủ lệ, hà khả cửu dã.",
        "luan_giai": "Đã qua sông xong xuôi mà còn ham hố tiến sâu để nước dâng ngập đầu, say sưa thắng lợi quên hiểm nguy ắt bị chìm đắm diệt vong.",
        "loi_khuyen": "Dừng lại ngay lập tức khi công việc đã hoàn thành trọn vẹn; không tham lam dấn sâu kẻo bị nhấn chìm trong tai họa.",
        "cat_hung": "Đại Hung"
      }
    ]
  },
  "64": {
    "id": 64,
    "code": "010101",
    "name": "Hỏa Thủy Vị Tế",
    "alias": "Hỏa Thủy Vị Tế",
    "chinese": "未濟",
    "pinyin": "Wèi Jì",
    "short_meaning": "Việc chưa hoàn tất, vòng luân hồi vô tận mở ra khởi đầu mới đầy hy vọng",
    "upper_trigram": {
      "name": "Ly",
      "element": "Hỏa",
      "nature": "Hỏa (Lửa)",
      "symbol": "☲",
      "lines": [
        1,
        0,
        1
      ]
    },
    "lower_trigram": {
      "name": "Khảm",
      "element": "Thủy",
      "nature": "Thủy (Nước)",
      "symbol": "☵",
      "lines": [
        0,
        1,
        0
      ]
    },
    "palace": {
      "name": "Ly",
      "element": "Hỏa",
      "order_name": "Tam Thế",
      "the": 3,
      "ung": 6
    },
    "the_pos": 3,
    "ung_pos": 6,
    "hexagram_score": 7.9,
    "score": 7.9,
    "cat_hung": "Cát",
    "thoan_tu": {
      "han": "未濟：亨，小狐汔濟，濡其尾，無攸利。",
      "am_han_viet": "Vị Tế: Hanh, tiểu hồ hất tế, nhu kỳ vĩ, vô du lợi.",
      "dich_nghia": "Quẻ Vị Tế: Hanh thông, con cáo nhỏ gần sang được bờ bên kia, lại để ướt cái đuôi, chẳng có gì lợi.",
      "thoan_truyen": "Thoán viết: Vị Tế hanh, nhu đắc trung dã. Tiểu hồ hất tế, vị xuất trung dã. Nhu kỳ vĩ vô du lợi, bất tục chung dã. Tuy bất đương vị, cương nhu ứng dã."
    },
    "thuan_tu": "Quẻ Vị Tế: Hanh thông, con cáo nhỏ gần sang được bờ bên kia, lại để ướt cái đuôi, chẳng có gì lợi.",
    "thuan_truyen": "Thoán viết: Vị Tế hanh, nhu đắc trung dã. Tiểu hồ hất tế, vị xuất trung dã. Nhu kỳ vĩ vô du lợi, bất tục chung dã. Tuy bất đương vị, cương nhu ứng dã.",
    "dai_tuong": "Tượng viết: Hỏa tại thủy thượng, Vị Tế. Quân tử dĩ thận biện vật cư phương.",
    "ung_dung": {
      "tong_quat": "Thời vận quẻ Vị Tế là quẻ cuối cùng trong Kinh Dịch nhưng không phải là kết thúc mà là khởi đầu của chu kỳ mới bất tận. Mọi sự chưa xong xuôi đòi hỏi sự cẩn trọng nỗ lực liên tục không ngừng nghỉ.",
      "su_nghiep": "Khởi động dự án mới hoặc giai đoạn phát triển tiếp theo. Cẩn trọng từng bước đi đến phút chót, tránh chủ quan khinh suất làm hỏng việc ở giai đoạn cuối.",
      "tai_chinh": "Tái cơ cấu nguồn vốn chuẩn bị cho chu kỳ đầu tư mới. Duy trì tính thanh khoản cao và kiểm soát chặt chẽ chi phí vận hành.",
      "tinh_cam": "Tình cảm bước sang một trang mới với nhiều trải nghiệm thú vị. Cần sự kiên nhẫn thấu hiểu và cùng nhau xây dựng tương lai lâu dài.",
      "thoi_van": "Lửa ở trên nước bốc lên, vận khí vận động biến chuyển không ngừng. Bậc quân tử noi theo đó mà thận trọng phân biệt rõ tính chất vạn vật, xếp đặt từng việc vào đúng vị trí phương hướng (thận biện vật cư phương)."
    },
    "ung_dung_thuc_te": {
      "tong_quat": "Thời vận quẻ Vị Tế là quẻ cuối cùng trong Kinh Dịch nhưng không phải là kết thúc mà là khởi đầu của chu kỳ mới bất tận. Mọi sự chưa xong xuôi đòi hỏi sự cẩn trọng nỗ lực liên tục không ngừng nghỉ.",
      "su_nghiep": "Khởi động dự án mới hoặc giai đoạn phát triển tiếp theo. Cẩn trọng từng bước đi đến phút chót, tránh chủ quan khinh suất làm hỏng việc ở giai đoạn cuối.",
      "tai_chinh": "Tái cơ cấu nguồn vốn chuẩn bị cho chu kỳ đầu tư mới. Duy trì tính thanh khoản cao và kiểm soát chặt chẽ chi phí vận hành.",
      "tinh_cam": "Tình cảm bước sang một trang mới với nhiều trải nghiệm thú vị. Cần sự kiên nhẫn thấu hiểu và cùng nhau xây dựng tương lai lâu dài.",
      "thoi_van": "Lửa ở trên nước bốc lên, vận khí vận động biến chuyển không ngừng. Bậc quân tử noi theo đó mà thận trọng phân biệt rõ tính chất vạn vật, xếp đặt từng việc vào đúng vị trí phương hướng (thận biện vật cư phương)."
    },
    "lines": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：濡其尾，吝。",
        "am_han_viet": "Sơ Lục: Nhu kỳ vĩ, lận.",
        "dich_nghia": "Sơ Lục: Mới qua sông mà đã để ướt cái đuôi, đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Nhu kỳ vĩ, diệc bất tri cực dã.",
        "luan_giai": "Năng lực còn non yếu mà đã nóng vội muốn sang sông lập tức, chuốc lấy thất bại bẽ bàng ngay từ bước đầu.",
        "loi_khuyen": "Chớ vội vàng manh động khi chuẩn bị chưa chu toàn; kiên nhẫn tích lũy kinh nghiệm nơi an toàn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：曳其輪，貞吉。",
        "am_han_viet": "Cửu Nhị: Duệ kỳ luân, trinh cát.",
        "dich_nghia": "Cửu Nhị: Hãm kéo bánh xe lại giữ vững tốc độ, giữ chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, trung dĩ hành chính dã.",
        "luan_giai": "Biết kiềm chế tốc độ, dùng sức mạnh hãm phanh cỗ xe điềm tĩnh tiến bước theo đường trung đạo, bảo đảm thành công vững chắc.",
        "loi_khuyen": "Kiểm soát tốc độ thực hiện dự án; điềm tĩnh và chắc chắn trong từng quyết định quan trọng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：未濟，征凶，利涉大川。",
        "am_han_viet": "Lục Tam: Vị tế, chinh hung, lợi thiệp đại xuyên.",
        "dich_nghia": "Lục Tam: Việc chưa xong xuôi, vội tiến thì hung, nhưng nếu biết tìm thuyền bè trợ lực vượt sông lớn thì có lợi.",
        "tieu_tuong": "Tượng viết: Vị tế chinh hung, vị bất đương dã.",
        "luan_giai": "Tự mình tiến lên một cách bồng bột thì hung họa; phải biết tìm kiếm sự trợ giúp từ những phương tiện và đồng sự đắc lực mới qua được sông lớn.",
        "loi_khuyen": "Tìm kiếm sự hỗ trợ chuyên nghiệp và phương tiện đắc lực trước khi dấn thân vào những thử thách lớn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉，悔亡，震用伐鬼方，三年有賞于大國。",
        "am_han_viet": "Cửu Tứ: Trinh cát, hối vong, chấn dụng phạt Quỷ Phương, tam tuế hữu thưởng vu đại quốc.",
        "dich_nghia": "Cửu Tứ: Giữ chính bền thì tốt lành, hối hận tiêu tan, chấn khởi uy phong đánh dẹp giặc Quỷ Phương, ba năm trường kỳ gian khổ được ban thưởng đất nước to lớn.",
        "tieu_tuong": "Tượng viết: Trinh cát hối vong, chí hành dã.",
        "luan_giai": "Bền bỉ kiên trì vượt qua muôn vàn gian nan thử thách suốt ba năm trường kỳ, cuối cùng công thành danh toại nhận được phần thưởng vinh quang to lớn.",
        "loi_khuyen": "Quyết tâm kiên trì theo đuổi mục tiêu đến cùng dẫu phải trải qua thử thách dài lâu; thành quả vĩ đại đang chờ đón bạn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞吉，無悔，君子之光，有孚，吉。",
        "am_han_viet": "Lục Ngũ: Trinh cát, vô hối, quân tử chi quang, hữu phu, cát.",
        "dich_nghia": "Lục Ngũ: Giữ chính thì tốt lành, không có gì hối tiếc, ánh sáng rực rỡ của bậc quân tử, có lòng thành tín, tốt lành.",
        "tieu_tuong": "Tượng viết: Quân tử chi quang, kỳ huy cát dã.",
        "luan_giai": "Ở ngôi chí tôn tỏa sáng đức hạnh rực rỡ của bậc đại nhân quân tử, lấy lòng chân thành cảm hóa muôn phương, sự nghiệp sáng lạn huy hoàng.",
        "loi_khuyen": "Phát huy ánh sáng tài đức và sự chính trực; lòng thành tín sẽ mở ra tương lai xán lạn rực rỡ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：有孚于飲酒，無咎。濡其首，有孚失是。",
        "am_han_viet": "Thượng Cửu: Hữu phu vu ẩm tửu, vô cữu. Nhu kỳ thủ, hữu phu thất thị.",
        "dich_nghia": "Thượng Cửu: Có lòng thành tín vui vẻ uống rượu hòa vui cùng mọi người, không lỗi. Nhưng nếu say sưa đến nỗi ngập nước ướt cả đầu, thì dẫu có thành tín cũng đánh mất lẽ phải đúng đắn.",
        "tieu_tuong": "Tượng viết: Ẩm tửu nhu thủ, diệc bất tri tiết dã.",
        "luan_giai": "Ăn mừng thắng lợi vui vẻ có chừng mực thì tốt; say sưa chìm đắm trong men rượu tiệc tùng quên mất bổn phận ắt chuốc lấy tai họa đánh mất chính đạo.",
        "loi_khuyen": "Tận hưởng niềm vui chiến thắng có chừng mực, tuyệt đối không chìm đắm trong men say tiệc tùng bê tha làm mất đi sự tỉnh táo.",
        "cat_hung": "Bình"
      }
    ],
    "hao_tu": [
      {
        "line_number": 1,
        "line_name": "Sơ Lục",
        "yin_yang": 0,
        "han": "初六：濡其尾，吝。",
        "am_han_viet": "Sơ Lục: Nhu kỳ vĩ, lận.",
        "dich_nghia": "Sơ Lục: Mới qua sông mà đã để ướt cái đuôi, đáng tiếc thẹn thùng.",
        "tieu_tuong": "Tượng viết: Nhu kỳ vĩ, diệc bất tri cực dã.",
        "luan_giai": "Năng lực còn non yếu mà đã nóng vội muốn sang sông lập tức, chuốc lấy thất bại bẽ bàng ngay từ bước đầu.",
        "loi_khuyen": "Chớ vội vàng manh động khi chuẩn bị chưa chu toàn; kiên nhẫn tích lũy kinh nghiệm nơi an toàn.",
        "cat_hung": "Hung"
      },
      {
        "line_number": 2,
        "line_name": "Cửu Nhị",
        "yin_yang": 1,
        "han": "九二：曳其輪，貞吉。",
        "am_han_viet": "Cửu Nhị: Duệ kỳ luân, trinh cát.",
        "dich_nghia": "Cửu Nhị: Hãm kéo bánh xe lại giữ vững tốc độ, giữ chính bền thì tốt lành.",
        "tieu_tuong": "Tượng viết: Cửu nhị trinh cát, trung dĩ hành chính dã.",
        "luan_giai": "Biết kiềm chế tốc độ, dùng sức mạnh hãm phanh cỗ xe điềm tĩnh tiến bước theo đường trung đạo, bảo đảm thành công vững chắc.",
        "loi_khuyen": "Kiểm soát tốc độ thực hiện dự án; điềm tĩnh và chắc chắn trong từng quyết định quan trọng.",
        "cat_hung": "Cát"
      },
      {
        "line_number": 3,
        "line_name": "Lục Tam",
        "yin_yang": 0,
        "han": "六三：未濟，征凶，利涉大川。",
        "am_han_viet": "Lục Tam: Vị tế, chinh hung, lợi thiệp đại xuyên.",
        "dich_nghia": "Lục Tam: Việc chưa xong xuôi, vội tiến thì hung, nhưng nếu biết tìm thuyền bè trợ lực vượt sông lớn thì có lợi.",
        "tieu_tuong": "Tượng viết: Vị tế chinh hung, vị bất đương dã.",
        "luan_giai": "Tự mình tiến lên một cách bồng bột thì hung họa; phải biết tìm kiếm sự trợ giúp từ những phương tiện và đồng sự đắc lực mới qua được sông lớn.",
        "loi_khuyen": "Tìm kiếm sự hỗ trợ chuyên nghiệp và phương tiện đắc lực trước khi dấn thân vào những thử thách lớn.",
        "cat_hung": "Bình"
      },
      {
        "line_number": 4,
        "line_name": "Cửu Tứ",
        "yin_yang": 1,
        "han": "九四：貞吉，悔亡，震用伐鬼方，三年有賞于大國。",
        "am_han_viet": "Cửu Tứ: Trinh cát, hối vong, chấn dụng phạt Quỷ Phương, tam tuế hữu thưởng vu đại quốc.",
        "dich_nghia": "Cửu Tứ: Giữ chính bền thì tốt lành, hối hận tiêu tan, chấn khởi uy phong đánh dẹp giặc Quỷ Phương, ba năm trường kỳ gian khổ được ban thưởng đất nước to lớn.",
        "tieu_tuong": "Tượng viết: Trinh cát hối vong, chí hành dã.",
        "luan_giai": "Bền bỉ kiên trì vượt qua muôn vàn gian nan thử thách suốt ba năm trường kỳ, cuối cùng công thành danh toại nhận được phần thưởng vinh quang to lớn.",
        "loi_khuyen": "Quyết tâm kiên trì theo đuổi mục tiêu đến cùng dẫu phải trải qua thử thách dài lâu; thành quả vĩ đại đang chờ đón bạn.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 5,
        "line_name": "Lục Ngũ",
        "yin_yang": 0,
        "han": "六五：貞吉，無悔，君子之光，有孚，吉。",
        "am_han_viet": "Lục Ngũ: Trinh cát, vô hối, quân tử chi quang, hữu phu, cát.",
        "dich_nghia": "Lục Ngũ: Giữ chính thì tốt lành, không có gì hối tiếc, ánh sáng rực rỡ của bậc quân tử, có lòng thành tín, tốt lành.",
        "tieu_tuong": "Tượng viết: Quân tử chi quang, kỳ huy cát dã.",
        "luan_giai": "Ở ngôi chí tôn tỏa sáng đức hạnh rực rỡ của bậc đại nhân quân tử, lấy lòng chân thành cảm hóa muôn phương, sự nghiệp sáng lạn huy hoàng.",
        "loi_khuyen": "Phát huy ánh sáng tài đức và sự chính trực; lòng thành tín sẽ mở ra tương lai xán lạn rực rỡ.",
        "cat_hung": "Đại Cát"
      },
      {
        "line_number": 6,
        "line_name": "Thượng Cửu",
        "yin_yang": 1,
        "han": "上九：有孚于飲酒，無咎。濡其首，有孚失是。",
        "am_han_viet": "Thượng Cửu: Hữu phu vu ẩm tửu, vô cữu. Nhu kỳ thủ, hữu phu thất thị.",
        "dich_nghia": "Thượng Cửu: Có lòng thành tín vui vẻ uống rượu hòa vui cùng mọi người, không lỗi. Nhưng nếu say sưa đến nỗi ngập nước ướt cả đầu, thì dẫu có thành tín cũng đánh mất lẽ phải đúng đắn.",
        "tieu_tuong": "Tượng viết: Ẩm tửu nhu thủ, diệc bất tri tiết dã.",
        "luan_giai": "Ăn mừng thắng lợi vui vẻ có chừng mực thì tốt; say sưa chìm đắm trong men rượu tiệc tùng quên mất bổn phận ắt chuốc lấy tai họa đánh mất chính đạo.",
        "loi_khuyen": "Tận hưởng niềm vui chiến thắng có chừng mực, tuyệt đối không chìm đắm trong men say tiệc tùng bê tha làm mất đi sự tỉnh táo.",
        "cat_hung": "Bình"
      }
    ]
  }
};

  // 2. Đối tượng Fallback Guard bảo vệ an toàn khi ID truy vấn ngoài phạm vi (1..64)
  const FALLBACK_HEXAGRAM = Object.freeze({
    id: 0,
    code: "000000",
    name: "Không xác định",
    alias: "Vô Quái",
    chinese: "無",
    pinyin: "Wú",
    short_meaning: "Quẻ không tồn tại trong hệ thống 64 quẻ Chu Dịch",
    upper_trigram: Object.freeze({ name: "Vô", element: "Thổ", nature: "Hư không", symbol: " " }),
    lower_trigram: Object.freeze({ name: "Vô", element: "Thổ", nature: "Hư không", symbol: " " }),
    palace: Object.freeze({ name: "Vô", element: "Thổ", order_name: "Không Cung", the: 0, ung: 0 }),
    the_pos: 0,
    ung_pos: 0,
    hexagram_score: 5.0,
    score: 5.0,
    cat_hung: "Bình",
    thuan_tu: "Không tìm thấy dữ liệu quẻ yêu cầu. Vui lòng kiểm tra lại chỉ số quẻ trong khoảng từ 1 đến 64.",
    thoan_tu: Object.freeze({
      han: "無",
      am_han_viet: "Vô quái",
      dich_nghia: "Không tìm thấy dữ liệu quẻ yêu cầu. Vui lòng kiểm tra lại chỉ số quẻ trong khoảng từ 1 đến 64.",
      thoan_truyen: "Chỉ số quẻ không nằm trong khoảng hợp lệ từ 1 đến 64."
    }),
    thuan_truyen: "Chỉ số quẻ không nằm trong khoảng hợp lệ từ 1 đến 64.",
    dai_tuong: "Hệ thống bảo vệ dữ liệu được kích hoạt. Không có tượng quẻ hợp lệ. Người dùng nên kiểm tra lại thao tác gieo quẻ hoặc làm mới trang web.",
    ung_dung: Object.freeze({
      tong_quat: "Chỉ số quẻ không hợp lệ hoặc nằm ngoài phạm vi 64 quẻ Chu Dịch.",
      su_nghiep: "Không có dữ liệu luận giải sự nghiệp cho chỉ số quẻ ngoài phạm vi.",
      tai_chinh: "Không có dữ liệu luận giải tài chính cho chỉ số quẻ ngoài phạm vi.",
      tinh_cam: "Không có dữ liệu luận giải tình cảm cho chỉ số quẻ ngoài phạm vi.",
      thoi_van: "Không có dữ liệu luận giải thời vận cho chỉ số quẻ ngoài phạm vi."
    }),
    ung_dung_thuc_te: Object.freeze({
      tong_quat: "Chỉ số quẻ không hợp lệ hoặc nằm ngoài phạm vi 64 quẻ Chu Dịch.",
      su_nghiep: "Không có dữ liệu luận giải sự nghiệp cho chỉ số quẻ ngoài phạm vi.",
      tai_chinh: "Không có dữ liệu luận giải tài chính cho chỉ số quẻ ngoài phạm vi.",
      tinh_cam: "Không có dữ liệu luận giải tình cảm cho chỉ số quẻ ngoài phạm vi.",
      thoi_van: "Không có dữ liệu luận giải thời vận cho chỉ số quẻ ngoài phạm vi."
    }),
    lines: Object.freeze([
      Object.freeze({ line_number: 1, line_name: "Hào 1", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 1 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 2, line_name: "Hào 2", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 2 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 3, line_name: "Hào 3", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 3 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 4, line_name: "Hào 4", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 4 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 5, line_name: "Hào 5", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 5 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 6, line_name: "Hào 6", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 6 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" })
    ]),
    hao_tu: Object.freeze([
      Object.freeze({ line_number: 1, line_name: "Hào 1", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 1 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 2, line_name: "Hào 2", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 2 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 3, line_name: "Hào 3", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 3 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 4, line_name: "Hào 4", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 4 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 5, line_name: "Hào 5", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 5 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" }),
      Object.freeze({ line_number: 6, line_name: "Hào 6", yin_yang: 0, han: "", am_han_viet: "", dich_nghia: "Không có dữ liệu hào 6 ngoài phạm vi.", tieu_tuong: "Không có tượng hào.", luan_giai: "Hào ngoài phạm vi tra cứu hợp lệ.", loi_khuyen: "Kiểm tra lại chỉ số quẻ.", cat_hung: "Bình" })
    ])
  });

  // 3. Hàm đệ quy đóng băng sâu (Recursive Deep Freeze)
  function deepFreeze(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    const propNames = Object.getOwnPropertyNames(obj);
    for (const name of propNames) {
      const value = obj[name];
      if (value && typeof value === 'object') {
        deepFreeze(value);
      }
    }
    return Object.freeze(obj);
  }

  // Đóng băng sâu toàn bộ kho dữ liệu ICHING_DATA
  deepFreeze(ICHING_DATA);
  deepFreeze(FALLBACK_HEXAGRAM);

  // 4. Bảng băm tra cứu O(1) an toàn tuyệt đối với Object.create(null)
  const CODE_MAP = Object.create(null);
  const TRIGRAM_MATRIX = Object.create(null);

  const VALID_TRIGRAMS = ['Càn', 'Đoài', 'Ly', 'Chấn', 'Tốn', 'Khảm', 'Cấn', 'Khôn'];

  for (let id = 1; id <= 64; id++) {
    const hex = ICHING_DATA[id] || ICHING_DATA[String(id)];
    if (hex) {
      CODE_MAP[hex.code] = hex;
      const u = hex.upper_trigram.name;
      const l = hex.lower_trigram.name;
      if (!TRIGRAM_MATRIX[u]) {
        TRIGRAM_MATRIX[u] = Object.create(null);
      }
      TRIGRAM_MATRIX[u][l] = hex;
    }
  }

  // 5. IChingRepository bọc bảo vệ truy xuất an toàn (Defensive Programming)
  const IChingRepository = {
    data: ICHING_DATA,
    get: function (id) {
      const num = parseInt(id, 10);
      if (isNaN(num) || num < 1 || num > 64) {
        return FALLBACK_HEXAGRAM;
      }
      return ICHING_DATA[num] || ICHING_DATA[String(num)] || FALLBACK_HEXAGRAM;
    },
    getOrNull: function (id) {
      const num = parseInt(id, 10);
      if (isNaN(num) || num < 1 || num > 64) return null;
      return ICHING_DATA[num] || ICHING_DATA[String(num)] || null;
    },
    has: function (id) {
      const num = parseInt(id, 10);
      return !isNaN(num) && num >= 1 && num <= 64 && Boolean(ICHING_DATA[num] || ICHING_DATA[String(num)]);
    },
    getAll: function () {
      return ICHING_DATA;
    },
    getFallback: function () {
      return FALLBACK_HEXAGRAM;
    },
    count: function () {
      return Object.keys(ICHING_DATA).length;
    },
    findByCode: function (codeStr) {
      if (typeof codeStr !== 'string' || codeStr.length !== 6 || !/^[01]{6}$/.test(codeStr)) {
        return FALLBACK_HEXAGRAM;
      }
      if (CODE_MAP[codeStr]) {
        return CODE_MAP[codeStr];
      }
      return FALLBACK_HEXAGRAM;
    },
    findByTrigrams: function (upperName, lowerName) {
      if (typeof upperName !== 'string' || typeof lowerName !== 'string') {
        return FALLBACK_HEXAGRAM;
      }
      if (!VALID_TRIGRAMS.includes(upperName) || !VALID_TRIGRAMS.includes(lowerName)) {
        return FALLBACK_HEXAGRAM;
      }
      if (TRIGRAM_MATRIX[upperName] && TRIGRAM_MATRIX[upperName][lowerName]) {
        return TRIGRAM_MATRIX[upperName][lowerName];
      }
      return FALLBACK_HEXAGRAM;
    },
    getLine: function (hexId, lineNum) {
      const hex = this.get(hexId);
      if (!hex || !hex.lines) return null;
      const num = parseInt(lineNum, 10);
      if (isNaN(num) || num < 1 || num > 6) return null;
      return hex.lines[num - 1] || null;
    },
    getAdvice: function (hexId, pillar) {
      const hex = this.get(hexId);
      if (!hex || !hex.ung_dung) return "";
      return hex.ung_dung[pillar] || hex.ung_dung.tong_quat || "";
    }
  };

  // Đóng băng bảo vệ IChingRepository
  deepFreeze(IChingRepository);

  // 6. Xuất ra môi trường toàn cục (Browser Window / Node.js CommonJS)
  global.ICHING_DATA = ICHING_DATA;
  global.IChingData = IChingRepository;
  global.IChingRepository = IChingRepository;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      data: ICHING_DATA,
      ICHING_DATA: ICHING_DATA,
      IChingData: IChingRepository,
      IChingRepository: IChingRepository,
      FALLBACK_HEXAGRAM: FALLBACK_HEXAGRAM
    };
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
