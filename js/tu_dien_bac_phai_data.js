/* =============================================================================
 * TỪ ĐIỂN BẮC PHÁI — KHÂM THIÊN TỨ HÓA · PHI TINH LƯƠNG PHÁI · SÁCH 672
 * Nguồn: Kho KIEN THUC TU VIDEO (Phần 06, 07, 08, 09, 12/004 & 12/013)
 * Global export: window.TV_BAC_PHAI_DATA
 * ============================================================================= */
(function (global) {
  'use strict';

  const SCHOOLS = {
  "kham_thien": "Khâm Thiên Tứ Hóa",
  "luong_phai": "Phi Tinh Lương Phái",
  "sach_672": "Sách 672 (Tướng Lương Nhược Du)"
};

  const PALACE_ORDER = ["menh","phu_mau","phuc_duc","dien_trach","quan_loc","no_boc","thien_di","tat_ach","tai_bach","tu_tuc","phu_the","huynh_de"];

  const PALACE_NAMES = {
  "menh": "Mệnh",
  "phu_mau": "Phụ Mẫu",
  "phuc_duc": "Phúc Đức",
  "dien_trach": "Điền Trạch",
  "quan_loc": "Quan Lộc",
  "no_boc": "Nô Bộc",
  "thien_di": "Thiên Di",
  "tat_ach": "Tật Ách",
  "tai_bach": "Tài Bạch",
  "tu_tuc": "Tử Tức",
  "phu_the": "Phu Thê",
  "huynh_de": "Huynh Đệ"
};

  // Kiến thức nền tảng & quy tắc cốt lõi: Khâm Thiên Tứ Hóa, Phi Tinh Lương Phái, Sách 672
  const CORE_ENTRIES = [
  {
    "id": "kt-001",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 1: Giới thiệu & Tam Tài",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Cấu trúc Tam Tài Khâm Thiên: Cung – Tinh – Tượng",
    "tags": [
      "tam tài",
      "cung tinh tượng",
      "khâm thiên tứ hóa",
      "18 sao",
      "niên hóa",
      "tự hóa",
      "phi hóa"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Khâm Thiên Môn vận hành trên cấu trúc Tam Tài gồm Cung chức (Địa), Tinh diệu (Thiên — dùng 18 sao gồm 14 chính tinh và Tả Phù, Hữu Bật, Văn Xương, Văn Khúc) và Hóa tượng (Nhân).\n\nHóa tượng chia làm 3 tầng: Niên hóa (Tứ Hóa năm sinh, như điểm Thái Cực và cội nguồn năng lượng), Tự hóa (do bản cung và đối cung tương tác trên cùng trục, như đường thẳng trụ cột), và Phi hóa (kết nối hai cung không đối xung, như đường cong cành lá).\n\nKhâm Thiên dùng Tứ Hóa làm dụng thần xem vận lớn, trọng tâm tìm sự cân bằng (Bình Hoành) và mối liên hệ Pháp Tượng, Xuyến Liên giữa các Hóa tượng."
  },
  {
    "id": "kt-002",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 1 & Bài 1 (Thầy Alex)",
    "category": "Tứ Hóa Cơ Bản",
    "title": "Bản chất 4 Hóa Tượng (A-B-C-D) & Hà Đồ số học",
    "tags": [
      "lộc quyền khoa kỵ",
      "a b c d",
      "hà đồ",
      "đồng tổ",
      "chất đổi",
      "lượng đổi",
      "duyên nghiệp tình nợ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Khâm Thiên ký hiệu 4 Hóa tượng là A (Hóa Lộc), B (Hóa Quyền), C (Hóa Khoa), D (Hóa Kỵ), chú trọng cả 4 tượng chứ không chỉ Lộc – Kỵ.\n\nÝ nghĩa cốt lõi: A là Duyên (sinh sôi, lạc quan, cơm áo sinh tồn), B là Nghiệp (nỗ lực, quyền lực, áp lực), C là Tình (tri thức, lý luận, điều chỉnh, hòa giải), D là Nợ (điểm chốt, thực tế, trách nhiệm phải trả). A–D như sinh tử (gốc rễ, ai cũng có), B–C như danh vọng áo mũ (đỉnh cao xã hội).\n\nPhối Hà Đồ: Lộc (4, 9 Kim Tây), Quyền (2, 7 Hỏa Nam), Khoa (3, 8 Mộc Đông), Kỵ (1, 6 Thủy Bắc). Cặp A–D (4+1=5) và B–C (2+3=5) là Đồng Tổ (quan hệ chất đổi, tương đương phép nhân). Các cặp khác tổ (AB, AC, BD, CD) là quan hệ lượng đổi (tương đương phép cộng)."
  },
  {
    "id": "kt-003",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 1, 5, 6 & Bài 2 (Thầy Alex)",
    "category": "Tự Hóa",
    "title": "Tự Hóa Ly Tâm & Tự Hóa Hướng Tâm",
    "tags": [
      "tự hóa",
      "ly tâm tự hóa",
      "hướng tâm tự hóa",
      "tự hóa xuất",
      "tự hóa nhập",
      "cung can"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tự Hóa",
    "content": "Tự hóa là hiện tượng Thiên Can của một cung làm cho tinh diệu trên trục của cung đó hóa khí A, B, C hoặc D. Chia làm 2 loại:\n\n1. Tự Hóa Ly Tâm (Tự hóa xuất, dấu trừ -): Can của cung đó làm cho sao ngay tại chính cung đó hóa khí (ví dụ Can cung Tý làm sao tại Tý hóa Lộc). Mang tính tiêu hao, bào ra, phân tán, phung phí hoặc tách rời.\n\n2. Tự Hóa Hướng Tâm (dấu cộng +): Can của cung đó làm cho sao tại cung đối diện trên cùng trục hóa khí (ví dụ Can cung Tý làm sao tại Ngọ hóa Lộc). Mang tính củng cố, vun vào, ủng hộ, sử dụng có ích.\n\nNếu trên cùng một trục vừa có hướng tâm vừa có ly tâm đồng tượng, hướng tâm bật thì ly tâm tắt và ngược lại."
  },
  {
    "id": "kt-004",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 5 & Chương 11",
    "category": "Tự Hóa",
    "title": "Tự Hóa Lộc (Tự A): Ly tâm tiêu hao vs Hướng tâm sử dụng có ích",
    "tags": [
      "tự hóa lộc",
      "tự a",
      "tự hóa lộc xuất",
      "hướng tâm tự hóa lộc",
      "ly tâm tự hóa lộc"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Lộc",
    "content": "Tự Hóa Lộc (Tự A) xảy ra khi Can cung kích hoạt Hóa Lộc ngay tại bản cung (ly tâm) hoặc từ đối cung chiếu về trục đó (hướng tâm).\n\n- Tự Hóa Lộc Ly Tâm: Tiêu hao, dùng lộc phung phí, dễ cho đi hoặc làm thất thoát nguồn lực của cung đó (Tài tự A dễ tiêu xài phóng khoáng; Điền tự A dễ bán đất/lưu xuất tài sản; Phu Thê tự A chủ tình cảm khó giữ ổn định).\n- Tự Hóa Lộc Hướng Tâm: Sử dụng nguồn lực có ích, vun bồi cho cung nhận.\n- Tổng quát lá số: Người có nhiều Tự Hóa Lộc tính tình vui vẻ, nhẹ nhàng, an nhàn, dễ có duyên kiếm tiền và coi trọng chữ duyên hơn sự áp đặt.\n- Mọi Tự Hóa Lộc đều như bóng đèn kết nối về nguồn pin Niên Lộc (Pháp Tượng)."
  },
  {
    "id": "kt-005",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 5 & Chương 11",
    "category": "Tự Hóa",
    "title": "Tự Hóa Quyền (Tự B) — Nghị lực, Áp lực & Cạnh tranh",
    "tags": [
      "tự hóa quyền",
      "tự b",
      "tự hóa quyền xuất",
      "hướng tâm tự hóa quyền"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Quyền",
    "content": "Tự Hóa Quyền (Tự B) biểu thị ý chí, nỗ lực tự thân, tính thích trải nghiệm, chủ động áp đặt và có uy tín, nhưng theo định luật phản lực cũng gánh nhiều áp lực ngược lại.\n\n- Nếu Tự Quyền hướng tâm (hoặc hợp lý tại Ngã cung): Tăng cường năng lực, thích xông pha, vào đại vận dễ thăng chức nắm quyền.\n- Nếu Tự Quyền ly tâm tại Tha cung (như Nô Bộc Tự Hóa Quyền): Cấp dưới, bạn bè hoặc đối tác tự lập, khó kiểm soát, muốn tách ra làm chủ riêng.\n- Tại cung Phu Thê hoặc Quan Lộc có Tự Hóa Quyền: Biểu hiện sự biến động, áp lực tranh chấp hoặc cái tôi mạnh."
  },
  {
    "id": "kt-006",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 5 & Chương 9",
    "category": "Tự Hóa",
    "title": "Tự Hóa Khoa (Tự C) — Học thức, Điều chỉnh & Thích nghi",
    "tags": [
      "tự hóa khoa",
      "tự c",
      "tự hóa khoa xuất",
      "hướng tâm tự hóa khoa"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Khoa",
    "content": "Lá số có nhiều Tự Hóa Khoa (Tự C) thường là người hiếu học, uyên bác, có khả năng hệ thống hóa và viết lách tốt, tính cách biết tự điều chỉnh để thích nghi.\n\n- Tự Hóa Khoa cũng mang màu sắc đào hoa nhẹ nhàng, thanh nhã và khả năng hòa giải.\n- Nếu một cung có Niên Khoa lại gặp Tự Hóa Khoa đồng tượng (C tự C) đứng cô lập không có Xuyến Liên phân tán hay B–B cân bằng, đó là tượng tự phá cách (ở Phu Thê dễ bất ổn tình cảm; ở Tật/Mệnh gắn với thần kinh, tim mạch cần lưu ý)."
  },
  {
    "id": "kt-007",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 5, 12, 16",
    "category": "Tự Hóa",
    "title": "Tự Hóa Kỵ (Tự D) — Điểm dừng, Bế tắc & Giác ngộ",
    "tags": [
      "tự hóa kỵ",
      "tự d",
      "tự hóa kỵ xuất",
      "phá cách",
      "điểm dừng"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Kỵ",
    "content": "Tự Hóa Kỵ (Tự D) là hóa tượng then chốt ở cả Khâm Thiên lẫn Lương Phái:\n\n1. Khâm Thiên: Nhiều Tự Hóa Kỵ dễ gặp nghịch cảnh nhưng có cơ hội giác ngộ, thấu hiểu nhân sinh sâu sắc. Tự D thường là điểm dừng (Quả) của mạch Tứ Hóa.\n2. Nếu cung có Niên Kỵ lại Tự Hóa Kỵ (D tự D) mà không có A tự A cân bằng (Bình Hoành), đây là tự phá cách nặng nhất (Dụ Sát) vì Kỵ là điểm kết thúc của dòng chảy Tứ Hóa.\n3. Lương Phái: Tự Hóa Kỵ xuất là tự chốt kẹt tại bản cung, làm đường Kỵ chuyển Kỵ hoặc Lộc chuyển Kỵ khi đi tới cung đó bị chặn dừng lại."
  },
  {
    "id": "kt-008",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 2",
    "category": "Phương Pháp Luận",
    "title": "5 Yếu Lĩnh Luận Khâm Thiên Tứ Hóa",
    "tags": [
      "yếu lĩnh",
      "chủ khách",
      "nhân vật",
      "nhân quả",
      "điểm dừng",
      "cát hung"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Năm yếu lĩnh cốt lõi khi luận giải theo Khâm Thiên Môn:\n\n1. Xác định rõ Chủ – Khách (Thể – Dụng, Trong – Ngoài, Ngã – Tha) trong giới hạn câu chuyện.\n2. Xác định rõ Nhân vật dựa vào Nam Nữ Tinh có Hóa tượng (Niên hóa hoặc Tự hóa).\n3. Xác định Nhân – Quả theo mạch câu chuyện (cùng Thiên Can thì Lộc là nhân – Kỵ là quả hoặc ngược lại; mạch chuyển Kỵ phải quy hồi về cung gốc hoặc Niên hóa đồng tổ).\n4. Xác định Điểm Dừng (kết thúc sự việc): điểm Tự D, điểm Bình Hoành Vật Tượng, hoặc điểm hội tụ từ 3 Hóa Kỵ trở lên. Phi hóa không có điểm kết thúc chỉ là \"tưởng uẩn\", chưa thành sự kiện.\n5. Không cố chấp sa đà vào nhãn cát hung đúng sai tuyệt đối trước khi rõ phạm vi giới hạn."
  },
  {
    "id": "kt-009",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 3",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Tha Cung và Ngã Cung (Chủ động vs Bị động)",
    "tags": [
      "tha cung",
      "ngã cung",
      "nội cung",
      "ngoại cung",
      "6 cung ngã",
      "6 cung tha"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Phân định Tha – Ngã là mấu chốt phân biệt cát hung trong Bắc Phái:\n\n- Ngã Cung (của ta, chủ động): Mệnh, Tài Bạch, Quan Lộc, Điền Trạch, Tật Ách, Phúc Đức (6 cung). (Một số nhánh Lương Phái thay Phúc Đức bằng Huynh Đệ để lấy Tam hợp Mệnh–Tài–Quan và Điền–Tật–Bào làm Ngã cung).\n- Tha Cung (của người, bị động): Thiên Di, Phu Thê, Phụ Mẫu, Tử Tức, Nô Bộc, Huynh Đệ (6 cung).\n\nNguyên tắc luận:\n- Hóa tượng rơi vào Ngã cung: Ta chủ động nắm giữ; dù Hóa Kỵ vào Ngã cung vẫn có hậu (dấn thân, trách nhiệm, tích lũy).\n- Ngã cung phi Kỵ vào Ngã cung: Nội hàm tính cách và cách ta hành xử (Tài phi Kỵ nhập Điền là tích góp tiền mua bất động sản).\n- Tha cung phi Kỵ vào Ngã cung: Hung họa từ bên ngoài rút lõi ta (Nô phi Kỵ nhập Tài là bạn bè làm hao tổn tiền của ta).\n- Hai Tha cung phi qua lại không có mặt Ngã cung thì chưa phải trọng tâm xét đoán cho bản mệnh."
  },
  {
    "id": "kt-010",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 4 & Chương 17",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Nhất Lục Cộng Tông & Nhất Cửu Hợp Thập (Tam giác 1–9–10)",
    "tags": [
      "nhất lục cộng tông",
      "nhất cửu hợp thập",
      "cách ngũ",
      "khí số vị",
      "1 9 10"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Hai quy luật Số học nền tảng của Tượng Số:\n\n1. Nhất Lục Cộng Tông (1 và 6, nguyên lý cách 5): Cung số 1 và cung số 6 có cùng bản chất, một biểu hiện ngoài và một ẩn tàng trong (Mệnh 1 – Tật 6, Tật 6 – Phúc 11, Tài 5 – Điền 10, Quan 9 – Bào 2, Phúc 11 – Tử 4). Tổ hợp Mệnh–Tật–Phúc phản ánh trọn vẹn tâm thái, thói quen và sứ mệnh.\n\n2. Nhất Cửu Hợp Thập (1 và 9): Cung số 9 là Khí Số Vị (Quan Lộc của bản cung), biểu thị may rủi và hiệu suất làm được. Tổng 1+9=10 tượng trưng sự thập toàn chuyển động.\n\n3. Tam giác Chủ thể (1) – Hiệu suất (9) – Thành quả (10): 1–5–9 (Mệnh–Tài–Quan) là đường tròn Dương động (cái ta muốn), 1–4–7–10 (Mệnh–Tử–Di–Điền) là hình vuông Âm tĩnh (cái ta đạt được). Nếu 9 kém mà 10 tốt là người ăn may; nếu 9 đẹp mà 10 kém là làm nhiều hưởng ít."
  },
  {
    "id": "kt-011",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 5 & Bài 2 (Thầy Alex)",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Pháp Tượng: Niên Hóa (Nguồn Pin) & Tự Hóa (Bóng Đèn)",
    "tags": [
      "pháp tượng",
      "niên hóa",
      "tự hóa",
      "nguồn pin",
      "bóng đèn",
      "đồng tượng"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Pháp Tượng là mối liên kết giữa Niên hóa và Tự hóa đồng tượng (A với Tự A, B với Tự B, C với Tự C, D với Tự D), hoặc các cặp đồng tổ (A–D, B–C).\n\nNiên hóa là cục pin (gốc năng lượng tiên thiên, duy nhất), còn các Tự hóa đồng tượng trên lá số là những bóng đèn tiêu thụ và biểu hiện năng lượng đó ra ngoài.\n\n- Bóng đèn nằm đồng cung hoặc đồng trục với Niên hóa có cường độ mạnh nhất.\n- Nếu Niên hóa có mà không có bóng đèn Tự hóa tương ứng: năng lượng ít tiêu hao nhưng khó phát lộ.\n- Tự hóa hướng tâm kết nối về Niên hóa: sử dụng nguồn năng lượng có ích (+); Tự hóa ly tâm: tiêu hao, phân tán (-)."
  },
  {
    "id": "kt-012",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 6 & Bài 3 (Thầy Alex)",
    "category": "Tự Hóa",
    "title": "Xuyến Liên, Tịnh Liên & Trung Hào Biến (Khâm Thiên)",
    "tags": [
      "xuyến liên",
      "tịnh liên",
      "trung hào biến",
      "nối tiếp",
      "song song"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tự Hóa",
    "content": "1. Xuyến Liên (nối tiếp): Sự liên kết giữa các Tự hóa đồng tượng ở các cung liền kề hoặc cách cung mà ở giữa không có Tự hóa khác xen kẽ cản trở. Ví dụ Quan Lộc và Điền Trạch cùng Tự Hóa Kỵ xuyến liên: làm việc tại nhà, tự mở cửa hàng trên đất nhà hoặc làm công ty gia đình. Xuyến liên cũng giúp phân tán bớt cái xấu của tự phá cách (X tự X).\n\n2. Tịnh Liên (song song): Hai Niên hóa đồng cung (bắt cầu cho hai Tự hóa nối với nhau) hoặc hai Tự hóa đồng cung (bắt cầu cho hai Niên hóa tương tác dù khác tượng).\n\n3. Trung Hào Biến: 3 cung liên tiếp cùng có Tự hóa đồng tượng nhưng cung giữa đảo chiều (ly tâm xen giữa hai hướng tâm, hoặc ngược lại), làm biến đổi tính chất liên kết tại cung giữa."
  },
  {
    "id": "kt-013",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 7",
    "category": "Phương Pháp Luận",
    "title": "Bình Hoành & Bình Hoành Vật Tượng",
    "tags": [
      "bình hoành",
      "vật tượng",
      "cân bằng",
      "đầu rồng đuôi rồng",
      "ứng kỳ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Bình Hoành nghĩa là tái lập cân bằng — quy luật tối cao của Khâm Thiên (\"nước chảy chỗ trũng, lửa bén chỗ khô\"). Tổ hợp mất cân bằng sẽ tự tìm cách bù đắp để về cân bằng.\n\n- Đồng tổ cân bằng: A–A cân bằng với D–D (hoặc A tự A dẫn dụ D tự D); B–B cân bằng với C–C (ưu tiên đồng cung hoặc đồng trục).\n- Nếu cung có Tự A (đầu rồng) làm D muốn Tự D để cân bằng nhưng cung chứa Niên D không có Tự D, thì Niên D sẽ phi D sang cung khác (đuôi rồng). Điểm phi D rơi xuống địa bàn là \"Bình Hoành Vật Tượng\" — điểm ứng kỳ cụ thể ngoài đời thực."
  },
  {
    "id": "kt-014",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 12",
    "category": "Tự Hóa",
    "title": "Dụ Sát (Tự Phá Cách A-A, B-B, C-C, D-D)",
    "tags": [
      "dụ sát",
      "tự phá cách",
      "a tự a",
      "b tự b",
      "c tự c",
      "d tự d"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Dụ Sát xảy ra tại cung vừa có Niên hóa X lại vừa Tự hóa X đồng tượng (A tự A, B tự B, C tự C, D tự D).\n\n- Trong đó D tự D (Niên Kỵ gặp Tự Hóa Kỵ) nghiêm trọng nhất vì D là điểm cuối của dòng chảy Tứ Hóa.\n- Hóa giải: Nếu có tổ hợp đồng tổ tương ứng cân bằng (D–D có A–A hoặc A phi A; B–B có C–C) thì phá cách được bình hoành, thậm chí thành quý cách lớn.\n- Kích hoạt (Thức 1 & 2): Khi cung có X tự X bị đại vận hoặc một cung khác phi X (hoặc phi hóa đồng tổ với X) đâm vào, sự kiện cát/hung lập tức phát tác."
  },
  {
    "id": "kt-015",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 8",
    "category": "Phương Pháp Luận",
    "title": "Khâm Thiên Phi Tinh Kỳ Phổ — Tương Tác Trục Đối Xung",
    "tags": [
      "phi tinh kỳ phổ",
      "lưu xuất lộc",
      "lưu xuất kỵ",
      "niên lộc",
      "niên kỵ",
      "đối cung"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Phi Tinh Kỳ Phổ xét tương tác giữa Niên hóa, Tự hóa và Lưu xuất trên trục đối xung:\n\n1. Niên Lộc lưu xuất Lộc sang đối cung: sử dụng hiệu quả nhưng cũng hàm ý hao thoát Niên Lộc.\n2. Niên Lộc lưu xuất Lộc gặp Niên Kỵ ở đối cung: mình tỏ thiện ý nhưng gặp sự lạnh lùng; còn đỡ hơn lưu xuất Kỵ.\n3. Niên Lộc gặp đối cung lưu xuất Kỵ hoặc Tự Kỵ: hung và thất thoát (\"đổ dầu vào lửa\", đầu tư dễ lỗ).\n4. Niên Kỵ bị đối cung lưu xuất Kỵ/Lộc làm hao mòn hoặc gặp Tự Kỵ đối cung: trắc trở kéo dài nếu không có B/C tiếp ứng.\n5. Lưu xuất Kỵ từ cung Tý gặp Tự A ở Ngọ (không có Niên hóa): Tý muốn rút Lộc của Ngọ nhưng ép Ngọ chuyển Kỵ đi nơi khác, cả hai bên đều mất lợi."
  },
  {
    "id": "kt-016",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 14 & Chương 15",
    "category": "Xem Vận",
    "title": "Chuyển Pháp Luân & Lộc Đảo Kỵ Đảo",
    "tags": [
      "chuyển pháp luân",
      "lộc đảo kỵ đảo",
      "dải lộc kỵ",
      "vận hạn",
      "xem vận"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "1. Chuyển Pháp Luân: Lấy vị trí Niên Lộc (A) và Niên Kỵ (D) cùng ảnh chiếu đối cung (A', D') chia vòng tròn 12 cung thành 4 vùng: A→D và A'→D' (Thái Dương/Thái Âm), D→A' và D'→A (Thiếu Dương/Thiếu Âm — vùng chuyển Lộc/Kỵ). Chạy vận từ D đến A là gặp D rồi dần có A; từ A đến D là gặp A rồi nhận D.\n\n2. Lộc Đảo Kỵ Đảo: Đại vận hoặc Lưu niên phóng Hóa Lộc trùng/xung vào Niên Kỵ, đồng thời phóng Hóa Kỵ trùng/xung vào Niên Lộc. Thế \"đang vui đứt dây đàn, lưng trời gãy cánh\", biến động đảo ngược cực mạnh. Tuổi Ất, Đinh dễ gặp Lộc Đảo Kỵ Đảo nhất."
  },
  {
    "id": "kt-017",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 16",
    "category": "Phương Pháp Luận",
    "title": "Nhân Quả Lộc Kỵ (Đồng Can Cung)",
    "tags": [
      "nhân quả lộc kỵ",
      "lộc nhân kỵ quả",
      "ẩn tượng",
      "hiển tượng",
      "phi lộc",
      "phi kỵ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Trên cùng một Thiên Can cung vị, Hóa Lộc và Hóa Kỵ luôn đi thành cặp Nhân – Quả (\"Lộc nhân thì Kỵ quả, Kỵ nhân thì Lộc quả\").\n\n- Niên Lộc / Niên Kỵ là cội nguồn tiên thiên. Tự A / Tự D là hiển tượng. Phi Lộc / Phi Kỵ là ám tượng/ẩn tượng.\n- Một cung Tự Hóa Kỵ (Tự D) nhưng đồng thời Can cung đó phi Hóa Lộc về cung khác, thì nguyên nhân và nơi giải quyết câu chuyện nằm ở cung nhận Lộc đó.\n- Trước Kỵ sau Lộc (Điền phi Kỵ nhập Mệnh, Mệnh phi Lộc nhập Tài): vì áp lực gia cảnh mà chăm chỉ kiếm tiền; ngược lại Lộc đi vào chỗ Kỵ (cung A phi Lộc nhập cung B có D tự D) dễ bỏ vốn vào chỗ thua lỗ."
  },
  {
    "id": "kt-018",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 18",
    "category": "Phương Pháp Luận",
    "title": "Môi Giới Tứ Hóa (Tam Tượng Nhất Vật) & Can Hợp Hóa",
    "tags": [
      "môi giới tứ hóa",
      "tam tượng nhất vật",
      "ab môi giới d",
      "ad môi giới b",
      "hợp hóa cung"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Môi giới dựa trên thuyết Tam Tài: 1 gặp 2 cần có mặt của 3 (cùng Thiên Can hoặc cùng Trục).\n\n6 công thức môi giới:\n- A–B, B–C, A–C môi giới D.\n- A–D giao chiến cần B (Hóa Quyền) phân định thắng thua.\n- B–D (Quyền Kỵ) giao chiến cần C (Hóa Khoa — tri thức, mưu lược) làm nòng cốt chấm dứt.\n- C–D (Khoa Kỵ) giao chiến cần A (Hóa Lộc — lợi ích, hiệu quả) chấm dứt.\n\nNgoài ra, kỹ thuật \"Can Cung Hợp Hóa\" (Hàng Nhân tại cung Thìn/Tị) soi ra bộ Tứ Hóa ẩn tàng báo hiệu kết cục chung cuộc."
  },
  {
    "id": "kt-019",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 10 & Chương 19",
    "category": "Hôn Nhân",
    "title": "Nam Nữ Tinh & Cách Luận Hôn Nhân (Khâm Thiên)",
    "tags": [
      "nam nữ tinh",
      "hôn nhân",
      "phu thê",
      "khâm thiên",
      "tự hóa phu thê"
    ],
    "cungFrom": "phu_the",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Khâm Thiên phân 18 sao thành Nam Tinh (Thái Dương, Thiên Cơ, Thiên Lương, Thiên Đồng, Tả Phụ, Văn Xương, Thiên Phủ, Thiên Tướng, Tham Lang, Thất Sát, Liêm Trinh Hóa Lộc) và Nữ Tinh (Tử Vi, Vũ Khúc, Văn Khúc, Thái Âm, Cự Môn, Hữu Bật, Phá Quân, Liêm Trinh Hóa Kỵ).\n\nLuận hôn nhân:\n1. Phu Thê và Quan Lộc không nên có Tự Hóa (tự hóa là biến động, hôn nhân chuộng ổn định).\n2. Phu Thê cần sao đúng giới tính phối ngẫu và có Hóa tượng. Nếu trái giới tính, hôn nhân bất lợi hoặc phối ngẫu phải gánh vai trò của phái kia.\n3. Cùng một sao tại Phu Thê vừa có Niên hóa vừa Tự hóa đồng tượng (B tự B) là tượng nặng nhất về chia lìa; khác tượng (B tự D) là biến đổi về lượng (dễ kết hôn rồi chia tay hoặc có người thứ ba)."
  },
  {
    "id": "kt-020",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 11",
    "category": "Chức Nghiệp",
    "title": "Tổ Hợp Song Tượng Định Nghề Nghiệp (AB, AC, AD, BC, BD, CD)",
    "tags": [
      "chức nghiệp",
      "nghề nghiệp",
      "song tượng",
      "bd",
      "cd",
      "ac",
      "bc",
      "ad",
      "ab"
    ],
    "cungFrom": "quan_loc",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Đánh giá nghề nghiệp theo 6 cặp Hóa tượng:\n- A–B (Lộc Quyền): Sáng nghiệp, kinh doanh lớn, chính trị, hào phóng năng nổ.\n- A–C (Lộc Khoa): Kinh doanh dựa trên tri thức, công nghệ, thuyết phục, truyền thông, viết lách.\n- A–D (Lộc Kỵ): Đời thực mưu sinh, may rủi bật tắt nhanh (chứng khoán, đầu cơ, buôn bán thực tế).\n- B–C (Quyền Khoa): Công chức mẫu mực, quản lý hành chính, quân đội, cảnh sát, giảng dạy, kỹ thuật chuyên gia.\n- B–D (Quyền Kỵ): Quyền biến, mưu lược chính trị/thương trường.\n- C–D (Khoa Kỵ): Nghiên cứu chuyên sâu, phân tích dữ liệu, luật sư, kế hoạch, huyền học, kỹ thuật tỉ mỉ."
  },
  {
    "id": "kt-021",
    "school": "kham_thien",
    "source": "Khâm Thiên Tứ Hóa Dễ Hiểu — Chương 9, 13, 21 & 22",
    "category": "Xem Vận",
    "title": "Cung Vị Trùng Điệp, Xem Vận 3 Tầng & Bát Quái Mê Tung Bộ",
    "tags": [
      "cung vị trùng điệp",
      "xem vận",
      "bát quái mê tung bộ",
      "đại vận",
      "lưu niên",
      "bệnh tật"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "1. Cung Vị Trùng Điệp: Ghép 3 tầng Nguyên bàn (1) – Đại vận (2) – Lưu niên (3), lấy tầng 2 làm chủ ngữ, dùng phi hóa của cung đó để định cát hung.\n2. Xem Vận 3 tầng: Niên hóa là nguồn tiên thiên; Can cung Đại vận là điều muốn làm; Can Lưu niên là thời cuộc ngoại cảnh và Can cung Lưu niên là hành động đối phó.\n3. Bệnh tật: Sát Phá Tham chủ da thịt; Tử Phủ Vũ Tướng Liêm chủ xương cốt; Cơ Đồng Cự Lương chủ hệ truyền dẫn thần kinh; Nhật Nguyệt chủ mạch máu, não, bụng.\n4. Bát Quái Mê Tung Bộ: Lập quẻ 6 hào từ 3 Thái Cực Thiên (Niên hóa) – Nhân (Lưu niên) – Địa (Đại vận) dựa trên phối hợp A (Thái Dương), B (Thiếu Âm), C (Thiếu Dương), D (Thái Âm)."
  },
  {
    "id": "lp-001",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 3, 4, 5",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Ba Trụ Cột & Tâm Pháp Phi Tinh Lương Phái",
    "tags": [
      "phi tinh lương phái",
      "cung tinh tượng",
      "thập bát phi tinh",
      "can canh",
      "nhật vũ đồng âm"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Phi Tinh Lương Phái (dòng Thầy Lương Nhược Du) xây dựng trên 3 trụ cột: Cung chức (12 cung động theo Đại vận và Lưu niên: Mệnh 1 – Mệnh 2 – Mệnh 3), Tinh diệu (18 sao: 14 chính tinh + Tả Phù, Hữu Bật, Văn Xương, Văn Khúc) và Tượng ý (Lộc, Quyền, Khoa, Kỵ).\n\nLưu ý bảng Tứ Hóa Can Canh đặc trưng của Lương Phái: Thái Dương hóa Lộc, Vũ Khúc hóa Quyền, Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ (\"Canh Nhật Vũ Đồng Âm\").\n\nQuy trình luận 3 bước: (1) Nắm Tâm pháp (Lộc chuyển Kỵ, Kỵ chuyển Kỵ, Phương Viên Lộc Kỵ Toàn Đồ); (2) Xuyến Liên Thể – Dụng để xem Cách cục; (3) Kết nối 3 bàn (Nguyên bàn – Đại vận – Lưu niên) để định Thời vận."
  },
  {
    "id": "lp-002",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 7",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Phương Viên Lộc Kỵ Toàn Đồ & Cộng Hưởng Đối Cung",
    "tags": [
      "phương viên lộc kỵ",
      "toàn đồ",
      "tuần hoàn lộc kỵ",
      "hai gương đối song",
      "cường cung"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Phương Viên Lộc Kỵ Toàn Đồ là bản đồ mạch chảy của toàn bộ 13 Hóa Lộc (1 Niên Lộc + 12 cung can Lộc) và 13 Hóa Kỵ (1 Niên Kỵ + 12 cung can Kỵ) trên lá số.\n\n- Lộc và Kỵ xác lập Thiên – Địa (định cao thấp cách cục); Quyền và Khoa là Hàng Nhân (gia giảm về lượng).\n- Lộc, Kỵ dồn tụ vào cường cung (Mệnh, Tài, Quan, Điền, Thân) dễ tự nắm giữ vận mệnh.\n- Hai cung đối xung truyền Kỵ tuần hoàn qua lại là thế \"hai gương đặt đối song\", tạo cộng hưởng năng lượng theo cấp số nhân."
  },
  {
    "id": "lp-003",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 8 & 10; Hà Huy Phan — Bài 1",
    "category": "Chuyển Kỵ",
    "title": "Đường Lộc Chuyển Kỵ: 4 Điều Kiện Chuyển & 3 Điều Kiện Dừng",
    "tags": [
      "lộc chuyển kỵ",
      "truy lộc",
      "niên lộc",
      "mệnh lộc",
      "tự hóa lộc",
      "đồng tinh diệu"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Lộc",
    "content": "Lộc Chuyển Kỵ: Cung A phi Hóa Lộc vào sao X tại cung B, sau đó cung B dùng Hóa Kỵ của chính nó (nét đứt) để chuyển Lộc của A sang cung C. Nghĩa là A yêu/tốt với B và phản ứng truyền lợi ích đó sang C (hoặc chuyển tài sản hữu hình thành dòng tiền lưu chuyển).\n\n4 điều kiện được phép Lộc Chuyển Kỵ:\n1. Niên Lộc tọa cung nào, cung đó đương nhiên chuyển Kỵ.\n2. Mệnh Lộc tới cung nào, cung đó đương nhiên chuyển Kỵ.\n3. Tự Hóa Lộc xuất (ly tâm) tại cung đó đương nhiên chuyển Kỵ.\n4. Truy Lộc: Có từ 2 nguồn Lộc trở lên cùng rơi vào MỘT TINH DIỆU tại cung đó (bắt buộc đồng tinh diệu).\n\n3 điều kiện dừng: (1) Hết Truy Lộc; (2) Tạo vòng lặp tuần hoàn khép kín; (3) Cung đích có Tự Hóa Kỵ xuất."
  },
  {
    "id": "lp-004",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 8 & 9; Hà Huy Phan — Bài 1",
    "category": "Chuyển Kỵ",
    "title": "Đường Kỵ Chuyển Kỵ: 3 Điều Kiện Chuyển & 3 Điều Kiện Dừng",
    "tags": [
      "kỵ chuyển kỵ",
      "truy kỵ",
      "niên kỵ",
      "mệnh kỵ",
      "dừng chuyển kỵ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Kỵ",
    "content": "Kỵ Chuyển Kỵ: Cung A phi Kỵ vào cung B, rồi cung B chuyển Kỵ (nét đứt) sang cung C. Cần phân biệt \"Hóa\" (chủ động) và \"Chuyển\" (bị động tiếp nhận rồi truyền đi).\n\n3 điều kiện được phép Kỵ Chuyển Kỵ (KHÔNG bắt buộc đồng tinh diệu):\n1. Niên Kỵ tọa cung nào, cung đó đương nhiên chuyển Kỵ.\n2. Mệnh Kỵ tới cung nào, cung đó đương nhiên chuyển Kỵ.\n3. Truy Kỵ: Có thêm cung khác phi Kỵ nhập vào cung đó tiếp năng lượng.\n\n3 điều kiện dừng: (1) Hết Truy Kỵ; (2) Lặp vòng luẩn quẩn (trùng phục đường phi Kỵ ban đầu); (3) Cung đích có Tự Hóa Kỵ xuất."
  },
  {
    "id": "lp-005",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 11",
    "category": "Chuyển Kỵ",
    "title": "Quyền Chuyển Kỵ và Khoa Chuyển Kỵ",
    "tags": [
      "quyền chuyển kỵ",
      "khoa chuyển kỵ",
      "truy quyền",
      "lộc chuyển kỵ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Quyền",
    "content": "- Quyền Chuyển Kỵ: Không tồn tại độc lập. Phải đi nhờ trên \"chuyến tàu\" Lộc Chuyển Kỵ: tại các trạm Lộc chuyển tới, nếu có cung khác phi Hóa Quyền vào ĐÚNG TINH DIỆU đó (Truy Quyền đồng tinh diệu), thì Quyền được kẹp đi tiếp cùng Lộc Chuyển Kỵ.\n- Khoa Chuyển Kỵ: Không xét Khoa Chuyển Kỵ, vì năng lượng khởi phát ở Lộc, cực thịnh ở Quyền, thoái giảm ở Khoa và kết thúc ở Kỵ."
  },
  {
    "id": "lp-006",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 12",
    "category": "Phương Pháp Luận",
    "title": "Xuyến Liên Thể Dụng & Thang Đếm Kỵ (Lao – Bệnh – Phá – Bại)",
    "tags": [
      "xuyến liên thể dụng",
      "đồng cung tương bách",
      "lưỡng đầu kiến kỵ",
      "dụng xung phá thể",
      "đếm kỵ",
      "lao bệnh phá bại"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Kỵ",
    "content": "Xuyến Liên Thể Dụng nhóm các cung cùng bản chất thành Thể và các cung tác động thành Dụng (kèm Niên Lộc hoặc Niên Kỵ), rồi nối kết qua Lộc/Kỵ Chuyển Kỵ.\n\n3 hình thái Dụng gặp Thể bằng Kỵ:\n1. Đồng cung tương bách: Hai hay nhiều Kỵ dồn vào cùng 1 cung.\n2. Lưỡng đầu kiến Kỵ: Hai đầu trục đối xung đều có Kỵ.\n3. Dụng xung phá Thể: Kỵ của Dụng rơi vào đối cung của cung Thể.\n\nThang đếm Kỵ (không tính Tự Hóa Kỵ vào tổng điểm nhưng tính Lưu xuất Kỵ đối cung; nếu đường chuyển đè đường phi thì trừ 1):\n- 1 Kỵ: Lao (vất vả).\n- 2 Kỵ: Bệnh (mầm bất ổn).\n- 3 Kỵ: Phá (phá tán thành sự kiện).\n- 4 Kỵ: Bại (đổ vỡ nặng, đinh tài ly tán).\n- 5 Kỵ+: Đại hung."
  },
  {
    "id": "lp-007",
    "school": "luong_phai",
    "source": "Phi Tinh Lương Phái Hà Huy Phan (Phần 08) — Bài 3 & Bài 28",
    "category": "Phương Pháp Luận",
    "title": "8 Nguyên Tắc Phi Tinh Cơ Bản (Hà Huy Phan)",
    "tags": [
      "8 nguyên tắc",
      "âm dương tương hỗ",
      "thể dụng",
      "đồng loại tương xung",
      "phản cung kỵ",
      "nhỏ xung lớn"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "1. Âm Dương Tương Hỗ: Hai cung giao tiếp phi hóa thành một Thái Cực.\n2. Các Loại Âm Dương (Thể – Dụng): Mệnh là Thể, 11 cung là Dụng; Lộc Quyền Khoa đối cung là Chiếu (cát), Kỵ đối cung là Xung (hung).\n3. Đối đãi 11 cung với Mệnh: Lục thân Kỵ xung Mệnh chủ duyên bạc; Sự vật Kỵ xung Mệnh chủ phá tán.\n4. Đồng loại tương xung (Phản cung Kỵ): Dụng Kỵ xung cùng loại cung chức của Thể (Đại Quan Kỵ xung Bản Quan) ứng biến động mạnh.\n5. Đa tầng Dụng Kỵ xung Bản Mệnh: Càng nhiều tầng xung Mệnh càng hung.\n6. Tiểu quy Đại (Nhỏ xung Lớn): Tầng nhỏ nhập rồi xung đối cung Nguyên bàn tác động rất mạnh.\n7. Phục tượng giao dịch: Phi hóa gặp Niên hóa sẵn có thành Song tượng.\n8. Tự hóa thời gian: Phi hóa gặp Tự hóa mang ý niệm ứng số thời vận."
  },
  {
    "id": "lp-008",
    "school": "luong_phai",
    "source": "Phi Tinh Lương Phái Thực Chiến (Phần 07) — Bài 1",
    "category": "Phương Pháp Luận",
    "title": "20 Yếu Lĩnh Thực Chiến Phi Tinh Lương Phái",
    "tags": [
      "20 yếu lĩnh",
      "khẩu quyết",
      "nội cát ngoại hung",
      "thượng kỵ hạ lộc",
      "quyền không kỵ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Khẩu quyết trọng tâm trong 20 Yếu Lĩnh Lương Phái:\n- Cung, Tinh, Tượng phải kết hợp cả 3; 18 tinh diệu là chốt chặn sự kiện.\n- Đồng loại tương xung xét trước; phi hóa phải chạm về Mệnh hoặc Tứ Hóa nguyên thủy mới thành sự kiện.\n- Nội cát ngoại hung: Cùng Tứ Hóa, rơi Ngã cung là cát, rơi Tha cung là hung.\n- Phủ trên xuống dưới là kế hoạch chủ động; kích dưới lên trên là sự cố bị động.\n- Thượng Kỵ hạ Lộc như \"gió vào nhà trống\"; Kỵ dưới Lộc trên là \"thế thân bằng của\" (của đi thay người).\n- Quyền không có Kỵ là \"quyền rơm vạ đá\" (thiếu mưu sâu, khó bền); Lộc không có Khoa là danh lợi phù hoa.\n- Thuận hành bền vững nhưng chậm; nghịch phá bùng phát nhanh nhưng cần cứu cánh."
  },
  {
    "id": "lp-009",
    "school": "luong_phai",
    "source": "Phi Tinh Lương Phái Hà Huy Phan (Phần 08) — Bài 11",
    "category": "Tứ Hóa Cơ Bản",
    "title": "8 Hình Thái Phi Kỵ trong Phi Cung Lương Phái",
    "tags": [
      "8 loại phi kỵ",
      "đồng loại tương xung",
      "hỗ xung kỵ",
      "trùng kỵ",
      "tam hợp kỵ",
      "phản kỵ",
      "kỵ nhập đồng loại"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Kỵ",
    "content": "8 hình thái Phi Kỵ định vị không gian – thời gian ứng nghiệm:\n1. Đồng loại tương xung: Cùng loại cung chức tầng này Kỵ xung tầng kia.\n2. Hỗ xung Kỵ: Nguyên bàn và Đại vận cùng chức Kỵ nhập đối cung của nhau.\n3. Trùng điệp Kỵ: Nguyên bàn và Đại vận cùng Kỵ hội nhập một cung.\n4. Tam hợp Kỵ (Nhất cung gian xảo): Hai Kỵ nhập xung tạo thế Tam hợp, góc còn lại là cửa thoát/phát sự việc.\n5. Phản Kỵ: Hai tầng cùng chức Kỵ xung thẳng lẫn nhau (nguy cơ cao).\n6. Kỵ nhập đồng loại: Đại Tài Kỵ nhập Bản Tài (thu tàn rồi mới đạt được).\n7. Đơn Kỵ: Kỵ đơn lẻ chờ Lưu niên trùng điểm kích phát.\n8. Xung Mệnh cung: Mọi Kỵ xung thẳng Mệnh cung đều là hung tượng."
  },
  {
    "id": "lp-010",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 17",
    "category": "Tự Hóa",
    "title": "Tượng Lộc Xuất và Tượng Kỵ Xuất (3 Dạng Xuất Lộ)",
    "tags": [
      "lộc xuất",
      "kỵ xuất",
      "lưu xuất lộc",
      "lưu xuất kỵ",
      "tự hóa kỵ xuất",
      "thiên di",
      "phụ mẫu"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tự Hóa",
    "content": "Tượng Xuất là hiện tượng năng lượng (Lộc hoặc Kỵ) bộc lộ, phát tán ra bên ngoài, gồm 3 loại:\n1. Phi Lộc/Kỵ nhập Thiên Di (ngoài của Mệnh) hoặc Phụ Mẫu (ngoài của Tật Ách).\n2. Lưu xuất Lộc/Kỵ: Phi thẳng sang đối cung trên cùng trục.\n3. Tự Hóa Lộc/Kỵ xuất (ly tâm tại bản cung).\n\nTrong chuỗi Xuyến Liên, một cung có tượng Xuất sẽ làm dòng Lộc hoặc Kỵ rò rỉ lộ ra ngoài. Lộc xuất biểu lộ cái tốt, tài hoa ra ngoài; Kỵ xuất biểu lộ cái xấu, tâm tính bộc trực hoặc cung đó tự tách rời khỏi 11 cung còn lại."
  },
  {
    "id": "lp-011",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 13 & Hà Huy Phan — Bài 1, 3",
    "category": "Tứ Hóa Cơ Bản",
    "title": "Lộc Kỵ Hợp Tham Đồng Tinh Diệu (Lộc Kỵ Thành Đôi)",
    "tags": [
      "lộc kỵ hợp tham",
      "lộc kỵ thành song lộc",
      "lộc kỵ thành song kỵ",
      "tự hóa lộc xuất",
      "tự hóa kỵ xuất"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Khi cung A phi Lộc và cung C phi Kỵ vào CÙNG MỘT TINH DIỆU X tại cung B:\n- Toàn bộ Ngã cung (hoặc Tha giúp Ngã như Thiên Di/Phúc phi Lộc vào Điền có Niên Kỵ): \"Lộc Kỵ thành Song Lộc\" (có lợi).\n- Tha cung phi Kỵ cướp vào chỗ Ngã cung phi Lộc (Nô phi Kỵ vào Tài có Mệnh Lộc) hoặc Ngã phi Lộc vào Tha có Niên Kỵ: \"Lộc Kỵ thành Song Kỵ\" (tổn thất gấp đôi).\n\nBiến thể Tự Hóa (cùng sao):\n- A phi Kỵ nhập B mà B Tự Hóa Lộc xuất: A thu lợi (Song Lộc), B sơ suất tổn thất (Song Kỵ).\n- A phi Lộc nhập B mà B Tự Hóa Kỵ xuất: A tổn thất (Song Kỵ), B được lợi (Song Lộc)."
  },
  {
    "id": "lp-012",
    "school": "luong_phai",
    "source": "Phi Tinh Lương Phái Hà Huy Phan (Phần 08) — Bài 27",
    "category": "Phương Pháp Luận",
    "title": "Song Tinh Bính Cung & Nghịch Thủy Kỵ",
    "tags": [
      "song tinh bính cung",
      "song hóa tinh đồng cung",
      "nghịch thủy kỵ",
      "cùng thiên can"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Song Tinh Bính Cung xảy ra khi 2 cung vị có CÙNG Thiên Can (cặp Tý–Dần hoặc Sửu–Mão) cùng phi Hóa Lộc/Quyền/Khoa/Kỵ vào CÙNG MỘT TINH DIỆU tại một cung đích.\n\nQuy tắc Nghịch Thủy Kỵ: Nếu một trong hai cung phát xạ có quan hệ ĐỐI XUNG với cung nhận, nó tạo thế chặn hung thành cát. Ví dụ Phu Thê (Tân) và Tài Bạch (Tân) cùng phi Văn Xương Kỵ nhập Phúc Đức (đối cung của Tài): nhờ phối ngẫu trợ lực mà đắc tài (cát). Nếu không có thế đối cung ngăn cản (như cùng phi nhập Điền Trạch) thì thành vì phối ngẫu mà phá tài."
  },
  {
    "id": "lp-013",
    "school": "luong_phai",
    "source": "Phi Tinh Lương Phái Hà Huy Phan (Phần 08) — Bài 1",
    "category": "Tứ Hóa Cơ Bản",
    "title": "Song Hóa Đồng Cung: 6 Cặp Giao Hội tại Một Cung",
    "tags": [
      "song hóa đồng cung",
      "lộc quyền",
      "lộc khoa",
      "quyền khoa",
      "quyền kỵ",
      "khoa kỵ"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "6 cặp Song Hóa đồng cung trong Lương Phái:\n1. Lộc + Quyền: Điều kiện tối ưu (cơ hội + năng lực thực thi), tạo sức mạnh phát triển.\n2. Lộc + Khoa: Lãng mạn, thư thái nhẹ nhàng, bền bỉ lâu dài.\n3. Lộc + Kỵ (cùng sao): Lộc Kỵ thành đôi — thành Song Lộc hoặc Song Kỵ tùy Ngã/Tha.\n4. Quyền + Khoa: Cương – nhu điều tiết, trong sáng tinh tế.\n5. Quyền + Kỵ: Hai khí cương tranh chấp, cố chấp, hiếu thắng, vất vả chủ quan.\n6. Khoa + Kỵ: Nhu gặp Cương sinh do dự, khó nắm khó buông, sự việc rối rắm."
  },
  {
    "id": "lp-014",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 14, 15, 16",
    "category": "Khái Niệm Cốt Lõi",
    "title": "Lai Nhân Cung, Cung Tính Cách (Mệnh–Tật–Phúc) & Cung Căn Khí (Phúc–Di–Tử)",
    "tags": [
      "lai nhân cung",
      "cung tính cách",
      "cung căn khí",
      "mệnh tật phúc",
      "phúc di tử"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "1. Lai Nhân Cung: Cung có Thiên Can trùng Can năm sinh (tính từ Dần trở đi; trùng Tý–Dần chọn Dần, trùng Sửu–Mão chọn Mão). Là cội rễ nhân quả của lá số.\n2. Cung Tính Cách (Mệnh–Tật–Phúc): Mệnh là ý thức ngoài; Tật là bản năng ẩn trong; Phúc là tầng sâu tâm thức. Nhiều Lộc lạc quan sáng tạo; nhiều Kỵ thực tế đa nghi.\n3. Cung Căn Khí (Phúc–Di–Tử): Phản ánh phúc báo tiên thiên, năng khiếu bẩm sinh, tài hoa. Nhiều Lộc dễ có tài hoa và may mắn tự nhiên; nhiều Kỵ nghiệp quả dày, thành công muộn."
  },
  {
    "id": "lp-015",
    "school": "luong_phai",
    "source": "Phi Tinh Chu Nhật Huy (Phần 06) — Bài 12, 18, 20, 21, 22 & Phần 07, 08",
    "category": "Phương Pháp Luận",
    "title": "Chuyên Đề Luận Sự Lương Phái: Gia Đạo, Hôn Nhân, Tài Lộc, Thi Cử, Hình Ngục, Thọ Nguyên",
    "tags": [
      "gia đạo hưng suy",
      "hôn nhân",
      "tài lộc",
      "học hành",
      "quan phi",
      "thọ nguyên",
      "xem vận 3 tầng"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "- Gia đạo hưng suy: Thể Điền Trạch + Dụng Mệnh–Phúc–Di–Niên Kỵ; 3+ Kỵ phá (đặc biệt Kỵ xung Điền) là gia đạo bất hưng.\n- Hôn nhân & Đào hoa: Phu Thê–Điền–Phụ Mẫu (Quan ngoại tình, Tử sau hôn nhân), Liêm–Tham–Âm–Cự.\n- Tài lộc: Tài (tiền mặt), Huynh Đệ (tài khố), Điền (BĐS). Tài/Điền kỵ xung Mệnh hoặc Tài phi Kỵ Nô Bộc (xung Huynh) dễ thủng kho.\n- Học hành: Phụ Mẫu (học hành vị) + Nô Bộc (cạnh tranh) + Thiên Di (trí tuệ).\n- Thị phi & Hình ngục: Thiên Di–Phụ Mẫu–Nô Bộc–Tử Tức hội Cự/Liêm/Xương/Khúc Kỵ đánh vào Tật–Điền.\n- Thọ nguyên & Tai nạn: Phúc–Di–Tử–Tật hội Điền Trạch.\n- Xem vận 3 tầng: Mệnh 1–2–3 và cung sự việc 1–2–3 (Nguyên bàn – Đại vận – Lưu niên)."
  },
  {
    "id": "s672-001",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tinh Diệu Giảng Nghĩa",
    "category": "Khái Niệm Cốt Lõi",
    "title": "18 Sao Phi Tinh Tượng Nghĩa (Tử Vi đến Tả Hữu Xương Khúc)",
    "tags": [
      "18 sao",
      "tinh diệu tượng nghĩa",
      "tử vi",
      "thiên cơ",
      "thái dương",
      "vũ khúc",
      "thiên đồng",
      "liêm trinh",
      "thái âm",
      "tham lang",
      "cự môn",
      "thiên lương",
      "thất sát",
      "phá quân",
      "xương khúc",
      "tả hữu"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Sách 672 quy gọn 18 sao Phi Tinh thành tính chất và vật tượng cốt lõi:\n- Tử Vi (Kỷ Thổ): Đế tọa, thọ tinh, giải ách, đồ quý, nhà cao tầng.\n- Thiên Cơ (Ất Mộc): Thiện/Trí, dịch mã, máy móc xe nhỏ, gân cốt thần kinh, tôn giáo.\n- Thái Dương (Bính Hỏa): Quang minh bác ái, dịch mã, chính trị, truyền thông điện lực, đầu–tim–mắt, cha–chồng–con trai.\n- Vũ Khúc (Tân Kim): Chính tài tinh, cương nghị cô quả, ngân hàng tài chính, kim loại, ngực phổi răng xương sỏi.\n- Thiên Đồng (Nhâm Thủy): Phúc/Thọ tinh, phong thủy dịch lý, ẩm thực phục vụ, nước chảy, tiêu hóa tiết niệu tai.\n- Liêm Trinh (Đinh Hỏa): Tù tinh & Đào hoa tinh, pháp luật quân cảnh, giải trí, thiên tài đầu cơ, máu–viêm nhiễm–u nhọt.\n- Thiên Phủ (Mậu Thổ): Lộc khố, đất đai, nuôi dưỡng, tỳ vị.\n- Thái Âm (Quý Thủy): Điền trạch chủ, mẹ–vợ, dịch mã, khách sạn thẩm mỹ, kinh nguyệt–mắt–da.\n- Tham Lang (Giáp Mộc/Quý Thủy): Đào hoa, tu luyện ngũ thuật, thiên tài đầu cơ, gan thận.\n- Cự Môn (Quý Thủy): Ám diệu, khẩu thiệt thị phi, nhà cửa hộ tịch, thuốc tây, cống ngầm.\n- Thiên Tướng (Nhâm Thủy): Ấn tinh hòa giải, ẩm thực, luật sư, thọ tinh.\n- Thiên Lương (Mậu Thổ): Ấm/Thọ tinh, đông y thuốc bắc, bảo hiểm chứng khoán, thanh cao.\n- Thất Sát (Canh Kim): Túc sát, quân cảnh, cơ giới nặng.\n- Phá Quân (Quý Thủy): Phá hao, hải vận, chợ, kho hàng, thợ xây.\n- Văn Xương (Tân Kim): Khoa giáp, hợp đồng chi phiếu, phế quản thần kinh.\n- Văn Khúc (Quý Thủy): Tài hoa ăn nói, nhân duyên, tiết niệu thần kinh.\n- Tả Phù (Mậu Thổ) & Hữu Bật (Quý Thủy): Trợ thiện quý nhân, thư ký hòa giải tài xế."
  },
  {
    "id": "s672-002",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Nhận Thức & Bảng 10 Thiên Can",
    "category": "Tứ Hóa Cơ Bản",
    "title": "Tứ Tượng Tứ Hóa (Xuân–Hạ–Thu–Đông) & Bảng Tứ Hóa 10 Can",
    "tags": [
      "tứ hóa 10 can",
      "xuân hạ thu đông",
      "đơn kỵ",
      "song kỵ",
      "tam kỵ",
      "tứ kỵ",
      "can canh"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Lương Nhược Du lấy Lạc Thư hậu thiên phối 4 mùa:\n- Lộc (Thiếu Dương – Xuân – Mộc): Sinh phát, hy vọng, vui sướng, duyên mới, hưởng thụ.\n- Quyền (Thái Dương – Hạ – Hỏa): Tự tin, hoài bão, lãnh đạo, bành trướng, cương quyết.\n- Khoa (Thiếu Âm – Thu – Kim): Danh tiếng, quý nhân, hòa hoãn, văn chất, do dự.\n- Kỵ (Thái Âm – Đông – Thủy): Thu tàng, thủ thành, trung trinh, câu nệ, lao lực, thiếu nợ, thị phi.\n\nMức độ Kỵ: Đơn Kỵ là thủ thành/thiếu nợ (ở Tam hợp Mệnh & Điền không luận là mất; ở Tam hợp Giao Hữu & Phúc mới luận mất); Song Kỵ bắt đầu phá bại; Tam Kỵ đại thế bất ổn; Tứ Kỵ đối mặt sinh tử đi ở.\n\nBảng Tứ Hóa 10 Can (Lương Phái): Giáp (Liêm Phá Vũ Dương) · Ất (Cơ Lương Tử Âm) · Bính (Đồng Cơ Xương Liêm) · Đinh (Âm Đồng Cơ Cự) · Mậu (Tham Âm Bật Cơ) · Kỷ (Vũ Tham Lương Khúc) · Canh (Dương Vũ Âm Đồng — chú ý nhiều sách ghi Canh Nhật Vũ Đồng Âm) · Tân (Cự Dương Khúc Xương) · Nhâm (Lương Tử Phụ Vũ) · Quý (Phá Cự Âm Tham)."
  },
  {
    "id": "s672-003",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Phi Tinh 12 Cung Mở Đầu",
    "category": "Phương Pháp Luận",
    "title": "Nguyên Tắc Hồi Quy Thái Cực & Thể – Dụng trong Sách 672",
    "tags": [
      "hồi quy thái cực",
      "hóa xuất",
      "hóa nhập",
      "tự hóa xuất",
      "672 tượng"
    ],
    "cungFrom": "",
    "cungTo": "",
    "hoa": "Tứ Hóa",
    "content": "Nguyên tắc cốt lõi để đọc 672 Tượng của Lương Nhược Du:\n\n1. Hóa xuất là Nhân cung, Hóa nhập là Quả vị. Mệnh cung là \"tuyệt đối Thái Cực\", luận bất kỳ việc gì cũng không được bỏ qua Tứ Hóa của Mệnh cung.\n2. Quy tắc \"Hồi quy Thái Cực\": Lấy cung hóa xuất làm Dụng (cung hạ thủ để hỏi việc), còn cung hóa nhập quay về bản mệnh tĩnh bàn để đọc tượng nghĩa (Thể). Ví dụ Huynh Đệ phi Kỵ nhập Thiên Di: luận anh em ngay thẳng thật thà (theo tượng Thiên Di), chứ không di cung thành Huynh Đệ lao lực.\n3. Phàm Tự Hóa đều xưng là \"Xuất\" (tự tiêu tán): dễ dụng tình rồi thờ ơ, thiếu nguyên tắc giữ vững; Tự Hóa Lộc xuất như giơ tiền ra ngoài dễ gặp nạn; Tự Hóa Kỵ xuất âm thầm tiêu tán thành trống rỗng."
  },
  {
    "id": "s672-sn-menh",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Mệnh",
    "tags": [
      "sinh niên lộc nhập mệnh",
      "sinh niên quyền nhập mệnh",
      "sinh niên khoa nhập mệnh",
      "sinh niên kỵ nhập mệnh",
      "niên hóa mệnh",
      "mệnh"
    ],
    "cungFrom": "",
    "cungTo": "menh",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Mệnh: Theo Sách 672 (Lương Nhược Du): Khi cung Mệnh nhận Sinh Niên Hóa Lộc (hoặc nhận Phi Lộc tốt hội tụ), bản tính thường lạc quan, tùy duyên, ít chấp nhặt nên dễ hòa đồng và có nhân duyên tốt (do Mệnh 1–6 Cộng Tông với Nô Bộc). Đời sống ít phải lo cơm áo quá mức; trong gia đình cũng dễ sống hòa thuận (vì Mệnh đóng vai trò cung Phúc Đức của Phu Thê).\n\n• Sinh Niên Quyền nhập Mệnh: Theo Sách 672 & Khâm Thiên: Khi cung Mệnh mang Sinh Niên Hóa Quyền (hoặc nhận Phi Quyền tốt), bản thân giàu chủ kiến, tự tin, năng động, thích tự chủ và dám mở lối tiên phong. Cách cục tốt dễ nắm quyền điều hành; nếu hội thêm Hóa Kỵ dễ trở nên cứng nhắc, khó tiếp thu góp ý.\n\n• Sinh Niên Khoa nhập Mệnh: Theo Sách 672: Khi cung Mệnh mang Sinh Niên Hóa Khoa, khí chất thường thanh tú, ôn hòa, cư xử nhã nhặn có văn hóa, trọng danh dự và khi gặp biến cố dễ có quý nhân hoặc tri thức giúp hóa giải.\n\n• Sinh Niên Kỵ nhập Mệnh: Theo Sách 672: Khi cung Mệnh nhận Sinh Niên Hóa Kỵ (hoặc Phi Kỵ nặng), tâm tính hướng nội, kín đáo, hay giữ chuyện trong lòng, dễ tự suy nghĩ nhiều và cố chấp khó buông bỏ. Cách cục tốt thì chuyên tâm chịu khó; cách cục kém dễ tự tạo áp lực, nóng nảy hoặc nghi kỵ (cung Phúc Đức tọa Kỵ cũng luận tương tự)."
  },
  {
    "id": "s672-sn-phu_mau",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Phụ Mẫu",
    "tags": [
      "sinh niên lộc nhập phụ mẫu",
      "sinh niên quyền nhập phụ mẫu",
      "sinh niên khoa nhập phụ mẫu",
      "sinh niên kỵ nhập phụ mẫu",
      "niên hóa phụ mẫu",
      "phụ mẫu"
    ],
    "cungFrom": "",
    "cungTo": "phu_mau",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Phụ Mẫu: Theo Sách 672 (Lương Nhược Du): Khi cung Phụ Mẫu có Sinh Niên Hóa Lộc (hoặc Phi Lộc tốt), diện mạo thường ôn hòa lễ độ, duyên với cha mẹ và trưởng bối tốt đẹp, dễ được cha mẹ che chở và cấp trên đề bạt. Vì Phụ Mẫu là \"Văn thư / Quang minh vị\", Lộc ở đây rất lợi cho học hành, thi cử và công chức; tuy nhiên cần tránh thói khen ngợi xã giao thiếu chân thành.\n\n• Sinh Niên Quyền nhập Phụ Mẫu: Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Quyền, cha mẹ là người có chủ kiến mạnh và bản thân có lợi thế học chuyên môn sâu, thi cử, công vụ (nên trau dồi học thuật bài bản để tăng sức thuyết phục). Mặt trái khi cách cục kém là dễ bộc trực, sắc bén, ăn nói thiếu nhún nhường với người trên.\n\n• Sinh Niên Khoa nhập Phụ Mẫu: Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Khoa, khí chất nhã nhặn, khiêm tốn, giao tiếp lịch sự và có nề nếp lễ giáo tốt với trưởng bối.\n\n• Sinh Niên Kỵ nhập Phụ Mẫu: Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Kỵ, cảm xúc vui giận dễ lộ ra ngoài khiến trưởng bối khó hài lòng, duyên với cha mẹ hoặc cấp trên dễ có khoảng cách/cố chấp. Cách cục tốt thì hiếu thuận, ham đọc sách nghiên cứu; đi học thi cử đòi hỏi nỗ lực thực chất từng bước."
  },
  {
    "id": "s672-sn-phuc_duc",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Phúc Đức",
    "tags": [
      "sinh niên lộc nhập phúc đức",
      "sinh niên quyền nhập phúc đức",
      "sinh niên khoa nhập phúc đức",
      "sinh niên kỵ nhập phúc đức",
      "niên hóa phúc đức",
      "phúc đức"
    ],
    "cungFrom": "",
    "cungTo": "phuc_duc",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Phúc Đức: Theo Sách 672 (Lương Nhược Du): Khi cung Phúc Đức có Sinh Niên Hóa Lộc, tinh thần lạc quan, ít so đo, phúc báo hậu thuẫn tốt nên gặp nạn dễ có chống đỡ, hậu vận sung túc và ít bệnh mãn tính. Do Phúc Đức xung chiếu Tài Bạch, Lộc ở đây giúp dòng tiền có nguồn bồi đắp, hợp nghề sáng tạo, tâm linh, du lịch hoặc giải trí (tránh tính buông lỏng thiếu kiên trì).\n\n• Sinh Niên Quyền nhập Phúc Đức: Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Quyền, ý chí tự tin, cầu tiến, trọng chất lượng đời sống và hợp nghề chuyên môn kỹ thuật cao, dễ có thu nhập lớn. Cần tiết chế tính sĩ diện, tham việc hoặc chi tiêu xa hoa.\n\n• Sinh Niên Khoa nhập Phúc Đức: Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Khoa, tâm tính điềm đạm, thanh tĩnh, biết tu tâm dưỡng tính, trọng chiều sâu nội tâm và gặp việc gấp dễ có quý nhân cứu giải.\n\n• Sinh Niên Kỵ nhập Phúc Đức: Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Kỵ (do xung Tài Bạch), dễ chi tiền cho sở thích cá nhân hoặc suy nghĩ nặng nề, cố chấp. Hợp các nghề nghiên cứu, thiết kế, kỹ thuật, kế toán, môi giới hoặc dịch vụ (tránh đầu cơ, đánh bạc, giữ hàng tồn kho lớn để bảo toàn nguồn phúc)."
  },
  {
    "id": "s672-sn-dien_trach",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Điền Trạch",
    "tags": [
      "sinh niên lộc nhập điền trạch",
      "sinh niên quyền nhập điền trạch",
      "sinh niên khoa nhập điền trạch",
      "sinh niên kỵ nhập điền trạch",
      "niên hóa điền trạch",
      "điền trạch"
    ],
    "cungFrom": "",
    "cungTo": "dien_trach",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Điền Trạch: Theo Sách 672 (Lương Nhược Du): Khi Điền Trạch có Sinh Niên Hóa Lộc, gia đình hòa thuận, được hưởng phúc ấm tổ nghiệp, cha mẹ sống thọ và có duyên sớm sở hữu bất động sản hoặc kinh doanh ngay tại nhà. Nữ mệnh dễ vượng gia đạo.\n\n• Sinh Niên Quyền nhập Điền Trạch: Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Quyền, gia thế vững vàng hoặc bản thân tự tay gây dựng điền sản tốt, nhà cửa rộng rãi khang trang, thích hợp tự mở cơ sở kinh doanh, cho thuê hoặc làm bất động sản.\n\n• Sinh Niên Khoa nhập Điền Trạch: Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Khoa, nếp nhà thanh nhã, gia phong nề nếp, đời sống vật chất bình dị nhưng ít tranh chấp.\n\n• Sinh Niên Kỵ nhập Điền Trạch: Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Kỵ (Điền là kho giữ của 1–6 với Tài Bạch), sinh hoạt gia đình dễ có áp lực hoặc nhà cửa khiêm tốn, nhưng hợp lối sống tiết kiệm, giữ thành quả chắc chắn (\"tích tiểu thành đại\"), đi làm hưởng lương ổn định hoặc bán lẻ."
  },
  {
    "id": "s672-sn-quan_loc",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Quan Lộc",
    "tags": [
      "sinh niên lộc nhập quan lộc",
      "sinh niên quyền nhập quan lộc",
      "sinh niên khoa nhập quan lộc",
      "sinh niên kỵ nhập quan lộc",
      "niên hóa quan lộc",
      "quan lộc"
    ],
    "cungFrom": "",
    "cungTo": "quan_loc",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Quan Lộc: Theo Sách 672 (Lương Nhược Du): Khi Quan Lộc có Sinh Niên Hóa Lộc, công việc thường thuận lợi, đơn hàng đều đặn, chức vụ như ý và phối ngẫu cũng có duyên xã giao tốt (do Quan Lộc là Thiên Di của Phu Thê). Đồng thời cần giữ ranh giới tình cảm nơi công sở.\n\n• Sinh Niên Quyền nhập Quan Lộc: Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Quyền, năng lực làm việc mạnh mẽ, ứng biến nhanh, hợp lãnh đạo, mở rộng kinh doanh hoặc làm chuyên môn kỹ thuật cao; phối ngẫu cũng tháo vát đảm đang.\n\n• Sinh Niên Khoa nhập Quan Lộc: Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Khoa, công danh có quý nhân nâng đỡ (do Quan là cung khí số vận trình), tác phong điềm đạm vững vàng, hợp công tác văn phòng, hoạch định kế hoạch (tránh do dự lỡ cơ hội).\n\n• Sinh Niên Kỵ nhập Quan Lộc: Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Kỵ, công việc thường bận rộn áp lực, hay phải tự tay làm hết mọi khâu, thích hợp đi làm hưởng lương ổn định hoặc kinh doanh tiền mặt quay vòng nhanh. Vì Kỵ ở Quan xung Phu Thê, cần tránh để áp lực việc làm lạnh nhạt đời sống vợ chồng."
  },
  {
    "id": "s672-sn-no_boc",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Nô Bộc",
    "tags": [
      "sinh niên lộc nhập nô bộc",
      "sinh niên quyền nhập nô bộc",
      "sinh niên khoa nhập nô bộc",
      "sinh niên kỵ nhập nô bộc",
      "niên hóa nô bộc",
      "nô bộc"
    ],
    "cungFrom": "",
    "cungTo": "no_boc",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Nô Bộc: Theo Sách 672 (Lương Nhược Du): Khi Nô Bộc có Sinh Niên Hóa Lộc, đối nhân xử thế hài hòa, nhiều bạn bè trợ giúp và thi cử thuận lợi (Nô là cung cạnh tranh). Vì Nô Bộc là 1–6 Cộng Tông của Phu Thê nên phối ngẫu dễ tính, có phúc; tuy nhiên chi tiêu giao tế khá thoáng, cần chú ý kiểm soát tài chính.\n\n• Sinh Niên Quyền nhập Nô Bộc: Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Quyền, dễ kết giao với bạn bè và cộng sự giỏi giang, sức cạnh tranh thi cử mạnh. Lưu ý nếu Nô Bộc phi Kỵ phản lại Ngã cung thì bạn bè giỏi lại trở thành đối thủ đáng gờm.\n\n• Sinh Niên Khoa nhập Nô Bộc: Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Khoa, bạn bè đa phần lịch sự, giữ tình nghĩa quân tử lâu dài, ít giao du với người bất hảo.\n\n• Sinh Niên Kỵ nhập Nô Bộc: Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Kỵ (xung Huynh Đệ là kho tiền mặt), bản thân trọng nghĩa khinh tài nên dễ hao tiền vì bạn bè, khả năng giữ tiền tiết kiệm kém hơn và bất lợi khi tranh đua, thi cử hoặc thăng chức."
  },
  {
    "id": "s672-sn-thien_di",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Thiên Di",
    "tags": [
      "sinh niên lộc nhập thiên di",
      "sinh niên quyền nhập thiên di",
      "sinh niên khoa nhập thiên di",
      "sinh niên kỵ nhập thiên di",
      "niên hóa thiên di",
      "thiên di"
    ],
    "cungFrom": "",
    "cungTo": "thien_di",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Thiên Di: Theo Sách 672 (Lương Nhược Du): Khi Thiên Di có Sinh Niên Hóa Lộc (Thiên Di là cung Biểu Tượng & Quả Báo), ra ngoài giao tiếp cởi mở, thân thiện, được quý nhân trợ giúp, nhiều cơ hội đi xa hoặc xuất ngoại cầu tài và hưởng hậu vận tốt. Hợp nghề ngoại giao, kinh doanh dịch vụ (tránh nể nang quá mức thiếu dứt khoát).\n\n• Sinh Niên Quyền nhập Thiên Di: Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Quyền, ra ngoài quyết đoán, năng động, ứng biến giỏi và dễ đạt chức vị hoặc thu nhập tốt trong môi trường chuyên môn. Nếu cách cục kém cần tiết chế sự sắc bén, nóng nảy kẻo chuốc va chạm.\n\n• Sinh Niên Khoa nhập Thiên Di: Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Khoa, hình tượng bên ngoài nho nhã, thanh tú, giao tiếp có chừng mực (tránh quá cầu kỳ hình thức).\n\n• Sinh Niên Kỵ nhập Thiên Di: Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Kỵ (xung thẳng về Mệnh), tính cách thẳng thắn, chất phác, không giỏi khéo léo lấy lòng hay nhìn sắc mặt người khác, tuổi trẻ khó phát sớm nên hợp đi làm ổn định và tránh đầu cơ may rủi. Cách cục kém dễ gặp tai nạn bất ngờ ngoài đường hoặc bệnh nghiệp."
  },
  {
    "id": "s672-sn-tat_ach",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Tật Ách",
    "tags": [
      "sinh niên lộc nhập tật ách",
      "sinh niên quyền nhập tật ách",
      "sinh niên khoa nhập tật ách",
      "sinh niên kỵ nhập tật ách",
      "niên hóa tật ách",
      "tật ách"
    ],
    "cungFrom": "",
    "cungTo": "tat_ach",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Tật Ách: Theo Sách 672 (Lương Nhược Du): Khi Tật Ách có Sinh Niên Hóa Lộc, tâm tình dễ chịu, đời sống vật chất đầy đủ và ít mắc bệnh mãn tính đau đớn; do Tật Ách là Điền Trạch của Quan Lộc nên môi trường làm việc thoải mái, quan hệ với cha mẹ và bạn đời cũng hòa nhã (lưu ý tránh lười vận động dễ tăng cân).\n\n• Sinh Niên Quyền nhập Tật Ách: Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Quyền, thể chất cường tráng, sức đề kháng tốt và ưa vận động; cha thường có cá tính mạnh, quyết đoán. Cần đề phòng té ngã, va chạm hoặc chấn thương khi hoạt động mạnh.\n\n• Sinh Niên Khoa nhập Tật Ách: Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Khoa, cử chỉ nho nhã, ít cực đoan và khi ốm đau dễ gặp thầy gặp thuốc tốt.\n\n• Sinh Niên Kỵ nhập Tật Ách: Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Kỵ, bản thân chăm chỉ chịu khó, ít khi nhàn rỗi (thể hình khó béo phì), hay làm thêm giờ và cha thường là người thật thà phúc hậu. Nếu cách cục xấu mới cần chú ý lao lực hoặc bệnh tích tụ âm thầm."
  },
  {
    "id": "s672-sn-tai_bach",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Tài Bạch",
    "tags": [
      "sinh niên lộc nhập tài bạch",
      "sinh niên quyền nhập tài bạch",
      "sinh niên khoa nhập tài bạch",
      "sinh niên kỵ nhập tài bạch",
      "niên hóa tài bạch",
      "tài bạch"
    ],
    "cungFrom": "",
    "cungTo": "tai_bach",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Tài Bạch: Theo Sách 672 (Lương Nhược Du): Khi Tài Bạch có Sinh Niên Hóa Lộc, duyên với tiền bạc rất tốt, dễ kiếm tiền qua kinh doanh dịch vụ và ít lo thiếu thốn; hôn nhân đối đãi êm ấm (vì Tài là Phu Thê của Phu Thê) và cha mẹ ít bệnh tật. Hợp Quyền hội để mở rộng quy mô hoặc Khoa hội để giữ nguồn tài bền.\n\n• Sinh Niên Quyền nhập Tài Bạch: Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Quyền, năng lực kiếm tiền mạnh mẽ, hợp nghề phát triển thị trường, quản lý, hưởng hoa hồng hoặc chuyên môn kỹ thuật thu nhập cao; cha mẹ khỏe mạnh, có năng lực.\n\n• Sinh Niên Khoa nhập Tài Bạch: Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Khoa, thu nhập vừa đủ ổn định, xoay vòng các khoản nhỏ thuận lợi, hợp tích tiểu thành đại hoặc đi làm công ăn lương.\n\n• Sinh Niên Kỵ nhập Tài Bạch: Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Kỵ, tiền kiếm vất vả hoặc phải lao tâm tính toán nhiều, nên hợp công việc hưởng lương cố định, bán lẻ tiền mặt thu hồi ngay (tránh giữ hàng lâu hoặc mạo hiểm đầu cơ)."
  },
  {
    "id": "s672-sn-tu_tuc",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Tử Tức",
    "tags": [
      "sinh niên lộc nhập tử tức",
      "sinh niên quyền nhập tử tức",
      "sinh niên khoa nhập tử tức",
      "sinh niên kỵ nhập tử tức",
      "niên hóa tử tức",
      "tử tức"
    ],
    "cungFrom": "",
    "cungTo": "tu_tuc",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Tử Tức: Theo Sách 672 (Lương Nhược Du): Khi Tử Tức có Sinh Niên Hóa Lộc, có duyên con cái, con dễ nuôi và hiếu thuận; đồng thời thuận lợi hùn hạp làm ăn, ra ngoài nhiều cơ hội và hậu vận có chỗ dựa (vì Tử Tức 1–6 Cộng Tông với Phúc Đức). Cần giữ chừng mực trong chuyện đào hoa.\n\n• Sinh Niên Quyền nhập Tử Tức: Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Quyền, con cái cá tính mạnh và dễ thành đạt (dạy con tốn tâm sức), thuận hợp tác kinh doanh, xuất ngoại cầu tài và hậu vận tốt.\n\n• Sinh Niên Khoa nhập Tử Tức: Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Khoa, con cái thông minh, khôn khéo, văn nhã.\n\n• Sinh Niên Kỵ nhập Tử Tức: Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Kỵ (xung Điền Trạch), con cái thường cố chấp khó bảo, dễ ít ở chung nhà lâu dài và bản thân hay thay đổi chỗ ở, ít đứng tên bất động sản lớn; hậu vận cần chú trọng tu dưỡng phúc đức."
  },
  {
    "id": "s672-sn-phu_the",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Phu Thê",
    "tags": [
      "sinh niên lộc nhập phu thê",
      "sinh niên quyền nhập phu thê",
      "sinh niên khoa nhập phu thê",
      "sinh niên kỵ nhập phu thê",
      "niên hóa phu thê",
      "phu thê"
    ],
    "cungFrom": "",
    "cungTo": "phu_the",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Phu Thê: Theo Sách 672 (Lương Nhược Du): Khi Phu Thê có Sinh Niên Hóa Lộc, duyên khác giới vượng, phối ngẫu thông tình đạt lý, hôn nhân dễ êm ấm; sau kết hôn công việc và tiền bạc suôn sẻ hơn (do Lộc chiếu Quan Lộc và Phu Thê là Tài Bạch của Phúc Đức). Tuy nhiên nếu gặp đào hoa tinh cần tránh đa tình.\n\n• Sinh Niên Quyền nhập Phu Thê: Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Quyền, phối ngẫu cá tính mạnh (dễ tranh luận với nhau) nhưng công việc của bản thân lại được thúc đẩy mạnh mẽ (Quyền chiếu Quan Lộc), tài chính thuận lợi.\n\n• Sinh Niên Khoa nhập Phu Thê: Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Khoa, bạn đời thanh tú nho nhã, gia cảnh bình dị và tình cảm dù có trắc trở vẫn dễ vương vấn khó dứt.\n\n• Sinh Niên Kỵ nhập Phu Thê: Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Kỵ, bạn đời hoặc bản thân dễ cố chấp trong tình cảm, hôn nhân nhiều va chạm hoặc dây dưa khó dứt; do Kỵ xung Quan Lộc nên công việc cũng dễ biến động theo. Cần tránh đào hoa ngoài luồng và đầu cơ."
  },
  {
    "id": "s672-sn-huynh_de",
    "school": "sach_672",
    "source": "Sách 672 (Lương Nhược Du) — Tứ Hóa Năm Sinh Nhập 12 Cung",
    "category": "Sinh Niên Tứ Hóa",
    "title": "Sinh Niên Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) nhập Huynh Đệ",
    "tags": [
      "sinh niên lộc nhập huynh đệ",
      "sinh niên quyền nhập huynh đệ",
      "sinh niên khoa nhập huynh đệ",
      "sinh niên kỵ nhập huynh đệ",
      "niên hóa huynh đệ",
      "huynh đệ"
    ],
    "cungFrom": "",
    "cungTo": "huynh_de",
    "hoa": "Tứ Hóa",
    "content": "• Sinh Niên Lộc nhập Huynh Đệ: Theo Sách 672 (Lương Nhược Du): Khi Huynh Đệ có Sinh Niên Hóa Lộc, anh em hòa thuận tình thâm; vì Huynh Đệ là \"Thành tựu vị\" (1–6 của Quan Lộc) và \"Kinh tế vị\" nên sự nghiệp nhiều thuận lợi, dòng tiền xoay vòng tốt, gặp bế tắc vẫn có lối thoát, sức khỏe ổn định và duyên với mẹ tốt.\n\n• Sinh Niên Quyền nhập Huynh Đệ: Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Quyền, anh em dễ có thành tựu (thường có anh lớn hoặc mẹ năng lực mạnh), bản thân làm ăn tích cực, thăng tiến tốt và thể lực khỏe mạnh.\n\n• Sinh Niên Khoa nhập Huynh Đệ: Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Khoa, anh em có học thức nhã nhặn; thu nhập tuy không quá cao nhưng biết quản lý tài sản tốt, kinh tế bình hòa, hợp đi làm ổn định và giữ nếp dưỡng sinh.\n\n• Sinh Niên Kỵ nhập Huynh Đệ: Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Kỵ, thu nhập hoặc tiền tích lũy bị siết chặt nên cần sống tiết kiệm, tự thân làm lấy nhiều việc (\"tích tiểu thành đại\"); do xung Nô Bộc nên bạn bè không nhiều, thích sự yên tĩnh kín đáo."
  }
];

  // Bảng 12 cung Phi Hóa chuẩn Sách 672 Tướng Lương Nhược Du (576 Tượng Phi Hóa & Tự Hóa + 48 Sinh Niên)
  const PALACES12 = [
  {
    "id": "menh",
    "name": "Cung Mệnh",
    "shortDesc": "Thái Cực điểm và trung tâm toàn mệnh bàn (\"vạn biến bất ly tông\"). Chủ về tinh thần, ý chí, thiên tính, suy tính và hỉ nộ ái ố của bản thân (\"Ta\" / \"Cái tôi\"). Thuộc Tam hợp Mệnh (hữu vi) và Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Mệnh mang tượng tự phát lộ rồi tiêu tán (\"Xuất\"): Tự Lộc dễ phóng khoáng thiếu nguyên tắc; Tự Quyền bộc phát nhanh nhưng thiếu bền; Tự Khoa dễ do dự; Tự Kỵ buông xuôi nhanh nhưng thiếu kiên định. Ngược lại, Tự Hóa Hướng Tâm (+) từ Thiên Di chiếu về sẽ bổ trợ thiết thực cho bản mệnh.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi cung Mệnh nhận Sinh Niên Hóa Lộc (hoặc nhận Phi Lộc tốt hội tụ), bản tính thường lạc quan, tùy duyên, ít chấp nhặt nên dễ hòa đồng và có nhân duyên tốt (do Mệnh 1–6 Cộng Tông với Nô Bộc). Đời sống ít phải lo cơm áo quá mức; trong gia đình cũng dễ sống hòa thuận (vì Mệnh đóng vai trò cung Phúc Đức của Phu Thê).",
      "quyen": "Theo Sách 672 & Khâm Thiên: Khi cung Mệnh mang Sinh Niên Hóa Quyền (hoặc nhận Phi Quyền tốt), bản thân giàu chủ kiến, tự tin, năng động, thích tự chủ và dám mở lối tiên phong. Cách cục tốt dễ nắm quyền điều hành; nếu hội thêm Hóa Kỵ dễ trở nên cứng nhắc, khó tiếp thu góp ý.",
      "khoa": "Theo Sách 672: Khi cung Mệnh mang Sinh Niên Hóa Khoa, khí chất thường thanh tú, ôn hòa, cư xử nhã nhặn có văn hóa, trọng danh dự và khi gặp biến cố dễ có quý nhân hoặc tri thức giúp hóa giải.",
      "ky": "Theo Sách 672: Khi cung Mệnh nhận Sinh Niên Hóa Kỵ (hoặc Phi Kỵ nặng), tâm tính hướng nội, kín đáo, hay giữ chuyện trong lòng, dễ tự suy nghĩ nhiều và cố chấp khó buông bỏ. Cách cục tốt thì chuyên tâm chịu khó; cách cục kém dễ tự tạo áp lực, nóng nảy hoặc nghi kỵ (cung Phúc Đức tọa Kỵ cũng luận tương tự)."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "Theo Khâm Thiên & Sách 672 — Mệnh Tự Hóa Lộc (Ly tâm -): Cá tính cởi mở, lạc quan nhưng dễ tùy hứng, thiếu nguyên tắc cố định hoặc nói năng thiếu cân nhắc, làm việc dễ đầu hăng hái sau chùng xuống. Nếu gặp Tha cung phi Kỵ vào cùng sao (Lộc Kỵ thành song Kỵ), dễ nhiệt tình giúp người nhưng nhận lại sự lạnh nhạt hoặc chịu thiệt.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Mệnh Tự Hóa Quyền (Ly tâm -): Bề ngoài có tinh thần trách nhiệm nhưng dễ thiếu lập trường nhất quán, hay thay đổi quyết định giữa chừng (\"đầu voi đuôi chuột\") hoặc hăng hái nhất thời nhưng khó giữ bền lâu.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Mệnh Tự Hóa Khoa (Ly tâm -): Phong thái văn nhã, khôn khéo nhưng dễ do dự, thiếu dứt khoát trước các quyết định lớn.",
        "ky": "Theo Khâm Thiên & Sách 672 — Mệnh Tự Hóa Kỵ (Ly tâm -): Tính không để bụng lâu nhưng cũng thiếu sự kiên trì theo đuổi đến cùng, chuyện qua dễ bỏ qua mà ít rút kinh nghiệm sâu. Nếu gặp Tha cung phi Lộc vào cùng sao (Lộc Kỵ thành song Lộc), được lợi vẫn dễ vô ý làm mất lòng người trao.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Mệnh mang tượng tự phát lộ rồi tiêu tán (\"Xuất\"): Tự Lộc dễ phóng khoáng thiếu nguyên tắc; Tự Quyền bộc phát nhanh nhưng thiếu bền; Tự Khoa dễ do dự; Tự Kỵ buông xuôi nhanh nhưng thiếu kiên định. Ngược lại, Tự Hóa Hướng Tâm (+) từ Thiên Di chiếu về sẽ bổ trợ thiết thực cho bản mệnh."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. trưởng bối duyên tốt, cùng cha mẹ ít khác biệt · 2. nhỏ thì khôn khéo, ngọt giọng lấy lòng · 3. ôn hòa, hữu lễ, thân thiết, cười nhiều (cung phản ánh tướng mạo và khí chất) · 4. Phòng hư hòa ngụy lễ. Thông minh mà lười học · 5. lợi cho chứng nhận, công ăn việc làm, thi lên chức · 6. dễ được trưởng bối (sếp) dìu dắt, trưởng bối khách hàng lấy lòng · 7. tăng kinh lịch, kiến thức thì đặt chân vào xã hội dễ dàng (phụ mẫu cung là văn thư cung-quang minh cung. Điểm mà bản thân đặt chân vào xã hội).",
        "quyen": "1. cách cục kém cá tính mạnh, được thế không tha người, lớn lối, sắc bén đắc tội với người ta · 2. lỗ mãng, thất lễ, thiếu sửa sai, ngạo mạn không chịu kém · 3. cách cục tốt. Đọc nhiều sách, trình độ cao, chuyên nghiệp chuyên kỹ thì lợi cho phát triển · 4. thêm phúc đức hoặc tật ách kỵ, tính tình hiểm độc cục cằn thô lỗ, dễ nổi giận · 5. lợi cho công chức.",
        "khoa": "1. nho nhã, có văn hóa, thanh khí, Nói năng lịch sự ôn hòa.",
        "ky": "1. cách cục tốt, chữ hiếu làm đầu, yêu đọc sách · 2. cá tính thẳng thắn, vui giận lộ ra dáng vẻ, tu dưỡng không tốt · 3. miệng không dẻo, không giỏi lấy lòng, nghiêm túc, bất thiện, sát nhân quan sắc · 4. cuộc sống nhiều phập phồng (xung tật ách cung giữ thành quả (tài khố)) Phòng đổ vỡ, không có người đứng ra bảo đảm (Phụ mẫu là giao hữu tài bạch, văn thư cung) · 5. nên đọc sách thánh hiền kiêm cả nội hàm cùng thẳng thắn."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. vui vẻ, tri túc, tùy theo hoàn cảnh, tiêu dao, buông tuồng, dễ thỏa mãn, · 2. một kiếp tiêu tiền không lo lắng (lộc chiếu tài bạch) · 3. lòng ít tiến thủ, ít lo nghĩ, sống không kế hoạch · 4. phần nhiều lúc đầu hăng hái sau trễ nải, không cố gắng · 5. phòng cá tính lệ thuộc, thói quen sẵn mà không có tiền đồ (thường nữ mệnh không hợp nam mệnh)",
        "quyen": "1. không chịu thất bại, tham công lớn, dám nghĩ dám làm · 2. thích thể diện, nói phô trương (cách cục không tốt phản thành mơ tưởng viển vông, dễ chuốc thị phi) · 3. nên theo chuyên nghiệp, chuyên kỹ thu hoạch lớn · 4. Làm ăn chất lượng cao (phong cách), giá cao. Ăn to làm lớn · 5. Trọng đời sống sinh hoạt, thích dùng hàng cao cấp, phòng xa hoa lãng phí. (chú: phúc đức cung-tài bạch cung — tức là (thiên di cung) là tài lực, biểu dương cung (biểu tượng vị))",
        "khoa": "1. điềm đạm an nhàn, không thích hư hoa · 2. cá tính ôn hòa không nhanh không chậm · 3. gặp việc quý nhân tốt.",
        "ky": "1. cố chấp, khăng khăng · 2. coi trọng hưởng thụ, chịu chi tiền (tài bạch kỵ xuất) · 3. cách cục tốt hứng thú công việc, cách cục xấu lêu lổng chơi bời không cách nào tự kiềm chế · 4. thích hợp nghiên cứu, thiết kế công việc (hội lộc quyền). Thích hợp môi giới, kỹ thuật, kế toán viên (xung tài bạch không tích hàng, áp vốn) · 5. không nên đầu cơ, đánh bạc, hút chích, tửu sắc. Tránh mê tình vọng dục tự hủy tương lai · 6. mệnh cách kém dễ buồn lo vô cớ, ưu hoạn quá mức. Nữ mệnh vưu hiển · 7. cách cục kém, phòng bệnh đau nặng (song kỵ trở lên)."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. Phúc ấm gia đình hoặc gia thế bất ác · 2. gia đình ít tai họa, cha mẹ phúc thọ (điền trạch là phụ mẫu đích phúc đức) · 3. thân cận tôn trưởng, tông thân lui tới nhiều · 4. cùng người nhà sống chung ít so đo, tương thân tương ái · 5. Cá tínhKhông mưu cầu lao lực mệt nhọc, Tinh thần trách nhiệm không cao, Anh em thường ở vị trí út [ không cần gánh trách nhiệm gia đình, có đứng hàng anh cả, cá tính cũng không giống đại ca ] · 6. bất động sản duyên sớm tới hoặc có trợ giúp trí sản · 7. nhiều con cái, con cái vui vầy hoặc ít con cái bất hiếu, tình cảm gia đình vui vẻ · 8. nữ mệnh vượng phu ích tử.",
        "quyen": "1. gia đình gia trưởng, đối với con cái dạy dỗ nghiêm khắc · 2. có nhiều hoài bão, tinh thần phấn chấn, sức sống có thể phát triển tài sản, dễ dàng gây dựng sự nghiệp · 3. thích nhà cửa cao lớn, khí phái. Dễ xây dựng, trang hoàng lầu các phòng ốc · 4. Ở nhà có sân trước lớn hoặc ngó mặt đường có xe qua lại (trống trải) · 5. có thể mở tiệm kinh doanh, phòng ốc cho mướn · 6. coi trọng đời sống vật chất · 7. Nữ mệnh trang nghiêm chiếm quyền trong nhà.",
        "khoa": "1. thích chất phác u tĩnh thư hương hoàn cảnh · 2. nhà lớn nhỏ vừa phải.",
        "ky": "1. Thủ thành, cố gia, chuyên cần, kiệm ước, tích phúc (cùng giàu nghèo chưa chắc có trực tiếp quan hệ) · 2. đa số là con trai trưởng (hoặc không phải con trưởng thì có trưởng tử cá tính) · 3. có thể tay trắng làm nên, chủ kiêm người làm thuê · 4. đối ngoại khó tránh khỏi tư tâm, tính toán, nội liễm, ít xã giao (xung giao hữu tam phương) · 5. cách cục tốt cần kiệm trí phú · 6. dịch mã khó động (chú: tức là di chuyển) · 7. nữ mệnh cố gia, dễ làm chức nghiệp đàn bà · 8. thường đi làm công chức xí nghiệp tới lúc nghỉ hưu, cũng có thể làm thêm giờ · 9. thích hợp tiền mặt buôn bán (kỵ, tích lũy từng chút) · 10. thu tàng tinh (kỵ) nhập thu tàng cung, thích được sở hữu."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. lạc quan nhiều phương pháp, dễ có vận khí tốt, dễ hứng thú công việc, chức vụ như ý, công việc vui vẻ · 2. nhưng mà không đủ chuyên nghiệp, không tích cực. cũng dễ thấy đứng núi này trông núi nọ, nếu mà việc không có hứng thú thì muốn đổi nghề hoặc về hưu non · 3. thích hợp nghề sở trường (tốt nhất là kỹ nghiệp) hoặc nghề tự do · 4. phối ngẫu sáng sủa bên ngoài duyên tốt · 5. nhưng phòngngoại tình hôn (đào hoa tinh).(sự nghiệp cung không chính thức hôn vị- vợ lẽ, bà ngoại) · 6. lộc mừng gặp quyền hội, tức là cơ hội sẽ càng thực tế. Phát triển không gian lớn hơn, khoa thì sẽ bên vững lâu dài, kỵ thì sẽ gian nan vất vả.",
        "quyen": "1. có trình độ, tích cực, khai sáng, tự tin, sung mãn, ứng biến, đa mưu (chú: quyền nghĩa là quyền mưu hoặc quyền biến, khai sáng cùng ứng biến năng lực) · 2. năng lực tốt dễ dàng lên làm chủ quản hoặc ông chủ · 3. thường là mở mang, chuyên kỹ, chuyên nghiệp lãnh đạo thi hành · 4. quyền mừng gặp lộc nghĩa là thuận lợi cùng phát huy. hội khoa thì kiêm quả cảm cùng tỉ mỉ. cùng kỵ thì liều mạng · 5. đối phối ngẫu thái độ cường thế (xung phu thê)",
        "khoa": "1. vững vàng có thừa nhưng phòng quyết đoán chưa đủ · 2. đi làm an ổn thích hợp công việc lên kế hoạch · 3. phòng lúc làm việc đa tư đa dự (lo nghĩ nọ kia)",
        "ky": "1. chuyên nghiệp, chuyên chú, chuyên cần, chuyện tự phải làm. Dễ dàng vừa làm chủ vừa tự gánh việc · 2. cách cục kém phòng chuyên chú quá thành nhỏ mọn không bao quát được đại cục · 3. thích hợp chuyên nghiệp, chuyên kỹ, công việc mang tính kỹ thuật · 4. nữ mệnh dễ làm công việc phụ nữ · 5. cẩn thận hôn ngoại tình (đào hoa tinh)(phu thê kỵ xuất mà mất tình nghĩa, hôn nhân tệ hại) · 6. khi còn bé sung bái cha mẹ, làm con nuôi (xung phu thê cung thiểu tiểu hạn (đồng hạn)). (chú: lấy phúc đức tam phương làmnhân quảcung vị, nhân sinh họa phúc, được mất đều do lực tam phương phúc đức mà ra, quy nạp lại là: · 1. lúc nhỏ thì khán phu thê:mệnh cung vô đại hạn, đại hạn thứ hai mượn phu thê làm dụng. phu thê cung là thiểu tiểu hạn, sự nghiệp phu thê mà song kỵ trở lên là phá hại. phòng lúc nhỏ khốn khổ hoặc sức khỏe có vấn đề · 2. có triển vọng thì dựa vào thiên di:cùng điều kiện giống nhau, cố gắng giống nhau mà kết quả khác nhau vì sao?.đây là tế ngộ khác nhau, thiên di cung là quả báo vị trí · 3. cuối đời lại dựa vào phúc đức:về già hết sức, toàn do phúc báo mà hưởng. Sức khỏe ư, báo hiếu ư? Đều không phải là cố gắng làm là được (chú: người phúc đức đẹp, về già không lo. Mà tử nữ cung là phúc đức cung 1 6 cộng tông cũng là vị trí khán vãn cảnh cung vị))."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. đối với người hòa khí, hiền lành, ít so đo, liên lạc tốt, được hoan nghênh · 2. phần nhiều có bạn tâm đầu hợp ý, chí thú tương thông · 3. lợi cho tuyển cử, cạnh tranh, khảo thí · 4. thủ đầu phương tiện đa chi xuất (huynh đệ lộc xuất, quản lý tài sản không tính toán) · 5. chức vụ thăng cùng thượng cấp, đồng nghiệp hài hòa · 6. nhưng phòng nhiệt tình quá mà người ta thì lạnh nhạt (phùng giao hữu tọa kỵ)",
        "quyen": "1. hay khoe, sĩ diện hão · 2. giỏi về nhân sự vận hành · 3. cách cục kém phòng ỷ mình cao, không nghe ai khuyên bảo, cao siêu quá không ai hiểu, hoặc phòng hào nhoáng vẻ bên ngoài · 4. lợi cho cạnh tranh khảo thí.",
        "khoa": "1. quân tử đạm giao, hữu tình du viễn · 2. bạn lâu mất liên lạc vẫn là bằng hữu · 3. gặp việc có quý nhân.",
        "ky": "1. trọng nghĩa, lỗi lạc, tài cán. Cá tínhnặng chữ tín · 2. bình thường chi ra nhiều, quản lý tài sản quan niệm kém, cuộc sống lên xuống nhiều (xung khố, chủ mất, hao tổn nhiều biến động, thiếu căn bản) · 3. cách cục kém, giao hữu vô tình, lạm tình vô trí · 4. bất lợi cho cạnh tranh, thi lên chức."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. Lạc quan sáng sủa, bên ngoài duyên tốt · 2. thân thiện, hài hước không câu nệ, cuộc sống có nhiều hào quang, có mỵ lực với quần chúng · 3. hướng ngoại, nhiều cơ hội xuất ngoại, dịch mã đa động · 4. tài nguyên xã hội cùng quan hệ công cộng tốt, tế ngộ sẽ tốt hơn (lộc chiếu mạng) · 5. Lợi tuyển cử, cạnh tranh, thích hợp giao tế, nghiệp vụ, tiêu thụ · 6. ít tai ách, gặp nạn có tường chống đỡ · 7. cách cục kém phòng giả nhân giả nghĩa, lòe bịp thiên hạ · 8. Phòng giả dạng thật thà lấy lòng, ít thị phi phân minh · 9. Gặp thiên tài tinh, trúng giải, tài bất ngờ.",
        "quyen": "1. sức sống, năng lực, quả quyết, thông minh, trấn định, ý chí · 2. ứng biến tốt, giỏi mưu lược, (quyền biến) có thể khai sáng · 3. lợi lên chức, gây dựng sự nghiệp, có thể lãnh đạo thống ngự · 4. chuyên nghiệp, chuyên kỹ rất tốt · 5. cách cục không tốt, tự chịu trách nhiệm, thô bạo, kết oán, sắc bén.",
        "khoa": "1. Văn nhã, thanh tú, ôn hòa. Phòng kiểu cách, ưu nhu · 2. quý nhân hảo, gặp dữ hóa lành.",
        "ky": "1. ngay thẳng, thật thà, hay quên, nghiêm túc, khắc khổ, hướng nội, ít tâm cơ. bất thiệnhay nhìn sắc mặt người khác để dè chừng · 2. không nặng hình tượng, dễ xấu hổ, khẩn trương, không thích sầm uất dối trá · 3. nhàn sự thiểu lý, nhưng phòng tiểu nhân, chỉ lo thân mình (đừng vọng tưởng kiêm thiện cả thiên hạ) · 4. tuổi trẻ chưa phát đạt sớm, chớ đánh bạc, đầu cơ mong chờ vận may tự đến · 5. Nát (rách nát tả tơi) dịch mã (chớ mong áo gấm về làng) · 6. nữ mệnh an tĩnh thủ phần (vo tài chính lá đức)(cá tính đàn bà truyền thống) · 7. Tu hành nhất tâm thanh tĩnh, a la hán quả vị · 8. cách cục xấu phòng ngoại ý, bệnh nghiệp (song kỵ trở lên) (chú: thiên di, phụ mẫu gặp nhiều kỵ thì cá tính ngây thơ, ngớ ngẩn, đần độn không chủ kiến, thiếu can đảm, tất kiến kỳ thất)"
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. lười vận động, dễ bị béo phì · 2. không kiên nhẫn, không bền lòng, thiếu tích cực · 3. lười đảm đương, hưởng thụ cuộc sống, tùy theo hoàn cảnh · 4. hảo tâm tình · 5. cùng vợ dễ ở chung (tật ách-tức phụ vị)",
        "quyen": "1. háo động, tích cực, có sức chịu đựng · 2. tính đề kháng tốt, tha bệnh duyên y · 3. cá tính không kiểu cách, trực tính, ý chí mạnh · 4. dáng người bền chắc, khỏe mạnh. Đề phòng bị thương (quyền, kỵ đồng cung) · 5. thích hợp công việc vận động cường đại, cũng thích đời sống vật chất.",
        "khoa": "1. không mập không ốm, cử chỉ ưu nhã · 2. có bệnh gặp lương y · 3. cá tính không nhanh không chậm, ít lệ khí. Phòng ưu nhu.",
        "ky": "1. thích lao động, không ở yên, tính không kiên nhẫn · 2. sức chịu đựng, chuyện tự mình làm. vừa làm chủ vừa tự gánh việc · 3. hoạt động nhiều, không dễ mập ra · 4. chuyên cần, đi làm thêm, làm thêm giờ · 5. nữ mệnh cần cù dễ là chức nghiệp đàn bà · 6. nữ mệnh phùng thái âm tinh, yêu sạch sẽ, thích làm đẹp, giảm cân nhịn ăn · 7. gặp tham lang tinh thì học du già thuật, thái cực quyền, yoga · 8. không rảnh rỗi, rảnh rỗi thì bệnh 9 ít thích xã giao. tính tình nội liễm."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. cùng tiền có duyên (chưa chắc giàu), tiền tài dễ tới (không phải tất cả tự mình kiếm được), dùng tiền thuận lợi · 2. lạc quan, không tích cực, dễ thỏa mãn, ít tính toán so đo, thiếu quan niệm tiền bạc · 3. kiếm tiền bạc thuận lợi mà dễ dàng, kiếm nhiều tiêu nhiều, cần tăng cường quản lý tài sản · 4. duyên tốt với tiền mặt, thích hợp làm nghiệp vụ, tiêu thụ công việc hoặc tiền mặt buôn bán · 5. lộc mừng quyền hội, thì cơ hội sẽ càng phát thực. Phát triển không gian lớn hơn, gặp khoa thì tài nguyên lâu dài, gặp kỵ thì nhiều gian khổ",
        "quyen": "1. tích cực, khái sáng, ý đồ, chủ kiến, đa mưu, ứng biến · 2. dám nghĩ dám làm, năng nổ, thu nhập tốt lợi nhuận cao · 3. dễ dàng lên chức, gây dựng sự nghiệp, dễ kiêm chức, nghề tay trái · 4. thích hợp thị trường mở mang, lãnh đạo cùng tiêu thụ · 5. quyền mừng gặp lộc thì cơ hội sẽ tốt hơn, phát triển không gian lớn hơn · 6. tốt nhất là chuyên nghiệp, chuyên kỹ lương cao chức cao, thường là tiền thưởng.",
        "khoa": "1. liệu cơm gắp mắm, vững vàng ấm no · 2. đối với kiếm tiền không có chí lớn, thích hợp đi làm yên ổn",
        "ky": "1. yêu tiền, tính toán, không ngại khổ, kiếm tiền chăm chỉ (không có quan hệ thu nhập nhiều ít) tiền lớn bé đều kiếm · 2. lao lực, nhiều chuyện tự làm · 3. nữ mạng dễ là ngành nghề chuyên môn của phụ nữ · 4. cách cục tốt bán lẻ cũng kiếm nhiều tiền, nhưng không khỏi vất vả, cách cục xấu thì luôn buồn phiền vì tiền bạc, kiếm tiền khổ cực · 5. có thể đi làm, kiêm nghiệp hoặc buôn bán tiền mặt. (chú:mệnh kỵ nhập tài thì chỉ vì cái lợi trước mắt, cho nên thích hợp buôn bán tiền mặt)"
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. thích trẻ con, duyên tốt với trẻ con, tiểu bối duyên đẹp, thân cận con gái, tình cha con vui vẻ · 2. cách cục kém phòng dạy dỗ ít dụng tâm, sủng ái quá mức · 3. bản thân cũng thích đi ra bên ngoài · 4. có duyên hợp tác nhưng không nhất định là hợp tác kiếm tiền · 5. thân thích nhiều lui tới (tử nữ là thân thích cung vị) · 6. Vãn vận tốt hơn · 7. Phòng đào hoa tinh.",
        "quyen": "1. bồi dưỡng con cái, quản thúc con cái.(thêm phúc đức kỵ, nghiêm khắc bá đạo) · 2. thành tựu hợp tác hoặc dễ thành trưởng tràng trong nhóm.",
        "khoa": "1. đối với con cái nói phải trái, văn minh, thư hương · 2. cùng con cái không rời xa, dạy dỗ dân chủ ý thức.",
        "ky": "1. yêu con, dụng tâm với trẻ con, dơ cao đánh khẽ · 2. cách cục kém thì vì con mà vất vả, thiếu nợ con cái · 3. dịch mã, chuyển nhà, thoát sản, hao tài · 4. tài không thể giữ, quản lý tài sản quan niệm kém (xung khố), cuộc sống nhiều phập phồng · 5. hợp tác không thuận, tu phí đa tâm · 6. mình ở nhà cũng không sống được."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. tôn trọng phối ngẫu khác phái, cùng phối ngẫu quan hệ tốt, phối ngẫu cũng thông tình đạt lý · 2. dễ dàng phát triền tình cảm sớm (tâm trí còn chưa thành thục), tảo hôn (chưa chắc đã là hạnh phúc) · 3. đối phối ngẫu để mặc tự do, nhưng phòng mình đa tình mà hai lòng, ngoại tình · 4. sự nghiệp thuận lợi (lộc chiếu sự nghiệp).một kiếp sống không lo ngại việc dùng tiền (phu thê –phúc đức tài bạch, phúc phần tài) · 5. Có thể môi giới hôn nhân · 6. gặp thiên tài tinh, nhiều tài lộc ngoại ý.",
        "quyen": "1. Đối hôn nhân tình cảm, chiếm quyền, chi phối dục vọng (nhưng phòng dễ dàng khởi tranh chấp) · 2. thế giới tình cảm là lý trí · 3. dễ dàng thu thành tựu (quyền chiếu sự nghiệp) · 4. chuyên nghiệp chuyên kỹ có thể khai sáng.",
        "khoa": "1. Phối ngẫu xinh đẹp có khí chất · 2. tình duyên lâu dài, tình duyên chưa dứt. Thêm lộc yêu vô cùnglãng mạn · 3. Phòng người thứ ba xen vào.",
        "ky": "1. Đối tình cảm cố chấp, yêu thương phối ngẫu · 2. mệnh cách kém hôn nhân tình cảm lằng nhằng rất nhiều khổ đau · 3. Hoặc mê tình quyên trí, ngây ngất bể dục, vứt bỏ vợ chồng · 4. chớ đánh bạc, đầu cơ vọng tưởng không làm mà có (Phúc phần tài không vượng, kỵ xung sự nghiệp) · 5. thích hợp đi làm, cố vấn, kế toán, môi giới, kỹ thuật (sự nghiệp kỵ xuất không áp vốn, giữ hàng)"
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. đối huynh đệ không so đo, thủ túc hữu tình, mẫu duyên cũng tốt · 2. đối ngoại nhân khí vượng (lộc chiếu giao hữu) · 3. gia đình thu nhập tốt, kinh tế sung túc, quay vòng thuận lợi, sự nghiệp thuận · 4. ít tính toán tỷ mỉ, nhiều không lo thiếu thốn · 5. không cố gắng kinh doanh, tinh thần trách nhiệm kém · 6. thể chất ít bệnh, họa mi hữu nhạc · 7. cùng con cái sống chung hòa thuận (huynh đệ là tử nữ đích phúc đức cung)",
        "quyen": "1. Anh em ở xa nhauhoặc đối huynh đệChiêm quyền · 2. có chủ kiến hoài bão ý đồ khai sáng, Sức sống tích cực · 3. thiện gan dạ cùng quyết định-lãnh đạo (quyền chiếu giao hữu)(phòng thô bạo) · 4. khởi nguyên đi làm thêm gây dựng sự nghiệp, dám thấy dám làm, quản lý tài sản có phương cách · 5. trọng tài sản vật chất · 6. thể chất tốt, ít bệnh đau.",
        "khoa": "1. quản lý tài sản nhập xuất. Kinh tế vững vàng · 2. Cùng huynh đệ có thương lượng trao đổi.",
        "ky": "1. thủ thành, chuyên cần, kiệm ước, tận trách. tay trắng dựng nghiệp, tự tay làm lấy mọi việc · 2. dễ dàng là con trai trưởng, hoặc nắm quyền như trưởng · 3. giao hữu bất đa tình (có chừng mực), thu mình, ít xã giao (xung giao hữu tam phương) · 4. thường đi làm an ổn khả năng đi làm thêm giờ · 5. buôn bán tiền mặt (kỵ, từng chút tích lũy) · 6. mệnh cách tốt, cần kiệm trí phú, tích tiểu thành đại · 7. nữ mệnh thường nghiệp đàn bà · 8. thu tàng tinh (kỵ) nhập thu tàng cung, thíc chiếm giữ."
      }
    ]
  },
  {
    "id": "phu_mau",
    "name": "Cung Phụ Mẫu",
    "shortDesc": "Chủ về duyên với cha mẹ và trưởng bối, tu dưỡng khí chất (tướng phẩm vị), học vấn bằng cấp (quang minh vị), văn thư hợp đồng, ngân hàng/hỗ trợ và đạo đức quy chuẩn xã hội (1–6 của Thiên Di). Thuộc Tha cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phụ Mẫu phản ánh thái độ ứng xử với cha mẹ, cấp trên và giấy tờ: Tự Lộc dễ nặng xã giao; Tự Quyền dễ sắc bén quá mức; Tự Khoa ôn hòa; Tự Kỵ thẳng thắn ghét hình thức (cần giữ chữ tín văn thư).",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi cung Phụ Mẫu có Sinh Niên Hóa Lộc (hoặc Phi Lộc tốt), diện mạo thường ôn hòa lễ độ, duyên với cha mẹ và trưởng bối tốt đẹp, dễ được cha mẹ che chở và cấp trên đề bạt. Vì Phụ Mẫu là \"Văn thư / Quang minh vị\", Lộc ở đây rất lợi cho học hành, thi cử và công chức; tuy nhiên cần tránh thói khen ngợi xã giao thiếu chân thành.",
      "quyen": "Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Quyền, cha mẹ là người có chủ kiến mạnh và bản thân có lợi thế học chuyên môn sâu, thi cử, công vụ (nên trau dồi học thuật bài bản để tăng sức thuyết phục). Mặt trái khi cách cục kém là dễ bộc trực, sắc bén, ăn nói thiếu nhún nhường với người trên.",
      "khoa": "Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Khoa, khí chất nhã nhặn, khiêm tốn, giao tiếp lịch sự và có nề nếp lễ giáo tốt với trưởng bối.",
      "ky": "Theo Sách 672: Khi Phụ Mẫu mang Sinh Niên Hóa Kỵ, cảm xúc vui giận dễ lộ ra ngoài khiến trưởng bối khó hài lòng, duyên với cha mẹ hoặc cấp trên dễ có khoảng cách/cố chấp. Cách cục tốt thì hiếu thuận, ham đọc sách nghiên cứu; đi học thi cử đòi hỏi nỗ lực thực chất từng bước."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. được cha mẹ phúc ấm, trưởng bối phúc, cha mẹ sáng suốt · 2. bản thân kiến thức rộng, thông minh, lợi đọc sách, thi chứng chỉ, lên chức · 3. có duyên với nhiệm vụ, công vụ. ít khốn khổ vì giấy tờ (phụ mẫu cung- văn thư cung) · 4. tốt nhất là làmtrưởng bối khách hàngbuôn bán, kinh doanh · 5. hoặc bạn hữutình bạn vượt tuổi tác · 6. ngoại (phu) ông nội gia cảnh tốt.",
        "quyen": "1. cha mẹ thành tựu tốt, năng lực mạnh · 2. cha mẹ quản thúc nghiêm, cha mẹ trưởng bối, sếp giúp đỡ ta thành tựu · 3. bên ngoài (phu) gia cảnh tốt thành tựu cho ta · 4. Lợi cho đọc sách, công ăn, việc làm lên chức, khảo thí.",
        "khoa": "1. Cha mẹ nho nhã, có văn hóa nhiều lời chỉ dạy · 2. cá tính ôn hòa hàm dưỡng càng ngày càng tăng.",
        "ky": "1. cha mẹ yêu thương ta · 2. cha mẹ cố chấp phiền não đề phòng sự khác biệt giữa hai thế hệ. Cha mẹ một kiếp từng nếm trải đau khổ hoặc thất bại tai bệnh · 3. phải hết sức nhân đạo hiếu dưỡng (thiếu nợ cha mẹ) · 4. phòng đổ vỡ không có người đứng ra bảo đảm · 5. ngoại (phu) gia vận không mạnh · 6. khổ cực đọc sách."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "Theo Khâm Thiên & Sách 672 — Phụ Mẫu Tự Hóa Lộc (Ly tâm -): Cha mẹ tự lo cuộc sống, quan hệ bề ngoài vui vẻ nhưng dễ thiếu sự chăm sóc tận tâm hoặc nặng xã giao hình thức.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Phụ Mẫu Tự Hóa Quyền (Ly tâm -): Dễ phô trương, tự đắc hoặc bộc trực quá đà dẫn tới va chạm, thị phi với người trên.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Phụ Mẫu Tự Hóa Khoa (Ly tâm -): Giữ khí chất thanh nhã, có duyên giao tiếp hài hòa với trưởng bối.",
        "ky": "Theo Khâm Thiên & Sách 672 — Phụ Mẫu Tự Hóa Kỵ (Ly tâm -): Không thích lễ nghi rườm rà hay sự gò bó giáo điều. Khi cách cục kém dễ chán học hình thức; khi cách cục tốt là người thực chất, không màu mè nhưng đôi khi thiệt thòi vì không khéo lấy lòng.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phụ Mẫu phản ánh thái độ ứng xử với cha mẹ, cấp trên và giấy tờ: Tự Lộc dễ nặng xã giao; Tự Quyền dễ sắc bén quá mức; Tự Khoa ôn hòa; Tự Kỵ thẳng thắn ghét hình thức (cần giữ chữ tín văn thư)."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. phụ mẫu, trưởng bối, cấp trên hòa nhã · 2. có duyên với trưởng bối, tình cha con nhiều, được trưởng bối phúc ấm · 3. thông minh lanh lợi, lợi cho học tập (nhưng phòng tự mình yêu cầu không cao) đọc sách thành hiền, nhạc trí lợi tuệ · 4. thích hợp công chức · 5. ngoại (phu) gia đình vui vẻ.",
        "quyen": "1. trưởng bối kỳ vọng cao · 2. Cầu tri dục thỏa mãn · 3. thông minh, lợi đi học đi thi · 4. lợi công chức, lên chức, lấy chứng chỉ.",
        "khoa": "1. học trí cận tuệ, di tình đổi tính.",
        "ky": "1. không thích đọc sách, đọc sách đau đầu · 2. trưởng bối ác tập hoặc phụ mẫu lo ngại · 3. ngoại (phu) gia đạo không hưng thịnh · 4. Hôn hậu thường là tiểu gia đình · 5. ít nên cùng người vay mượn để tránh thua thiệt · 6. phòng văn thư khốn nhiễu."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. cha mẹ cuộc sống dễ chịu, kinh tế ổn thỏa · 2. cha me sáng suốt, hòa nhạc đồng đường · 3. cha mẹ thích gặp mặt họ hàng, tông môn trưởng bối hay lui tới · 4. trưởng bối trợ giúp trí sản, giúp ta mưu sinh · 5. tiền vay trí sản · 6. gia tộc từng có người học vấn cao · 7. hai sui gia lui tới nhiều.",
        "quyen": "1. trưởng bối gia giáo quá nghiêm · 2. cha mẹ tài sản quá mức thịnh, thành tựu tốt · 3. cha mẹ ở trong gia tộc có phân lượng · 4. trong gia tộc trưởng bối hoạt diệu · 5. trưởng bối thành tựu cho ta tài sản · 6. tiền vay trí sản · 7. gia tộc từng có người làm quan · 8. ngoại (phu) gia cảnh tốt.",
        "khoa": "1. thư hương quanh nhà · 2. gia trung ít có cãi vã to tiếng.",
        "ky": "1. Cha mẹ kiệm ước lo việc nhà · 2. trưởng bối khiến ta bận tâm · 3. phải tẫn hiếu trách nhiệm nuôi dưỡng · 4. tiền vay ngân hàng · 5. cách cục kém tông môn suy đồi, nhà cửa dột nát · 6. ngoại (phu) nhà kiệm ước."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. trưởng bối cấp trên dìu dắt ta · 2. lợi cho công chứng, công ăn việc làm, thi lên chức, cũng lợi cho công chức · 3. lợi cho giao tế trong cơ quan nghiệp vụ. cũng lơi cho trưởng bối đối tượng buôn bán · 4. có thể học trí dụng, cao học kinh lịch có thể lương cao chức cao · 5. ngoại (phu) gia vận tốt.",
        "quyen": "1. Phụ mẫu năng lực mạnh, sự nghiệp thành công · 2. trưởng bối dìu dắt ta · 3. lợi cho công chứng, công ăn việc làm, thi lên chức · 4. có thể dụng việc học, cao học (kinh) lịch, có thể có chức vụ cao · 5. lợi cho công chức · 6. ngoại (phu) gia vận cường.",
        "khoa": "1. văn tuyên, quảng cáo · 2. tại chức học bổ túc.",
        "ky": "1. Trưởng bối cố chấp công việc hoặc Phụ mẫu công việc an định · 2. trưởng bối bận tâm công việc của ta · 3. trưởng bối (cấp trên) gia tăng áp lực công việc cho ta · 4. nên lấy hiếu dưỡng làm trách nhiệm · 5. đọc sách khổ cực · 6. ngoại (phu) gia vận khổ cực"
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. nhân duyên tốt với người bề trên, thượng cấp · 2. phụ mẫu sáng suốt thể hình to lớn · 3. dễ chơi với bạn hơn tuổi hoặc kiến thức tốt.",
        "quyen": "1. trưởng bối ước thúc ta quan hệ với bạn bè · 2. cha mẹ đức cao vọng trọng hoặc hay lui tới người tư chất cao · 3. anh em kết nghĩa, tốt.",
        "khoa": "1. Trưởng bối đa phần quân tử kết giao · 2. ngã văn, lễ hội hữu.",
        "ky": "1. Phụ mẫu tích tình trọng nghĩa · 2. trưởng bối quan tâm ta chính là nhân tế giao vãng · 3. bất lợi cho thi cử, cạnh tranh · 4. cách cục tốt bạn bè nói lời trung trực khuyên can"
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. phụ mẫu (bên ngoài duyên tốt), sáng suốt kiến thức lớn (cha mẹ cùng taxã hội tài nguyên) · 2. dễ dàng cùng trưởng giả quen biết · 3. tới lui hữu tiền (có phương pháp) cùng trưởng bối (sếp) · 4. giỏi tu dưỡng, khẩu đức tốt, hình ảnh tốt, kính trên nhường dưới, đạo đức cao vọng · 5. nhạc (ông) gia đạo vinh · 6. học kinh lịch tốt, sáng tạo, bước chân ra xã hội điều kiện tốt, dễ dàng chức cao lương cao · 7. lợi cho đọc sách, thi, công chức.",
        "quyen": "1. Cha mẹ thành tựu tốt, địa vị cao (phụ mẫu cùng tatài nguyên xã hội) · 2. lợi cho đọc sách, thi, công chức, lên chức · 3. cao học kinh lịch, dễ dàng được sếp, cấp trên cất nhắc đề bạt. Cũng dễ dàng chức cao, lương cao · 4. nhạc (ông) gia cảnh quang vinh trong xã hội.",
        "khoa": "1. Tu dưỡng càng ngày càng tang, đoan trang phác thực · 2. bản thân hình ảnh tốt, danh tiếng tốt · 3. trưởng bối hình ảnh tốt.",
        "ky": "1. cha mẹ thật thà, địa vị không cao (có thể bối cảnh che chở ta trong xã hội hơi kém) · 2. bản thân trình độ học vấn không tốt hoặc lịch luyện, năng lực diễn tả không tốt · 3. phòng thói quen ác tập, mở miêng chửi bậy · 4. bất lợi cho đọc sách, thi cử (cứ kỳ thi quan trọng là gặp vấn đề) · 5. ngoại (phu) gia không vượng."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1 phụ mẫu tính thích tự tại · 2. trưởng bối duyên tốt, thân cận trưởng giả, cùng trưởng bối dễ sống chung với nhau · 3. tu dưỡng hoàn cảnh tốt, tâm cảnh buông hạ, ung dung.",
        "quyen": "1 phụ mẫu sức khỏe hảo vận động · 2. ta kháng áp tính cao, ý chí cực mạnh · 3. đọc sách thánh hiền, quy tắc rõ ràng.",
        "khoa": "1. tu dưỡng tốt, tâm cảnh thản nhiên.",
        "ky": "1. không thích đọc sách, ghét lễ nghi phiền phức, tất thích (tuân quy củ) · 2. cha mẹ lúc nào cũng cấp bách, lắm lời · 3. cha mẹ cá tính lao lực."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. chữ tín tốt, vay mượn dễ dàng hoặc hội hỗ trợ · 2. lui tới ngân hàng nhiều · 3. cha mẹ kiếm tiền dễ dàng, trong tay dư giả, cha mẹ hỗ trợ ta · 4. lợi cho đọc sách, thi · 5. Bên ngoài [ phu ] nhà kinh tế tốt.",
        "quyen": "1. phụ mẫu kiếm tiền năng lực tốt, Phụ mẫu ràng buộc tiền của ta · 2. chữ tín tốt, dễ dàng vay món tiền lớn · 3. dễ dàng ủy thác quản lý tài chính · 4. Bên ngoài [ phu ] nhà kinh tế tốt.",
        "khoa": "1. Phụ mẫu chú ý ghi chép chi tiêu thành một thói quen · 2. bản thân có kế hoạch quản lý tài sản, mọi việc lượng sức mà làm.",
        "ky": "1. cha mẹ tiết kiệm, thu nhập cố định hoặc cha mẹ chăm chỉ kiếm tiền hoặc cha mẹ thiếu tiền · 2. cha mẹ bận tâm ta về khoản tiền bạc · 3. người khác mượn tiền ta thì dễ mượn lớn trả nhỏ, dây dưa không trả.(thu không đủ chi) · 4. phòng đứng ra bảo đảm cho người khác, thuộc lòn hai chữ thua thiệtphá tài (văn thư cung) · 5. phòng áp lực vay tiền, giấy phạt, bị lừa tiền · 6. học khổ cực hoặc tự trù học phí · 7. ngoại (phu) gia cảnh thanh bạch."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. trưởng bối từ ái, ông cháu quan hệ tốt · 2. dạy dỗ tốt, hiểu lễ nghĩa · 3. con cái dễ gặp thầy tốt",
        "quyen": "1. cố gắng vô cùng giáo dưỡng tài bồi trẻ con · 2. con cái gặp phải thầy nghiêm khắc.",
        "khoa": "1. đối với con cái tính dân chủ ý thức cao, giảng đạo lý trong phương pháp nuôi dạy.",
        "ky": "1. trưởng bối cưng tử nữ, ông thì cưng cháu · 2. bản thân dạy dỗ con cái không phải mấu chốt."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. trưởng bối hôn nhân hòa hợp · 2. cha mẹ đối hôn nhân cái nhìn sáng suốt · 3. sau khi cưới có thể ở cùng trưởng bối · 4. trưởng bối thúc đẩy hôn nhân, bên ngoài (phu) gia thương yêu · 5. hôn nhân danh chính ngôn thuận.",
        "quyen": "1. Phụ mẫu trái phải điều khiển hôn nhân của ta · 2. ngoại (phu) thành tựu. Ngoại (phu) giúp đỡ ta (quyền chiếu sự nghiệp).",
        "khoa": "1. ở riêng mà danh phận không ngoại lệ",
        "ky": "1. trưởng bối phiền não hôn nhân của ta · 2. phụ mẫu (ngoại gia) quan tâm liên lụy phản đối hôn nhân của ta · 3. bất thường, bất chính hôn nhân quan hệ (chú: phụ mẫu cung có thể dẫn thân là phạm vi chuẩn mực đạo đức xa hội cung vị)"
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. Trưởng bối kinh tế tốt, tình trạng sức khỏe tốt · 2. bạn cha chú lui tới nhiều · 3. cha mẹ thân cận anh em ta · 4. giao dịch ngân hàng nhiều, chữ tín tốt · 5. ngoại (phu) kinh tế tốt · 6. lợi cho đọc sách, thi.",
        "quyen": "1. phụ mẫu (cha mẹ thành tựu cao) kinh tế tốt · 2. cha mẹ thành tựu quản thúc an hem · 3. bản thân ta chữ tín tốt vay được khoản lớn hoặc trưởng bối giúp đỡ · 4. lợi cho đọc sách, khảo thí.",
        "khoa": "1. cùng người có kim tiền lui tới không nhiều · 2. cho vay tiền thường cho vay nhiều và thu lại nhỏ lẻ từng phần một.",
        "ky": "1. Phụ mẫu thương anh em ta, vì ta lo lắng · 2. cha mẹ cuộc sống kiệm ước, an định · 3. ta có vay tiền ngân hàng 4, phòng vỡ nợ, không nên đứng ra bảo lãnh (phụ mẫu văn thư cung) · 5. ngoại phu gia đình kinh tế không tốt."
      }
    ]
  },
  {
    "id": "phuc_duc",
    "name": "Cung Phúc Đức",
    "shortDesc": "Chủ về nhân quả nhiều đời, quả báo, bản tính, đam mê hưởng thụ, thọ hạn vãn vận, phản ứng tinh thần, thiện duyên tu hành và sự nghiệp của phối ngẫu. Trong Khâm Thiên thuộc Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phúc Đức trực tiếp động chạm đến tâm thái hưởng thụ và trục Tài – Phúc: Tự Lộc dễ tiêu hao cảm tính; Tự Quyền dễ hiếu thắng; Tự Khoa dễ ưu nhu; Tự Kỵ hay tự dằn vặt rồi buông (cần Tự Hóa Hướng Tâm từ Tài Bạch hỗ trợ).",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi cung Phúc Đức có Sinh Niên Hóa Lộc, tinh thần lạc quan, ít so đo, phúc báo hậu thuẫn tốt nên gặp nạn dễ có chống đỡ, hậu vận sung túc và ít bệnh mãn tính. Do Phúc Đức xung chiếu Tài Bạch, Lộc ở đây giúp dòng tiền có nguồn bồi đắp, hợp nghề sáng tạo, tâm linh, du lịch hoặc giải trí (tránh tính buông lỏng thiếu kiên trì).",
      "quyen": "Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Quyền, ý chí tự tin, cầu tiến, trọng chất lượng đời sống và hợp nghề chuyên môn kỹ thuật cao, dễ có thu nhập lớn. Cần tiết chế tính sĩ diện, tham việc hoặc chi tiêu xa hoa.",
      "khoa": "Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Khoa, tâm tính điềm đạm, thanh tĩnh, biết tu tâm dưỡng tính, trọng chiều sâu nội tâm và gặp việc gấp dễ có quý nhân cứu giải.",
      "ky": "Theo Sách 672: Khi Phúc Đức mang Sinh Niên Hóa Kỵ (do xung Tài Bạch), dễ chi tiền cho sở thích cá nhân hoặc suy nghĩ nặng nề, cố chấp. Hợp các nghề nghiên cứu, thiết kế, kỹ thuật, kế toán, môi giới hoặc dịch vụ (tránh đầu cơ, đánh bạc, giữ hàng tồn kho lớn để bảo toàn nguồn phúc)."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. Phúc báo tốt, bằng lòng với số phận, ít so đo, vui vẻ · 2. không cầu tự được, an nhàn có phúc, gặp nạn có tường chống đỡ, hoặc họa không tới người · 3. thọ tướng, về già tốt · 4. ít ác tật, bệnh lâu dài 5 thích hợp hưng thú, tài ba, tam linh đồng đẳng công việc tinh thần, cũng có thể theo nghiệp du lịch, đồng đẳng hưu nhàn sự nghiệp. Những nghề nghiệp sở thích hứng thú · 6. Gặp thiên tài tinh thì trúng thưởng, tài bất ngờ, không cầu mà được.",
        "quyen": "1. tích cực, có phúc, ý chí mạnh, hoàn hành ý nguyện · 2. thành thực, ý đồ, đấu chí cùng không khuất phục · 3. chuyên nghiệp chuyên kỹ có khả năng cao, có cơ hội phát triển · 4. Phòng quá mức coi trọng vật chất.",
        "khoa": "1. tu tâm dưỡng tính, tính khí điềm đạm · 2. nội hàm, thưởng thức, thanh tĩnh (ăn uống đạm bạc)",
        "ky": "1. nghiệp lực hơi nặng, nhiều muộn phiền hoặc là người tự chuốc lấy phiền não · 2. hoặc số mệnh thất thường điên loạn các loại tương tự · 3. Mệnh cách kém yêu hận cuồng si, hỷ nhạc vô lối (tự thành nghiệt hoặc tham sống sợ chết) · 4. không nên đánh bạc đầu cơ, đừng mơ mộng không làm tự có · 5. thí dụ người có phúc đức xuất kỵ hoặc chuyển kỵ mà gặp vũ khúc là chính tài tinh, thì loại người yêu tiền như mạng sống, thân sơ bạn hữu xa cách · 6. lại thí dụ phúc đức liêm, tham hóa kỵ nhập mệnh thì ý loạn tình mê, ham mê bài bạc gái gú (song kỵ trở lên là phá cách) · 7. cách cục xấu phòng bệnh đau hành hạ, nghiệp lực bệnh. (chú: mệnh tam phương (lộc, quyền)(dương hóa) thì chiếu tốt hơn là tọa thủ. Chiếu (dương trung chi dương cung) thì có thể khai sáng, đứng lên hành động, phát huy bên ngoài. Tọa thủ (dương trung chi âm cung) thì dễ chịu trách nhiệm, ngồi diễn thuyết, ở nội bộ. Ngược lại (khoa kỵ) (âm hóa) thì thích tọa chứ không thích chiếu. Nói đơn giản là lộc quyền thích nhậpphúc đức tam phươngcòn khoa kỵ thì thích tọamệnh tam phương)"
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. Vẻ mặt ôn hòa, vui vẻ thân thiện · 2. Tổ tiên có dư ấm, cha mẹ có tổ ấm · 3. thân cận tôn trưởng thích học tập nhưng phòng học nhiều mà ít thành.",
        "quyen": "1. hoạt diệu, ngạo cốt, ái hiện, hư vinh (gia lộc) ngạo mạn (gia kỵ) · 2. tốt nhất là chuyên nghiệp chuyên kỹ thì nói năng có trọng lượng · 3. cách cục tốt học hỏi cao, tập tính trí tuệ triết lý · 4. Phòng ngạo mạn vô lễ, mắt không có người trên, Phòng tự đại cao nói hay làm dở.",
        "khoa": "1. Nói năng du nhã, thân cận hữu đức..",
        "ky": "1. cực đoan quá khích, không tiếc lời (thêm quyền càng ác liệt) vô học, yêu hận kích động · 2. ghét lễ nghi phiền phức, không thích lễ giáo trói buộc · 3. Phòng chửi bới vô văn hóa, tri thức quét rác."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "Theo Khâm Thiên & Sách 672 — Phúc Đức Tự Hóa Lộc (Ly tâm -): Sống phóng khoáng, thích mơ mộng nhưng dễ thiếu mục tiêu dài hạn, chi tiêu thiếu kế hoạch. Nếu gặp Tha cung phi Kỵ vào cùng sao (song Kỵ) dễ bị lừa tiền vì cả tin.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Phúc Đức Tự Hóa Quyền (Ly tâm -): Dễ tự cao, trọng hình thức bên ngoài hơn thực chất hoặc hăng hái lúc đầu rồi nản chí.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Phúc Đức Tự Hóa Khoa (Ly tâm -): Tâm thái nhẹ nhàng nhưng dễ mềm lòng, đa cảm, thiếu dứt khoát.",
        "ky": "Theo Khâm Thiên & Sách 672 — Phúc Đức Tự Hóa Kỵ (Ly tâm -): Tâm trạng dễ tự sinh phiền não vu vơ, yêu ghét thất thường, độ nhẫn nại chưa sâu; nếu nhận Phi Lộc từ Tha cung cùng sao dễ mang tiếng vô ơn hoặc sinh oán.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phúc Đức trực tiếp động chạm đến tâm thái hưởng thụ và trục Tài – Phúc: Tự Lộc dễ tiêu hao cảm tính; Tự Quyền dễ hiếu thắng; Tự Khoa dễ ưu nhu; Tự Kỵ hay tự dằn vặt rồi buông (cần Tự Hóa Hướng Tâm từ Tài Bạch hỗ trợ)."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. vượng gia ích trạch, phúc ấm con cháu · 2. tổ đức lưu danh hoặc tổ tiên đã từng phát đạt · 3. hòa khí nhập gia, tình cảm thắm thiết hưởng thụ cuộc sống · 4. họ hàng hòa thuận · 5. phong thủy phúc trạch",
        "quyen": "1. tổ tiên có người làm lớn · 2. trong nhà có người dạy bảo nghiêm khắc, đối với gia đình (nhân, sản) tính bảo vệ mạnh · 3. sức sống tích cực, gia vận hưng vượng, khuyếch trương sản nghiệp · 4. đời sống vật chất cầu kỳ, chú trọng vẻ bên ngoài · 5. Hội lộc phòng xa hoa thái quá.",
        "khoa": "1. nhập xuất có tính toán, lo ngại mất mát, gia trung thường dự trù cho bất cứ tình huống nào · 2. nặng đời sống tinh thần, đời sống giản dị, nếp sống thư hương.",
        "ky": "1. khăng khăng nói đi nói lại, lải nhải · 2. phòng cá tính tư lợi, nhỏ mọn · 3. cách cục xấu lâu dài sinh bất lương, tính cách chơi bời thành thói quen, nghiện · 4. tổ đức vô phương, trạch gia khiếm trữ · 5. phòng thân sơ rời xa, làm giàu bất nhân, về già cô độc · 6. tốt nhất nên tập từ bi, trí tuệ, triết lý học tập."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. Tùy duyên tự tại, không phải là tích cực. Không đủ chuyên nghiệp · 2. Phúc dầy như nguyện, phúc tới tâm linh, tâm sự trưởng thành · 3. thích hợp công việc hứng thú · 5. thích hợp văn nghệ, ăn uống, hưu nhàn sản nghiệp, cũng có thể xử lý chuyện công việctài hoa, tinh thần, tâm linh.",
        "quyen": "1. phòng thật muốn tham công lớn, đại thủ bút khoe khoang · 2. tích cực, hăng hái, nhiều giao thiệp, xã giao. Dễ dàng gây dựng sự nghiệp · 3. thích nghi nhất chuyên nghiệp, chuyên kỹ đặc thù · 4. cách cục kém phòng mơ tưởng viển vông, nói thì hay làm thì dở.",
        "khoa": "1. thích hợp xử lý tâm linh, văn hóa, triết học, hưu nhàn sự nghiệp.",
        "ky": "1. Tốt nhất lấy hứng thú làm nghiệp · 2. Phòng tính nhỏ mọn, khăng khăng, thái độ xử xự kém tăng thêm thống khổ · 3. mệnh cách kém, nhập thác hành, dụng thác tâm, thất vọng, thất bại. Trời không chiều ý người, rất nhiều khốn khổ, làm thì nhiều mà công thì ít · 4. nên có một kỹ năng trong người, cũng có thể làm kỹ nghệ, mỹ học, tài ba, tâm linh, tôn giáo, văn nghệ nghiệp · 5. thích hợp đi làm an ổn · 6. Phòng hôn nhân bằng mặt không bằng lòng (tinh thần cung xung hôn nhân)."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. thích náo nhiệt, lạc quan thân thiện. Vui mừng đối đãi người, lấy hứng thú lạc thú kết bạn · 2. thích đem sung sướng vui vẻ lây cho xung quanh, bạn bè thường kiểu có vui cùng hưởng · 3. ít so đo, không ghi nhớ · 4. thích lạc quan vui vẻ kết bạn.",
        "quyen": "1. Muốn biểu hiện, sĩ diện hão, nhiều hào khí · 2. thích kết giao nhà giàu quý tộc · 3. phòng rượu thịt đầy mâm quá lãng phí · 4. phòng nịnh bợ, hư vinh.",
        "khoa": "1. quân tử đạm giao, ôn lương cùng khiêm nhượng.",
        "ky": "1. sợ cô độc, tịch mịch nhưng không phải là lý trí tính. Nhân tế lui tới giao vãng · 2. hoặc quái gở tụ tập lại, hàng rác rưởi · 3. từ bi hỷ xả, không ngại bố thí (tôn giáo tinh)"
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. vui thích, tiêu dao, sáng sủa, tính khí tốt, vô sở vị, ít so đo, tùy theo hoàn cảnh · 2. thích chuyện mới, thích làm chuyện bên ngoài, thích náo nhiệt · 3. phòng quá mức u mê, mê tình hoặc cảnh, vì tình mất chí · 4. phòng lòng ít tích cực, không có ý thức ưu hoạn, dễ quyên vết xe đổ · 5. có phúc, gặp nạn có tường, chuyện lớn hóa nhỏ, thọ trường, về già tốt · 6. gặp thiên tài tinh dễ trúng giải, tiền bất ngờ · 7. người tu hành phóng hạ, tự tại (tông giáo tinh)",
        "quyen": "1. hiếu thắng, tự thị, ngạo cốt, sĩ diện tự ái (thêm lộc:lòng hư vinh nặng, thêm kỵ cá tính kịch liệt, tính tình xấu) · 2. tích cực cùng tiến thủ, phòng mơ tưởng viển vông, nói hay làm dở · 3. phùng thiên tài tinh thì trúng giải, tiền ngoại ý.",
        "khoa": "1. tu dưỡng tốt, có phẩm vị · 2. tâm bình khí hòa, hàm dưỡng tốt, có nhiều quý nhân · 3. có thể tiếp xúc tôn giáo, triết học",
        "ky": "1. cá tính kịch liệt, xung động, hung ác, tàn nhẫn. Dễ chiêu thị phi, gặp nạn dẫn họa · 2. cá tính phù phiếm, thiếu lo xa nghĩ rộng · 3. phúc mỏng phòng tai bệnh, tổn thọ, cô quả · 4. tốt nhất là đơn giản tích phúc, tu tâm dưỡng tính (phúc chưa đủ) · 5. chớ nên đánh bạc đầu cơ · 6. tu hành giả vô duyên đại từ, đồng thể đại bi (tông giáo tinh)"
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. Tâm khoan thể bàn, hưởng thụ cuộc sống, lười biếng, sợ chảy mồ hôi · 2. thâm tâm nghĩ vẩn vơ, tùy theo hoàn cảnh (tông giáo tinh) · 3. phòng lười biếng thành tính, không ôm chí lớn.",
        "quyen": "1. sức sống, năng động, hăng hái, có sức chống chịu · 2. thường nên công việc nghề có sức chịu đựng, đảm thức, chuyên kỹ · 3. dám chịu khổ, dám hưởng thụ. Thích đời sống vật chất.",
        "khoa": "1 cử chỉ không nhanh không chậm, du nhã · 2. ôn văn, ôn hòa, ưu nhu.",
        "ky": "1Vui vẻ không mệt mỏi, Lòng dạ chính trực không bao xẩy ra, Bệnh thích sạch sẽ, Thích chưng diện chỉnh hình [ thái âm tinh ] · 2. cách cục kém thì không ý chí, tự hủy hoại mình, tính cách nửa này nửa nọ, tự yêu chính mình các loại… · 3. thường lo buồn sức khỏe, cách cục kém nghiệp lực bệnh · 4. khổ hành tu trì, thân tâm hợp nhất (tôn giáo tinh)."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. Phúc dầy có tài, phúc báo tốt, tứ phương có tài, tài tới dễ dàng (không phải tự mình kiếm được) · 2. cơm áo không lo, không lo thiếu thốn · 3. lạc quan ít so đo, ít tính toán tiền bạc. tuy duyên, không mưu cầu · 4. cách cục tốt có thể hứng thú trong nghề nghiệp, vui vẻ kiếm tiền · 5. thích hợp tài ba, tâm linh, văn hóa các loại công việc. Cũng có thể xử lý công việc nhàn hạ, lưu hành thời thượng · 6. gặp thiên tài tinh, trúng thưởng, tài ngoại ý.",
        "quyen": "1. dục vọng tiền bạc lớn, muốn kiếm tiền mau, Thích túi đựng đầy tiền, dám kiếm dám tiêu · 2. tích cực, hăng hái, tham công lớn, chỉ vì cái lợi trước mắt · 4. nên chuyên nghiệp, kỹ thuật sinh tài · 5. gặp thiên tài tinh, đầu cơ, đánh bạc.",
        "khoa": "1. dục vọng kiếm tiền ít, thu chi thăng bằng · 2. kim ngạch nhỏ thì quay vòng dễ dàng.",
        "ky": "1 cách cục xấu, vì tài mà mệt, vì tiền mà hao tổn tinh thần · 2. hoặc tính toán tỷ mỷ, yêu tài như mạng (gặp vũ khúc tài tinh hóa kỵ thủ tài nô là so đo từng chút) · 3. hứng thú nhiều thay đổi, ít chịu đựng, tính nhỏ mọn, khăng khăng cố chấp · 4. hoặc thích đánh bạc, tự tao nghiệp chướng · 5. bạc phúc, tổn phúc, phòng tai nạn tàn phế (phúc đức kỵ xuất)"
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. thích trẻ con, tình cha con vui vẻ, từ tâm thiện chân, phúc ấm con cháu · 2. hòa nhã buông phóng, nhưng phòng cưng chiều quá · 3. mình thích giao lưu bên ngoài · 4. Từ bi hỉ xả (tông giáo tinh).",
        "quyen": "1. dạy dỗ nghiêm khắc, tuyệt đối phục tòng · 2. muốn con cái thành rồng, rèn sắt thành thép.",
        "khoa": "1. tính dài lâu, tinh thần giáo dưỡng.",
        "ky": "1. phòng trẻ con sủng ái quá mức hoặc dạy dỗ không thích đáng · 2. nhiều cố chấp thiên lệch. Bận tâm con cái · 3. mình cũng khó sống ở nhà · 4. Phòng tự thân nhiễm tính nghiện ngập."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. đối với người khác phái nhiều cảm tính, nhu tình. Nhưng phòng đa tình mà nhụt chí, ngây ngất trong ôn nhu hương · 2. phòng đa tình làm mờ lý trí dễ là đứng núi này trông núi nọ mà sinh ngoại tình hôn · 3. lộc chiếu sự nghiệp kiếm tiền dễ dàng, bất luận công việc hoặc kiếm tiền, tìm khác phái đối tượng là tốt nhất · 4. gặp thiên tài tinh thì dễ trúng giải và gặp tài bất ngờ.",
        "quyen": "1. đối tình cảm thì chiếm hữu, muốn chi phối mạnh mẽ. luyến ái mạnh mẽ sau khi cưới thì ước pháp tam chương (những điều khoản nhỏ) · 2. nếu dụng tâm sự nghiệp thì chiếm được thành công nhưng phòng mơ tưởng viển vông (quyền chiếu sự nghiệp)",
        "khoa": "1. tình cảm hơi trọngkhí phầncùng cảm giác. Thêm lộc:lãng mạn · 2. nhiều quý nhân khác phái.",
        "ky": "1. Khăng khăng luyến ái. Đối với tình cảm chuyên chú u mê. Phòng khi yêu sinh hận muốn chết (gia quyền càng biểu lộ rõ) · 2. cách cục kém phòng đào hoa tới mà bỏ vợ bỏ chồng, tình thánh (tình cảm quá dư thừa) · 3. chớ đánh bạc, đầu cơ (phu thê –phúc phần tài, không dầy)"
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. nặng tình an hem, ít so đo, thường cậy nhờ gia sản · 2. tài phúc dầy, tiền bạc vừa ý · 3. phúc dầy ít bệnh, sống thọ · 4. phu (thê), tử cả hai đều vui vẻ · 5. lạc quan biết đủ, ít có nghiêm cẩn quản lý tài sản.",
        "quyen": "1. can thiệp vào chuyện huynh đệ, tranh đấu với an hem không khoan nhượng · 2. mạnh dạn, tích cực, hăng hái · 3. tốt nhất là tích cực, chuyên nghiệp, chuyên kỹ mở mang sáng tạo · 4. phòng chủ quan quá nặng không tiếp thu lời khuyên thẳng thắn (quyền xung giao hữu).",
        "khoa": "1. trữ súc, bảo hiểm. Phòng bị thì đỡ lo · 2. dưỡng sinh, bảo kiện",
        "ky": "1. làm người so đo vô tình (xung giao hữu) · 2. tay chân tình cảm, anh em hao tài (phúc đức- huynh đệ đích điền trạch) · 3. ưu nghi kiện khang · 4. phòng hôn nhân bằng mặt không bằng lòng (xung hôn nhân lục vị)"
      }
    ]
  },
  {
    "id": "dien_trach",
    "name": "Cung Điền Trạch",
    "shortDesc": "Thu tàng cung (1–6 của Tài Bạch), chủ về tông thân gia tộc, gia đình, bất động sản và tài khố tích lũy, hoàn cảnh sống, tổ đức và năng lực hình tượng của con cái. Thuộc Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Điền Trạch là \"Thủ thành vị\" (kho giữ của), nên tối kỵ Tự Hóa Ly Tâm xuất (đặc biệt Tự Lộc xuất và Tự Kỵ xuất làm trống kho, hao tán điền sản). Tự Hóa Hướng Tâm từ Tử Tức chiếu về giúp giữ gìn gia trạch bền hơn.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Điền Trạch có Sinh Niên Hóa Lộc, gia đình hòa thuận, được hưởng phúc ấm tổ nghiệp, cha mẹ sống thọ và có duyên sớm sở hữu bất động sản hoặc kinh doanh ngay tại nhà. Nữ mệnh dễ vượng gia đạo.",
      "quyen": "Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Quyền, gia thế vững vàng hoặc bản thân tự tay gây dựng điền sản tốt, nhà cửa rộng rãi khang trang, thích hợp tự mở cơ sở kinh doanh, cho thuê hoặc làm bất động sản.",
      "khoa": "Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Khoa, nếp nhà thanh nhã, gia phong nề nếp, đời sống vật chất bình dị nhưng ít tranh chấp.",
      "ky": "Theo Sách 672: Khi Điền Trạch mang Sinh Niên Hóa Kỵ (Điền là kho giữ của 1–6 với Tài Bạch), sinh hoạt gia đình dễ có áp lực hoặc nhà cửa khiêm tốn, nhưng hợp lối sống tiết kiệm, giữ thành quả chắc chắn (\"tích tiểu thành đại\"), đi làm hưởng lương ổn định hoặc bán lẻ."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. gia thế tốt, được tổ ấm, nhờ tổ nghiệp, được phúc gia đình · 2. hưởng thụ những thứ có sẵn, cuộc sống điều kiện hậu đãi · 3. tổ địa có khả năng phát tích · 4. gia đình hài hòa ít tai bệnh, cuộc sống an cư lạc nghiệp · 5. Thường anh em vị trí út · 6. gia trạch hưng vượng, con cái có tiền đồ · 7. bất động sản duyên tốt, trợ trí sản · 8. tài sản tăng giá trị lớn, tài sản khoảng đất nhiệt náo, giá đất cao (gặp thiên tài tinh gặp lộc quyền) · 9. địa ốc nhiều, bất động sản sinh tài, nhưng cho mướn, nhà mình mở tiệm doanh lợi, cũng có thể kinh doanh nhà nghỉ, quán cà phê, hưu nhàn sản nghiệp · 10. chỗ ở dễ chịu rộng lớn, nhà ở dễ có sân trước lớn đất trống hoặc ngó mặt đường qua lại (trống trải)(dịch chú:chỗ này kinh nghiệm phải coi nam phái tam phương nữa nhất sao tuần đóng xung cung vcd. Thuộc về phái phong thủy tử vi) · 11. nữ mệnh vượng phu ích tử",
        "quyen": "1. gia giáo nghiêm · 2. gia thế tốt, gia đình tinh thần phấn chấn, sức sống, gia đình là thành tựu của ta, cũng dễ nhờ tổ nghiệp · 3. chỗ ở cao lớn, khí phái hoặc khu vực sầm uất, đáng tiền (thiên tài tinh) · 4. địa sản nhiều, bất động sản sinh tài, có thể cho mướn hoặc mở tiệm ở nhà kinh doanh · 5. coi trọng đời sống vật chất.",
        "khoa": "1 gia đình bình thuận, cuộc sống chất phác điềm thích · 2. gia đình kiểu thư hương.",
        "ky": "1. gánh vác gia đình trách nhiệm, thiếu nợ gia đình, mệt nhọc, cuộc sống gánh gồng · 2. con trai trưởng (hoặc có con trai trưởng cá tính) cần nhất tay trắng dưng nghiệp · 3. gia thế không vượng hoặc trong nhà lục đục, thành viên trong nhà ít có tiền đồ · 4. phòng kinh tế áp lực (thu vào ít chi ra nhiều) · 5. trí sản dựa vào bản thân (lượng sức mà làm, để tránh gánh nặng quá) · 6. nhà ở cũ nhỏ hoặc hoàn cảnh trở ngại, Phòng bài bố phong thủy xấu · 7. phòng gia vận không tốt, nhân sự bất an, nhiều con cháu ít phúc · 8. dễ không sống ở nhà · 9. thường đi làm bên ngoài, buôn bán bên ngoài, nên tiết kiệm chi tiêu, đi làm thêm. Làm những nghề cố vấn, kỹ thuật, môi giới · 10. nữ mệnh gánh vác gia đình, thường làm chức nghiệp đàn bà (chú: mệnh tam phương lộc nhập điền trạch tam phương, thì côn trọng cư tiểu, không đủ cá tính. ngược lại kỵ nhập điền trạch tam phương thì côn trọng cư trường, tích cực trách nhiệm. Mà điền tam phương lộc nhập, quyền nhập vào mệnh tam phương thì gia đình hoàn cảnh tốt, ấm no hạnh phúc. Ngược lại kỵ nhập thì xấu bản thân gánh nặng trách nhiệm.)"
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. nề nếp gia phong tốt · 2. an gia định trạch, hiếu dưỡng phụ mẫu · 3. gia vận tốt có khả năng chuyển đổi nhà, cũng sẽ ở nhà đẹp đẽ (phụ mẫu cung- hình dáng bên ngoài) · 4. thân thích lui tới phần nhiều lễ độ hòa nhã · 5. họ hàng nhiều người tri thức hoặc có người đảm nhiệm chức vụ · 6. có thể theo nghề lão nhân hưu nhàn, nghiệp phụng dưỡng.",
        "quyen": "1. nhà ở bên ngoài khí phái đáng tiền · 2. trong tông môn có nhiều người đi học hoặc gia tộc có người đảm nhận chức vụ cao · 3. cha mẹ ở trong gia tộc đức cao vọng trọng · 4. còn phòng gia tộc quá khắt khe.",
        "khoa": "1. nhà ở hoàn cảnh điềm tĩnh, thư hương, mát mẻ · 2. môn đệ danh tiếng tốt, tông thân nhiều nhã sĩ.",
        "ky": "1. phần nhiều chuyển nhà, thoái sản, bất ổn, hao tài, kinh tế không yên, chi thu quá mức hoặc thu không đủ chi · 2. cùng trưởng bối khó ở lâu, ít có thể phụng dưỡng cha mẹ, gia đình làm trưởng bối bận tam · 3. phòng cuộc sống nhiều phập phồng · 4. thiếu ngân hàng tiền vay · 5. chỗ ở không phải là địa chỉ hộ tịch (ở trọ) · 6. danh nghĩa không thích hợp đứng tên bất động sản · 7. phòng bị vỡ nợ, không thể đứng ra vay tiền bảo đảm · 8. môn đệ danh tiếng kém, trước cửa đìu hiu."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. gia đình che chở cho ta, Phúc ấm sản nghiệp tổ tiên để lại · 2. Tổ tiên dư ấm, tông thân hòa mục · 3. gia đình thu nhập cao, cuộc sống hậu đãi hưởng thụ · 4. gia vận hảo, gia trạch an, sinh khí trạch phúc · 5. nhà ở dễ chịu rộng rãi · 6. bất động sản được phúc",
        "quyen": "1. Gia vận cường, kinh tế tốt, thu nhập cao · 2. gia đình tinh thần phấn chấn, có sức sống · 3. đời sống vật chất tốt, xa hoa lãng phí.",
        "khoa": "1. tinh thần, thư hương, đạm nhã, chỉnh tề, thanh tĩnh · 2. tổ ấm không dầy · 3. trong nhà ít khi ầm ỹ.",
        "ky": "1. Cư gia hoàn cảnh kém hoặc dương trạch nghèo nàn · 2. gia trạch không yên, hao tài, bệnh, mọi sự bế tắc · 3. gia đạo bị lỗi, thân sơ ly biệt · 4. tâm tình bất nhất, phiền lòng, ở nhà không sống được."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "Theo Khâm Thiên & Sách 672 — Điền Trạch Tự Hóa Lộc (Ly tâm -): Bề ngoài gia cảnh tươm tất nhưng bên trong thiếu sự chăm chút, quản lý tài sản gia đình chưa chặt; dễ làm kinh doanh tiền mặt tại gia. Gặp Tha cung phi Kỵ đụng vào dễ thất thoát tài khố.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Điền Trạch Tự Hóa Quyền (Ly tâm -): Nhà cửa tưởng vượng nhưng các thành viên dễ tự ý hành động, can thiệp lẫn nhau thiếu đoàn kết.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Điền Trạch Tự Hóa Khoa (Ly tâm -): Gia đình giản dị, giữ nếp văn hóa nhưng quản lý tài sản mang tính chừng mực.",
        "ky": "Theo Khâm Thiên & Sách 672 — Điền Trạch Tự Hóa Kỵ (Ly tâm -): Dễ âm thầm hao hụt tiền của, hay dời chỗ ở hoặc người nhà có khoảng cách; tối kỵ để nhà cửa thiếu ánh sáng, ẩm thấp bừa bộn.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Điền Trạch là \"Thủ thành vị\" (kho giữ của), nên tối kỵ Tự Hóa Ly Tâm xuất (đặc biệt Tự Lộc xuất và Tự Kỵ xuất làm trống kho, hao tán điền sản). Tự Hóa Hướng Tâm từ Tử Tức chiếu về giúp giữ gìn gia trạch bền hơn."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. xuất thân gia thế tốt, đắc tổ ấm, nhờ tổ nghiệp · 2. gia vận bình thuận, cuộc sống điều kiện hậu đãi · 3. nên theo nghiệp bất động sản, kiến trúc (thiên tài tinh), bất động sản cho mướn, tiệm cơm quán trọ hưu nhàn sản nghiệp · 4. dễ dàng xây thêm, trang hoàng (gặp quyền hội).",
        "quyen": "1. gia phúc tổ ấm, xuất thân gia thế tốt, nhờ tổ nghiệp · 2. gia vận hưng vượng, nặng đời sống vật chất · 3. có thể tại nhà mở tiệm, bất động sản cho mướn doanh lợi. Bất động sản nghề nghiệp (thiên tài tinh) · 4. Dễ dàng xây dựng, trang hoàng (gặp lộc hội)",
        "khoa": "1. sử lý sổ sách, kế toán, quản lý tài sản công việc.",
        "ky": "1. gia đình trách nhiệm gánh nặng, đa số là con trai trưởng · 2. sau khi cưới tốt nhất ly tổ lập nghiệp (xung phu thê) · 3. thích hợp đi làm hưởng lương, khổ cực khởi nghiệp. Thích hợp xử lý kỹ thuật, môi giới, Cố vấn nghề phục vụ · 4. thích hợp tiệm, nhà phân ra · 5. kinh doanh vốn nhỏ, tiền mặt buôn bán, đồ dùng hàng ngày, vật tiêu hao, tạp hóa, ngũ kim, vật phẩm thường có trong gia đình · 6. hôn nhân ít có thời gian sống chung cạnh nhau (xung phu thê)."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. gia đình kinh tế chi ra năng lực tốt · 2. gia đình (tộc) nhân khí vượng, nhân mạch tốt, thân hữu hay lui tới · 3. nhà ở gần trạm xe, khu chợ đêm, nơi hoạt náo nhiều người đi lại · 4. nên theo nghiệp cà phê, nghệ thuật uống trà, hưu nhàn sản nghiệp · 5. láng gieg hòa thuận, lui tới hô ứng · 6. gia sản nhiều.",
        "quyen": "1. Kinh tế tốt mà chi ra nhiều · 2. gia đình (tộc) nhân khí cường, chính thương quan hệ tốt · 3. gia sản nhiều · 4. có thể theo nghiệp bán sỉ, bán buôn.",
        "khoa": "1. gia đình danh khí tốt, vãng lai tương phù trì.",
        "ky": "1. Phòng hao tài, bại sản, phá tán. Nhập không đủ chi, kinh tế nguy cơ. Cuộc sống nhiều phập phồng · 2. chỗ ở ít người ở · 3. gia đình nhân khí không vượng, phòng người thân không thật, láng giêngf không thuận, trước cửa đìu hiu xe ngựa."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. gia thế tốt, đại nghiệp lớn, phát vận tốt, Phát tài phú (thiên tài tinh) · 2. môn diện hảo, phòng ốc rộng có đình viện · 3. gia tộc hưng vượng, xã hội quan hệ tốt · 4. đổi chỗ ở, càng đổi càng tốt, dễ dàng cư trú tân (hảo) là phòng ở · 5. thường có cơ hội ở bên ngoài · 6. bên ngoài trống trải hoặc có đường xe lớn chạy qua, hoàn cảnh di nhân, Cũng có thể khu vực đáng tiền · 7. cẩn trọng trong quan hệ láng giêng, đối với tông thân thì nhiệt tình vui vẻ, xã hội quan hệ tốt · 8. dễ dàng tông môn có sĩ thân văn nhân.",
        "quyen": "1. gia thế tốt, gia đại nghiệp đại · 2. nhà sang trọng, diện tích lớn, mặt tiền lớn (thiên tài tinh lộc quyền giao hội) · 3. gia đình hoạt lực, tinh thần phấn chấn, gia vận vượng, phát phú (thiên tài tinh) · 4. tông môn nhiều công chức, nhân viên hoặc tông môn có địa vị cao · 5. ngoài cửa nhiệt náo hoặc đường xe chạy nhiều · 6. tông môn thành tựu cao, chính thương quan hệ tốt, còn phòng giàu mà không sang.",
        "khoa": "1 môn đệ thanh danh tốt · 2. tông môn nhiều văn sĩ. Gia đình thư hương.",
        "ky": "1. ra đời thân thế kém hoặc phònggia đạo trung lạc · 2. dễ dàng dọn nhà, thoát sản, hao tài, Hao tán · 3. không thích hợp mình danh nghĩa trí sản, bất động sản duyên mỏng (vãn) · 4. nhà cũ, bề mặt kém, chỗ ở hẻo lánh. Ở nhà hoặc hoàn cảnh trở ngại hỗn loạn · 5. Phòng đàn ông bạc nhược (nam đinh mỏng hoặc không tiền đồ) · 6. Môn đệ danh tiếng kém hoặc tông sơ hôn cách."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. gia đình hòa thuận, gia vận bình thuận · 2. sinh hoạt nhàn rỗi chỗ ở rộng rãi dễ chịu · 3. đời sống vật chất hưởng thụ hậu đãi, không phải con trai trưởng cách · 4. thích hợp nhà, quán hợp nhất kinh doanh",
        "quyen": "1. Hoàn cảnh sinh hoạt tích cực, hữu kính. Gia đình tinh thần phấn chấn, sức sống · 2. đời sống sinh hoạt mắc tiền · 3. thích hợp tại nhà mở tiệm thu doanh lợi.",
        "khoa": "1. sinh hoạt hoàn cảnh điềm tĩnh, ưu nhã.",
        "ky": "1. Hoàn cảnh sinh hoạt trở ngại, phòng gia đình rối bời, gia trạch không yên · 2. Thiếu nợ gia đình, cuộc sống bận rộn, việc nhà hoặc kinh tế áp lực lớn · 3. không thích hợp kinh doanh tại nhà · 4. dễ mà khó ở trong nhà."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. được gia đình tốt, gia thế tốt, điều kiện hậu đãi · 2. kinh tế tốt, tiền mặt thuận lợi, có kể hoạch quản lý tài sản · 3. thiện quản lý tài sản, có thể cho vay · 4. thích hợp bất động sản cho mướn, kinh doanh tiệm cơm quán trọ, nghề nghiệp hưu nhàn · 5. có thể đầu tư nghề bất động sản (thiên tài tinh lộc, quyền) · 6. có thể ở cùng cha mẹ (tài bạch là cha mẹ của tật ách cung)",
        "quyen": "1. gia thế tốt. kinh tế mạnh, gia đình hoạt lực, tinh thần phấn chấn · 2. nếu như quản lý tài sản giỏi có thể cho vay lấy lời · 3. dễ dàng chi thu khoản tiền lớn · 4. có thể tự mở tiệm kinh doanh cho mướn, kinh doanh tiệm cơm nhà nghỉ. cũng có thể đầu tư bất động sản (gặp thiên tài tinh lộc quyền hoạch phát) · 5. trọng vật chất sinh hoạt.",
        "khoa": "1. kế toán quản lý tài sản, thu chi còn có dư",
        "ky": "1. hao hụt tiền bạc, hao tổn, thối bại, áp lực · 2. gánh nặng không dễ gởi tiền cũng rất dễ thiếu nợ. Phòng áp lực vay tiền · 3. tốt nhât là đi làm hưởng lương · 4. phòng sự nghiệp héo tàn, phòng đầu tư thất bại · 5. trí sản bỏ nhiều công vốn, lại còn phòng thiếu nợ · 6. không nên làm bất động sản đầu tư, dễ dàng thua thiệt tiền · 7. nên tính toán tỷ mỉ, tăng thu giảm chi (tượng thối bại)"
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. tài sản ấm tử tôn, tổ nghiệp truyền con cháu · 2. dễ dàng mua bán bất động sản · 3. phần nhiều trọ bên ngoài, chuyển nhà · 4. nhà lớn · 5. có thể theo sự dạy dỗ trẻ con.",
        "quyen": "1. tài phú (thành tựu tử nữ) · 2. gia đình (tộc) coi trọng dạy dỗ, thành tựu trợ giúp trẻ con · 3. tổ nghiệp thành tựu hậu bối · 4. trạch viện lớn.",
        "khoa": "1. gia đình (thư hương khí tức) trẻ con nhu thuận văn nhã · 2. dân chủ cách thức dạy dỗ, sản nghiệp truyền lại cho con không nhiều.",
        "ky": "1. Tiểu hài tử cầnChia sẻ gia kế. Cha nợ con trả · 2. ta ở nhà không sống được · 3. ít dạy dỗ con cái hoặc không chú trọng · 4. phòng dọn nhà, thoái sản, hao tài, phá khố. Cuộc sống nhiều phập phồng, kinh tế nguy cơ · 5. gia đình ly tâm lực, tông sơ phân ly."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. trí sản kết hôn cũng dễ phối ngẫu danh nghĩa có ghi danh bất động sản · 2. cuộc sống hôn nhân vui vẻ, ít có vấn đề gia đình · 3. gặp thiên tài tinh đầu tư bất động sản có lợi · 4. sau khi cưới tài sản vững vàng hơn · 5. người nhà hoặc hàng xóm quan tâm thúc đẩy thành hôn nhân.",
        "quyen": "1. gia đình thành tựu chi phối hôn nhân của ta · 2. trí sản kết hôn sau khi cưới dễ lại đổi sang nhà lớn · 3. sau khi cưới có thể có nhiều tài sản ổn định · 4. gặp thiên tài tinh có thể đầu tư bất động sản được lợi.",
        "khoa": "1. thanh tĩnh yên ổn hôn nhân, coi trọng đời sống tinh thần.",
        "ky": "1. sau khi cưới không thích hợp đại gia đình, nên ra ở riêng cho đỡ rắc rối · 2. phối ngẫu sẻ chia gia kế · 3. vợ chồng ít sống cạnh nhau (nhiều thì có phần mệt mỏi) · 4. phòng hôn nhân sinh hoạt cứng nhắc · 5. ít nên hợp tác đầu tư vì không hợp tính."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. Gia đình hoàn cảnh tốt (hoặc gia thế tốt). Gia đình hòa thuận, cuộc sống hậu đãi. Nhưng quản lý tài sản không nghiêm cẩn · 2. tự mình mở tiệm kinh doanh kiếm lợi. Dễ quán, nhà kết hợp · 3. Tài khố dồi dào, chi ra thuận lợi, nhưng anh em lợi nhiều · 4. Bất động sản sinh tài có thể thu lợi, thích hợp kinh doanh hưu nhàn sản nghiệp (trồng cây cảnh chẳng hạn), tiệm cơm, quán trọ, cho mướn nghiệp. Cũng lợi cho đầu tư tài sản (thiên tài tinh) · 5. Gia tộc nhân khí tốt đẹp.",
        "quyen": "1. Gia đình hoàn cảnh tốt (gia thế tốt). Đời sống vật chất mắc tiền · 2. tự mở tiệm kinh doanh kiếm lợi. dễ nhà, quán kết hợp · 3. kinh tế hùng hậu, gia đình anh em cũng giúp đỡ kinh tế cho mình · 4. Bất động sản sinh tài, cũng có thể đầu tư địa ốc sản nghiệp (thiên tài tinh) · 5. phòng gia môn thô bạo ngang ngược (xung giao hữu) xa hoa lãng phí.",
        "khoa": "1. gia đình quản lý tài sản kế hoạch, thu chi cân bằng · 2. Cuộc sống điềm đạm giản lược.",
        "ky": "1. gia cảnh kém, anh em gánh vác gia đình sinh hoạt, không phải là con trưởng · 2. gia cảnh mà tốt, anh em tự kinh doanh, độc lập môn hộ · 3. Phòng hao tài, hao tán, dần dần tiêu điều · 4. Không thích hợp nhà, quán kết hợp kinh doanh · 5. Phòng thân sơ bạn hữu rời xa, trước cửa đìu hiu không ai lui tới (xung giao hữu)"
      }
    ]
  },
  {
    "id": "quan_loc",
    "name": "Cung Quan Lộc",
    "shortDesc": "Cung Khí Số (số 9 dương cực), chủ về công việc, phương thức kiếm tiền, hình ảnh năng lực của phối ngẫu (Thiên Di của Phu Thê), tình cảm ngoài hôn nhân và bàn học. Thuộc Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Quan Lộc là cung Khí Số nên Tự Hóa phản ánh biến động nghề nghiệp. Tự Lộc/Tự Kỵ tránh giam vốn dài hạn; Mệnh – Tài – Quan tam phương hội nhiều Lộc thuận thương mại, nhiều Quyền thuận chuyên môn lãnh đạo, nhiều Khoa thuận kế hoạch ổn định, nhiều Kỵ cần chăm chỉ chuyên sâu.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Quan Lộc có Sinh Niên Hóa Lộc, công việc thường thuận lợi, đơn hàng đều đặn, chức vụ như ý và phối ngẫu cũng có duyên xã giao tốt (do Quan Lộc là Thiên Di của Phu Thê). Đồng thời cần giữ ranh giới tình cảm nơi công sở.",
      "quyen": "Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Quyền, năng lực làm việc mạnh mẽ, ứng biến nhanh, hợp lãnh đạo, mở rộng kinh doanh hoặc làm chuyên môn kỹ thuật cao; phối ngẫu cũng tháo vát đảm đang.",
      "khoa": "Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Khoa, công danh có quý nhân nâng đỡ (do Quan là cung khí số vận trình), tác phong điềm đạm vững vàng, hợp công tác văn phòng, hoạch định kế hoạch (tránh do dự lỡ cơ hội).",
      "ky": "Theo Sách 672: Khi Quan Lộc mang Sinh Niên Hóa Kỵ, công việc thường bận rộn áp lực, hay phải tự tay làm hết mọi khâu, thích hợp đi làm hưởng lương ổn định hoặc kinh doanh tiền mặt quay vòng nhanh. Vì Kỵ ở Quan xung Phu Thê, cần tránh để áp lực việc làm lạnh nhạt đời sống vợ chồng."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. vận khí tốt, lạc quan có phúc. dễ kiếm việc, cũng dễ hài lòng với công việc (hàm nghĩa lên chức, phát triển, thu nhập), chức vụ như ý. Phùng đối thời cơ, nhập đối hành nghiệp · 2. thích hợp tự do làm ăn, cũng có thể đi làm yên ổn nhưng mà thường có hoa hồng (vận khí tốt có thể thu nhập nhiều) · 3. cùng con cái sống chung vui vẻ (sự nghiệp- tử nữ là tật ách) · 4. lộc mừng gặp quyền hội thì cơ hội sẽ tốt hơn, khoa thì phát triển lâu dài, kỵ thì có nhiều khổ cực.",
        "quyen": "1. vận khí mạnh dễ dàng được đề bạt, nước chảy thành sông, phát huy sáng tạo. Thường chức vụ đắc ý, sự nghiệp càng ngày càng lớn · 2. vốn có kiến thức cùng tự tin, tích cực cùng khai sáng · 3. Dễ dàng lên chức gây dựng sự nghiệp. Chuyên nghiệp, chuyên kỹ năng lực dễ thích hợp lãnh đạo, mở mang · 4. quyền mừng gặp lộc sẽ biến đổi không gian phát huy, khoa thì quả cảm cùng tinh tế, gặp kỵ thì công việc nặng nhọc, vô cùng mệt mỏi.",
        "khoa": "1 vững vàng · 2. có nhiều quý nhân giúp đỡ.",
        "ky": "1. mệt nhọc (phần nhiều áp lực lớn, thời gian làm việc quá sức). Mắc nợ sự nghiệp, lao lực đến già · 2. cách cục kém phiền lòng, không thuận lợi. Cách cục tốt cũng mệt mỏi · 3. dễ dàng chán việc, làm nhiều mà công ít · 4. nữ mệnh dễ là làm việc phụ nữ · 5. thích hợp đi làm thuê hoặc bán lẻ (chú: kỵ là thu nhập cố định hoặc vất vả kiếm được) (chú:lấy cung vị mà nói bình thường mạng tam phương hỗ kỵ thì nhiều lao tâm, lấy sự nghiệp kỵ nhập mệnh vưu hiển, mà sự nghiệp kỵ nhập tật ách thì lại lao lực, huynh đệ-sự nghiệp 1-6 cộng tông mà kỵ nhập tật ách càng là lao lực)."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. công việc làm trưởng bối cấp trên hài lòng, được tưởng thưởng · 2. tiếng đồn tốt, uy tín hay thích hợp quảng cáo, văn tuyên, nghiệp vụ các loại công việc · 3. cũng thích hợp làm việc từ thiện, viện dưỡng lão · 4. lợi học tại chức bổ túc, vừa làm vừa học.",
        "quyen": "1. lợi cho chuyên nghiệp phát triền, công việc độc quyền · 2. tích cực, hoạt diệu lợi cho chuyên kỹ chuyên nghiệp. công việc có sức thuyết phục · 3. lợi cho quảng cáo, bán giảm giá · 4. học tại chức, vừa làm vừa học",
        "khoa": "1. nên công việc kế hoạch · 2. tinh trí sản phẩm bao trang · 3. văn giáo sự nghiệp · 4. quảng cáo sự nghiệp",
        "ky": "1. bất thiện a dua nịnh hót, có khổ lao mà ít công lao · 2. Phòng công việc tốn sức không được cảm ơn, đảm nhiệm không tốt hoặc không phải mấu chốt chuyện nhiều mà công ít · 3. Phòng công việc không an định, tâm tình lên xuống cuộc sống nhiều phập phồng · 4. nên làm công chức hoặc xí nghiệp đi làm an ổn."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. lạc quan biết đủ, vận khí tốt nhiều chuyện như ý nguyện · 2. sự nghiệp như ý, trôi chảy. Dễ tìm đến công việc hợp hứng thú · 3. Thích hợp giải trí, du lịch, cà phê, nghệ thuật ăn uống, hưu nhàn, mode sự nghiệp.",
        "quyen": "1. tích cực, hăng hái, có mưu đồ cùng tín niệm · 2. thích thể diện, nói tình cảm, nhiều xã giao · 3. hội họp kiếm tiền, càng ngày càng lớn, đại bút thu vào · 4. Nên chuyên nghiệp, đặc thù kỹ năng.",
        "khoa": "1. Thích hợp tinh xảo, mỹ học, tinh thần, tôn giáo, văn nghệ sự nghiệp.",
        "ky": "1. tốt nhất theo công việc hứng thú với mình, công việc mà không hợp ý thì nhiều uể oải · 2. tế ngộ không tốt, phòng sự nghiệp thua thiệt tiền, không vừa ý. Phàm nguy hiểm lớn, thu hồi chậm, áp vốn, trữ hàng, các loại sự nghiệp tương tự đều không tốt (xung sự nghiệp) · 3. nên buôn bán vốn nhỏ, môi giới, kỹ thuật, nghề nghiệp kiểu cố vấn · 4. tốt nhất đi làm yên ổn."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. gia đình ấm, ít so đo · 2. sự nghiệp nhiều bình thuận, vững vàng như ý. Nhưng không kinh doanh mệt mỏi · 3. theo buôn bán, kiến trúc (thiên tài tinh), ngũ kim, trang trí, điện nước, dụng cụ gia đình · 4. Lương cao hoặc công trạng huê hồng tiền lương.",
        "quyen": "1. tích cực, trùng kích. Sự nghiệp nhiều ổn định · 2. lợi cho lên chức, xây dựng sự nghiệp. Chuyên kỹ vưu giai · 3. Kiến trúc sự nghiệp (thiên tài tinh) ngũ kim, trang trí, điện nước, điện dân dụng, đồ trong nhà, đồ gia đình · 4. lương cao, chưc cao hoặc hoa hồng tiền lương.",
        "khoa": "1. đi làm an ổn, bình thỏa, an ổn là phúc · 2. Thích hợp trang hoàng, thiết kế nội thất.",
        "ky": "1. thủ thành, an định, tẫn trách. Công chức xí nghiệp đi làm an ổn · 2. Cùng người nhà vô cùng khó khăn của buôn bán kiếm tiền [ kị, từng chút tích lũy ]. Có thểNhà, khách điếm hợp nhất · 3. đối với bằng hữu ít giao tình, thiểu xã giao (xung giao hữu tam phương) · 4. Thu tàng tinh kỵ nhập thu tàng cung, thích cất giữ."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "Theo Khâm Thiên & Sách 672 — Quan Lộc Tự Hóa Lộc (Ly tâm -): Không hợp đầu tư vốn lớn thu hồi chậm (như nhận thầu dài hạn); hợp kinh doanh xoay vòng nhanh, đa dạng sản phẩm theo trào lưu hoặc mở rộng kênh bán hàng. Gặp Tha cung phi Kỵ đụng vào dễ bị lợi dụng công sức.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Quan Lộc Tự Hóa Quyền (Ly tâm -): Làm chủ quy mô lớn dễ thiếu bền; hợp làm chuyên môn kỹ thuật, đi làm công chức/quản lý hoặc kinh doanh bắt nhịp nhanh xu hướng mới.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Quan Lộc Tự Hóa Khoa (Ly tâm -): Hợp làm công ăn lương ổn định, thiết kế, quảng cáo, sáng tạo mẫu mã.",
        "ky": "Theo Khâm Thiên & Sách 672 — Quan Lộc Tự Hóa Kỵ (Ly tâm -): Hợp đi làm hưởng lương, cố vấn, môi giới, kỹ thuật hoặc bán hàng tiêu dùng xoay vòng nhanh (không nên gom hàng, giam vốn lớn). Gặp Tha cung phi Lộc đụng vào (song Lộc) dễ được lợi trước mắt nhưng sau sinh tranh chấp.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Quan Lộc là cung Khí Số nên Tự Hóa phản ánh biến động nghề nghiệp. Tự Lộc/Tự Kỵ tránh giam vốn dài hạn; Mệnh – Tài – Quan tam phương hội nhiều Lộc thuận thương mại, nhiều Quyền thuận chuyên môn lãnh đạo, nhiều Khoa thuận kế hoạch ổn định, nhiều Kỵ cần chăm chỉ chuyên sâu."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. nhân duyên tốt, nhận ân huệ người khác, người khác che chở cho, chức vụ vui vẻ · 2. cần nhân khí sự nghiệp kinh doanh, nên ở nơi phố thị hoặc tiếng đồn tốt, có thể thụ hậu phục vụ · 3. thích hợp buôn lớn bán to, trực tiêu hoặc chuyên nghiệp, chuyên kỹ cùng loại buôn bán buôn bán, kinh doanh.",
        "quyen": "1. hoạt diệu, ái hiện thành tựu nhân. Trong công việc thành tựu ông chủ (cấp trên), trợ giúp đồng nghiệp · 2. thích hợp bán giảm giá, bán buôn bán sỉ. Tiếng đồn va uy tín lớn · 3. cha mẹ công việc trợ thủ đắc lực · 4. cách cục kém phòng mơ tưởng viển vông, nhìn được mà dùng không được.",
        "khoa": "1. giỏi văn tuyên quảng cáo, chuyên về tinh xảo bên ngoài.",
        "ky": "1. cách cục không tốt, ít làm ông chủ, nên đi làm hưởng lương hoặc bán lẻ lợi nhỏ · 2. phòng trọng nghĩa nhẹ lợi hoặc kinh doanh không phải mấu chốt. chuyện lần công nửa hoặc cuộc sống nhiều phập phồng · 3. phòng tận tâm mà vẫn lao khổ, bạn hữu đổ vỡ, không thích hợp hợp tác."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1(bên ngoài duyên tốt), được nhân hòa, cơ hội dễ nắm bắt · 2. công việc hướng ngoại phát triển tốt, vận khí trôi chảy · 3. giỏi dùng quảng cáo sẽ dược công trạng lớn · 4. tiếng đồn hay, uy tín tốt, được hoan nghênh · 5. thích hợp nghiệp vụ, giao tiếp công việc, cũng thích hợp chuyển vận nghiệp, du lịch (thái âm lộc) hưu nhàn sản nghiệp, mua bán (thái dương lộc)",
        "quyen": "1. năng lực tốt, tích cực, sức sống · 2. lợi cho chuyên nghiệp, chuyên kỹ, khai sáng, lãnh đạo · 3. giao thiệp xã giao, tạo khí thế, hoặc thành lập phẩm chất · 4. lợi cho lên chức, sáng nghiệp.",
        "khoa": "1. Ứng chú trọng trong ngoài cùng văn tuyên",
        "ky": "1. chân phương ngay thẳng, không giỏi xã giao, không được cảm ơn (sự nghiệp kỵ xuất) · 2. tế ngộ không tốt, ít buôn bán, không nên đầu cơ · 3. phòng đơn từ không thuận, công việc bị đình chỉ · 4. nên môi giới, cố vấn, nghề phục vụ, kế toán viên (không trữ hàng, áp vốn) · 5. nên làm công chức, đi làm công ăn lương trong xí nghiệp lớn."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. công việc ung dung hài lòng chức vụ, cơ hội công việc dễ nhận được · 2. kinh doanh không gắng sức, không chuyên nghiệp nhưng dễ tâm tưởng trưởng thành, cát nhân thiên tướng · 3. cách cục tốt, thu nhập cao, càng làm càng thuận không chỗ nào bất lợi · 4. nên công trạng hưởng lương, cũng có thể làm ăn.",
        "quyen": "1. sức sống, hăng hái, công việc thường nặng nề · 2. sự nghiệp dễ dàng phát triển nhưng hao tổn thể lực · 3. cá tính chủ động dứt khoát, có tính chịu đựng cùng kháng áp tính · 4. tốt nhất là kỹ thuật năng · 5. cách cục tốt thu nhập cao, dám kiếm tiền.",
        "khoa": "1. công việc bình thuận · 2. dễ làm văn phòng, việc ít đổ mồ hôi",
        "ky": "1. công việc mệt nhọc, lượng thời gian làm việc nhiều, bận rộn khẩn trương · 2. Dễ dàng nghề nghiệp uể oải, quá mệt mỏi · 3. thiếu nợ sự nghiệp, dễ làm việc đến già, không ngơi tay · 4. đối bằng hữu ít đa tình, ít xã giao (xung giao hữu tam phương) · 5. dễ là nghề chế tạo, chế biến, kỹ thuật hoặc tiền mặtbán lẻ (từng chút, khổ cực tích lũy) · 6. nhiều chuyện tự phải làm, tự tay làm lấy mọi việc."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. làm ăn khá, tiền mặt thu hồi mau, lợi nhuận tốt hoặc tiêu thụ lớn · 2. thường lương cao, chức cao, thu nhập cao · 3. thường thay đổi mau, buôn bán tiền mặt, lương thưởng công trạng · 4. lộc mừng gặp quyền, khoa thì tài nguyên lâu dài, kỵ thì có nhiều khổ cực.",
        "quyen": "1. chủ kiến, tích cực, có phát triển không gian. Có thể lời cao, thu nhập cao · 2. Tốt nhất chuyên nghiệp, chuyên kỹ, mở mang, lãnh đạo công việc · 3. có thể lương cao, chức vị cao cũng dễ dàng gây dựng sự nghiệp hoặc tiền thưởng từ công trạng · 4. quyền mừng gặp lộc thì cơ hội tốt, không gian phát triển lớn. (chú: bất luận là tài bạch lộc nhập sự nghiệp hay sự nghiệp lộc nhập tài bạch thì đều chỉ trên phương diện sự nghiệp tiền bạc thuận lợi, thường công việc nghiệp vụ cùng tiêu thụ. Quyền nhập thì thích hợp chuyên nghiệp chuyên kỹ, lãnh đạo mở mang công việc.)",
        "khoa": "1 lời không lớn, an ổn là phúc · 2. thường quản lý tài sản, tác trướng 3, đi làm an ổn",
        "ky": "1. thích hợp lợi nhuận nhỏ, bán lẻ. cách cục tốt cũng phải cần cù chịu khó · 2. phòng đầu tư lớn, thu hồi khó · 3. thích hợp nhất đi làm hưởng lương."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. có cơ hội hợp tác, hợp tác hài hòa (chưa chắc đã kiếm tiền) · 2. trẻ con có thể được thừa truyền công việc của ta, sự nghiệp của ta che chở cho con cái · 3. có thể làm việc giáo dục, giữ trẻ, bán đồ dùng trẻ con, . · 4. thường ra ngoài kiếm tiền.",
        "quyen": "1. thành tựu tài bồi tử nữ · 2. công việc hợp tác trợ giúp nhau · 3. dạy dỗ trẻ con chuyên nghiệp công việc.",
        "khoa": "1. đào tạo con trẻ nhà dòng dõi khí chất · 2. văn giáo công việc",
        "ky": "1. cả nhà công việc bận rộn · 2. hợp tác cần nhiều tâm sức · 3. cách cục kém sự nghiệp không thuận, cuộc sống bấp bênh · 4. nên an định hoặc đi làm hưởng lương · 5. nhà, xưởng nên tách nhau riêng."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. Sự nghiệp trôi chảy, kiếm tiền (lộc chiếu sự nghiệp) · 2. sau khi cưới mọi chuyện thuận toại · 3. thích hợp khác phái đối tượng thuê nhà · 4. uy tín tốt, xuất nhập khẩu (lộc xuất) thích hợp giao tiếp, tiêu thụ nghiệp vụ. cũng thích hợp hôn hữu xã (kiểu mai mối) · 5. buôn bán đặc chủng (thiên tài tinh). Phòng ốc tiêu thụ, môi giới (thiên tài tinh) đồ điện, đồ dùng trong nhà (phu thê điền trạch 1-6 cộng tông) · 6. Phòng hôn ngoại tình (đào hoa tinh).(Sự nghiệp cung- hôn nhân là vị trí phụ xem tình cảm)",
        "quyen": "1. phối ngẫu sau khi cưới cũng còn khuynh hướng phát triển · 2. ta có sự nghiệp trôi chảy, kiếm tiền (quyền chiếu sự nghiệp) · 3. sự nghiệp có thể phát triển tiền đồ, chất lượng tốt, uy tín cao (quyền xuất) · 4. thích hợp lập nghiệp trước thành gia sau.",
        "khoa": "nên trọng vẻ bên ngoài, văn tuyên quảng cáo.",
        "ky": "1. phòng công việc thay đổi nhiều, chịu đựng chưa đủ (kỵ xuất), tế ngộ không tốt · 2. không thích hợp nghề đầu tư thu hồi chậm · 3. thích hợp cố vấn buôn bán, môi giới, nghề phục vụ (không tích hàng, áp vốn). Cũng thích hợp đi làm thuê · 4. gây dựng sự nghiệp cần vợ chồng bền bỉ giúp nhau · 5. phòng bản thân gặp lạn đào hoa phá hoại hôn nhân (đào hoa tinh)."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. Sự nghiệp phần nhiều hài lòng vững vàng nhưng không mệt mỏi · 2. thu nhập tốt, càng làm càng thuận, có thể khởi nghiệp · 3. Đãi ngộ tốt, thu nhập cao, nên hưởng lương hoa hồng · 4. huynh đệ ấm, ít so đo. Cùng anh em hợp tác cát lợi.",
        "quyen": "1. tích cực, trùng kích, sự nghiệp vững vàng phát triển · 2. quay vòng trôi chảy, càng ngày càng lớn · 3. nên chuyên kỹ, chuyên nghiệp có thể thay đổi không gian phát triển · 4. sự nghiệp anh em thành tựu · 5. Lợi cho lên chức, gây dựng sự nghiệp.",
        "khoa": "1. tiết kiệm thì được lâu, thu hồi không nhanh · 2. đầu tiên tính toán rồi sau mới quyết được.",
        "ky": "1. an định, thủ thành, tích lũy khổ cực, dễ đi làm hưởng lương tới lúc về hưu · 2. chuyện phần nhiều tự mình làm, tự tay làm lấy mọi việc · 3. đối với bằng hữu ít giao tình, ít xã giao (xung giao hữu tam phương) · 4. thích hợp hiện kim buôn bán, kinh doanh (kỵ, tích lũy từng chút) · 5. thu tàng tinh (kỵ) nhập thu tàng cung, thích cất giữ."
      }
    ]
  },
  {
    "id": "no_boc",
    "name": "Cung Nô Bộc",
    "shortDesc": "Giao hữu vị / Nhân tế vị: chủ về bạn bè, nhân duyên giao tiếp, sức cạnh tranh thi cử, nhân tình nghĩa khí, sức khỏe tâm tình của phối ngẫu (1–6 của Phu Thê) và việc làm thiện/thờ cúng (Điền của Phúc). Thuộc Tha cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Nô Bộc là Tha cung nên Tự Hóa tại Nô phản ánh độ bền của quan hệ xã giao và bạn làm ăn. Tự Lộc dễ đông bạn nhưng loãng; Tự Kỵ dễ xa cách bạn bè hoặc hao tổn nhân duyên.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Nô Bộc có Sinh Niên Hóa Lộc, đối nhân xử thế hài hòa, nhiều bạn bè trợ giúp và thi cử thuận lợi (Nô là cung cạnh tranh). Vì Nô Bộc là 1–6 Cộng Tông của Phu Thê nên phối ngẫu dễ tính, có phúc; tuy nhiên chi tiêu giao tế khá thoáng, cần chú ý kiểm soát tài chính.",
      "quyen": "Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Quyền, dễ kết giao với bạn bè và cộng sự giỏi giang, sức cạnh tranh thi cử mạnh. Lưu ý nếu Nô Bộc phi Kỵ phản lại Ngã cung thì bạn bè giỏi lại trở thành đối thủ đáng gờm.",
      "khoa": "Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Khoa, bạn bè đa phần lịch sự, giữ tình nghĩa quân tử lâu dài, ít giao du với người bất hảo.",
      "ky": "Theo Sách 672: Khi Nô Bộc mang Sinh Niên Hóa Kỵ (xung Huynh Đệ là kho tiền mặt), bản thân trọng nghĩa khinh tài nên dễ hao tiền vì bạn bè, khả năng giữ tiền tiết kiệm kém hơn và bất lợi khi tranh đua, thi cử hoặc thăng chức."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. nhân tế được phúc, có nhiều bạn tốt · 2. kết thiện duyên, bạn chí thú tương đắc, ngưu tầm ngưu mã tầm mã · 3. Giao hữu có tiền hoặc không câu nệ · 4. thích hợp giao tiếp nghiệp vụ công việc · 5. chức tràng nhân duyên hài hòa, thường có người giúp · 5. cha mẹ sự nghiệp hỗ trợ ta (giao hữu- phụ mẫu đích sự nghiệp) · 6. lợi tuyển cử, cạnh tranh, thi.",
        "quyen": "1. cách cục tốt gặp nhiều bạn bè thành đạt · 2. cách cục tốt, nhân tế tốt, bạn là thành tựu của ta · 3. cách cục kém, bạn sỏ mũi ta · 4. khảo thí, cạnh tranh, lên chức kỳ phùng cường thủ · 5. đồng hành cạnh tranh áp lực.",
        "khoa": "1. hữu tình lâu dài · 2. ít bạn xấu nhiều bạn tốt.",
        "ky": "1. Đề phòng tiểu nhân, giao hữu vô nghĩa. cẩn thận chọn bạn tiếc tình thì tổn thương mình · 2. trong giao dịch thì dễ cố chấp mà gặp xui xẻo. bạn bè khốn cảnh · 3. bạn tốt lâu không gặp thì dễ nghi thần nghi quỷ, xuất hiện thị phi liên tục · 4. Bất lợi tuyển cử, cạnh tranh, thi lên chức · 5. Bất lợi cho đồng hành cạnh tranh."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. dễ kết giao bạn lễ phép, ôn hòa, hài hước, kiến thức rộng · 2. nhân tế phần nhiều hòa khí vui vẻ, giao hữu được trưởng bối duyên · 3. giao hữu có người hay đọc sách, học thức tốt · 4. hoặc có an hem kết nghĩa.",
        "quyen": "1. Cách cục tốt, giao hữu có người thích đọc sách, kiến thức tốt · 2. cách cục xấu phòng bạn ngạo mạn có thành kiến, được thế không tha người, tu dưỡng chưa đủ · 3. phòng giao hữu nhân tế không tốt, nhân tế nịnh nọt, kiểu người tiếp tay cho giặc.",
        "khoa": "1. Bạn tư chất tốt, giao lưu nhiều người nho nhã.",
        "ky": "1. cách cục tốt, kết giao bạn hiếu thuận, thích đọc sách · 2. cách cục xấu bạn bè phi lễ, tu dưỡng kém, mở miệng là nói bậy · 3. tri kỷ không gặp hoặc bạn tốt sinh ly tử biệt."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. phần nhiều bạn bè sống vô tư · 2. nhân duyên tốt, họp mặt vui vẻ náo nhiệt, ít dụng tâm cơ · 3. thích thi đấu, pha trà, ăn uống (không cầu xa hoa, vui thú đàm đạo thảnh thơi quên hết toan tính) · 4. sau khi chết cũng vinh quang (phúc đức là thân hậu vị).",
        "quyen": "1. phần nhiều hào khí, hải phái (phong cách diễn tuồng thượng hải), ái hiện, không chịu thua kém bạn · 2. phòng dung tục, loại túi cơm túi rượu thô lỗ.",
        "khoa": "1. giao hữu nhiều (tri tính) tới lui phong nhã.",
        "ky": "1. Giao hữu (nhiều hao tổn, bị thương).nhiều bạnnặng tư tưởng hưởng thụ · 2. tiểu nhân chi giao, ngọt ngào như mật (nhưng phòng tình cảm không bền, trở mặt thành thù) · 3. hoăc cá tính cô độc, chỉ có thẻ chơi vớitính cách tương đồng, khí vị tương hợpbạn · 4. tri kỷ bất đắc chí, đắc chí thì lại không phải là tri kỷ · 5. tri tâm có mấy ai? Cuối cùng vẫn cô độc!."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. nhân khí gia đình vượng, khách khí tốt · 2. thân bằng hàng xóm nhiều vui vẻ · 3. kết giao cùng nhiều nhà giàu, hoặc nhà giàu sát vách · 4. lợi cho hợp tác, chung nhau kinh doanh · 5. theo nghiệp ăn uống, tiệm cơm, quán trọ, ca phê, uống trà hưu nhàn sản nghiệp, bất động sản nghề nghiệp, (thiên tài tinh).",
        "quyen": "1. lui tới nhiều bạn có tài lực · 2. nhân tế thành tựu cho ta tài sản, lợi cho hợp tác · 3. cùng người giàu sát vách · 4. theo nghiệp sử lý bất động sản (thiên tài tinh).",
        "khoa": "1. lui tới nhiều sĩ thân, thư hương vào nhà ở.",
        "ky": "1. phòng bạn làm hao tổn tài, tiểu nhân từng bước xâm chiếm thôn tính · 2. kiểm điểm môn hộ, đề phòng trộm cướp, kẻ xấu rình mò, côn đồ ngấp nghé · 3. cẩn thận láng giêng ác, thị phị xuyên vào nhà · 4. nên hưu nhàn sản nghiệp, cà phê, uống trà (tiêu phí thời gian), thực phẩm, tạp hóa, bán lẻ nghiệp, vật tiêu hao, đồ dùng hàng ngày buôn bán (sinh hoạt nhu yếu phẩm) (chú:điền trạch tam phương trừ bao gồm tài sản bên ngoài, cũng là đại biểu đời sống vật chất cùng sinh hoạt hoàn cảnh)"
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. nhân khí vượng nhân duyên tốt, khiến ta dễ dàng hoặc giúp ta buôn bán thuận lợi · 2. giao hữu nhiều người có sự nghiệp như ý (hoặc nhiều người trong giới kinh doanh) · 3. được phúc ấm sự nghiệp của cha mẹ · 4. thi cử tốt, lợi cạnh tranh.",
        "quyen": "1. bạn hữu có người có thành tựu lớn · 2. được người giúp đỡ trong sự nghiệp · 3. phụ mẫu (cấp trên) năng lực làm việc mạnh · 4. cạnh tranh áp lực, kỳ phùng địch thủ.",
        "khoa": "1. lợi dụng truyền thông tin tức, đọc nhiều lấy thông tin kiến thức.",
        "ky": "1. dễ kết giao với bạn bèlấy sự nghiệp làm trọng. hoặc trong bạn bè có người suốt ngày bận rộn với công việc · 2. phòng phạm tiểu nhân cản trở, bất lợi đồng hành cạnh tranh, sát giới · 3. bất lợi cho thi lên chức · 4. giúp cha mẹ (cấp trên) gánh vác công việc · 5. phòng hợp tácmưu lợi riêng, lừa đảo."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "Theo Khâm Thiên & Sách 672 — Nô Bộc Tự Hóa Lộc (Ly tâm -): Kết bạn rộng rãi nhưng thiếu chọn lọc nguyên tắc, bề ngoài náo nhiệt vui vẻ nhưng tri âm thực sự không nhiều.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Nô Bộc Tự Hóa Quyền (Ly tâm -): Bạn bè dễ thích thể hiện, phô trương, khi gặp hoạn nạn khó gắn bó lâu dài.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Nô Bộc Tự Hóa Khoa (Ly tâm -): Giao tiếp lịch thiệp theo kiểu quân tử, giữ khoảng cách vừa phải.",
        "ky": "Theo Khâm Thiên & Sách 672 — Nô Bộc Tự Hóa Kỵ (Ly tâm -): Tình bạn khó bền hoặc thái độ giao tiếp thiếu mặn mà khiến tri kỷ ít dần; cần tự soi xét lại cách chọn bạn và đối đãi của bản thân.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Nô Bộc là Tha cung nên Tự Hóa tại Nô phản ánh độ bền của quan hệ xã giao và bạn làm ăn. Tự Lộc dễ đông bạn nhưng loãng; Tự Kỵ dễ xa cách bạn bè hoặc hao tổn nhân duyên."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. Náo nhiệt, xã giao uyển chuyển · 2. phần nhiều có kết bạn vinh hiển, có tiền · 3. xã hội quan hệ tốt, nhân khí tốt · 4. phòng gặp người nịnh bợ, dối trá vẻ bên ngoài · 5. phòng bản thân ta bên ngoài đẹp trong hư thối · 6. phối ngẫu cá tính dễ ở chung (giao hữu-phu thê đích tật ách).",
        "quyen": "1. phần nhiều bạn hữu có thân phận địa vị, có thành công · 2. hay lui tớichính thương nhân vật nổi tiếng · 3. cần thận trọng thổi phồng, hù dọa người · 4. phòng không lượng sức mình, hữu diện tửkhông lý tử, nịnh hót tiếp tay cho giặc · 5. phối ngẫu cá tính, ngay thẳng, rộng rãi, dứt khoát.",
        "khoa": "1. lui tới văn sĩ, cùng nghênh tiếp hết sức phong nhã · 2. phối ngẫu cử chỉ ưu nhã (giao hữu- phu thê của tật ách).",
        "ky": "1. Không giỏi tiếp đón, ít bằng hữu · 2. tri kỷ ở phương xa · 3. phần nhiều trực lai trực vãng chính nhân quân tử làm bạn · 4. phối ngẫu cá tính hấp tấp · 5. không lợi cho cạnh tranh, khảo thí, tuyển cử, thăng chức."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. dễ kết thân, cùng người thân cận, dễ ở chung. Có nhiều nhân duyên, cùng người khác vui vẻ · 2. dễ lui tới bạn bè có cá tính ôn hòa · 3. khac phải còn phòng quấn quýt nhau mà sát thương tẩu hỏa · 4. có thể theo sự quần áo trang sức, tinh phẩm cà phê, nghệ thuật uống trà, ẩm thực, hưu nhàn.",
        "quyen": "1. đối phương chủ động rộng rãi · 2. dễ lui tới bạn chủ động, hiếu động.",
        "khoa": "1. như gần như xa, mối tình thầm kín",
        "ky": "1. phối ngẫu kiểu theo đuôi · 2. sợ tịch mịch, không có tuyển chọn bạn hữu · 3. phòng kết bè kết đảng, tiểu nhân dây dưa (kỵ nhập tật ách-lúc mới đầu tiểu nhân chi giao tình ngọt ngào như mật) rồi sau đó cây đổ chồn cáo đều tan (xung phụ mẫu –ít có nhân nghĩa) (chú: phụ mẫu giả, xã hội đạo đức quy phạm vị, nếu mà người có xung giao hữu tam phương, thì ít có nhân nghĩa đạo đức)."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. cùng người có tiền lui tới, thích hợp buôn bán · 2. làm ăn nhân duyên tốt, khách hàng tốt · 3. phần nhiều bạn bè trong tay thuận lợi, ít so đo · 4. dễ dàng có bạn làm ăn cùng.",
        "quyen": "1. phần nhiều kết bạn kiếm tiền, nhân tế tốt · 2. cách cục tốt giao hữu kiếm tiền cho ta · 3. cách cục kém cẩn thận chiêu dẫn kẻ gian, tiểu nhân dòm ngó · 4. đồng hành cạnh tranh áp lực lớn.",
        "khoa": "1. giao hữu cấp ứng (chưa chắc cứu bần)",
        "ky": "1. dễ dàng so đo tiền tài hoặc nghèo khổ, bạn vô nghĩa · 2. dễ phạm tiểu nhân hoặc bạn hữu tính kế, từng bị người ta cướp tài lộ · 3. nên kiểm kê kế toán tránh tiểu nhân dòm ngó phá tài · 4. giao hữu cùng bạn bè nghèo, cẩn thận cảnh chó cùng dứt dậu · 5. bất lợi đồng hành cạnh tranh sát giới."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. làm quen nhiều người nhân từ hiền lành, thích trẻ con · 2. trẻ con gặp thầy tốt · 3. ta có bạn trẻ kết nghĩa an hem · 4. phối ngẫu thân cận trẻ con · 5. phối ngẫu tính năng lực tốt (đào hoa tinh)(giao hữu- phối ngẫu là tật ách)",
        "quyen": "1. cách cục kém phòng trẻ con kết đảng làm bậy · 2. cách cục tốt trẻ con dễ gặp thầy nghiêm khắc · 3. phối ngẫu đối trẻ con dạy dỗ thô thiển (phối ngẫu tật ách quyền nhập tử nữ) · 4. phối ngẫu tính năng lực cường (đào hoa tinh)",
        "khoa": "1. con cái dễ gặp thầy giỏi bạn hay",
        "ky": "1. Phòng trẻ con học thói xấu · 2. cha mẹ chú ý bản thân giao du quan hệ để làm tấm gương cho con trẻ · 3. phòng giao hữu hảo ngư sắc (đào hoa tinh) · 4. giao hữu không lâu dài hoặc tri kỷ ít gặp nhau · 5. phối ngẫu cùng con cái không thân thiết (phối ngẫu tật ách kỵ nhập tử nữ) · 6. ít hợp vốn thì tốt hơn, phòng hợp vốn tư doanh."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. phối ngẫu dễ quá mập · 2. sau khi cưới ngược lại nhiều bạn · 3. bạn bè hôn nhân phần nhiều mỹ mãn, hoặc bạn bè đa tình · 4. phòng phối ngẫu đa tình sày ra đào hoa (đào hoa tinh)",
        "quyen": "1. phối ngẫu (sức khỏe thích vận động) · 2. giao hữu có nhiều thành tựu quyền chiếu sự nghiệp, người có thể diện hôn nhân.",
        "khoa": "1. tình cảm chậm rãi tinh tế lãng mạn · 2. thần giao cách cảm trong hôn nhân.",
        "ky": "1 phối ngẫu thân thể (gầy yếu) phòng cuộc sống hôn nhân ngày càng nhàm chán · 2. phòng người thứ ba xen vào, hôn nhân có phần lo lắng."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. không tịch mịch, nhân tế duyên bên cạnh ta, bạn bên cạnh rất nhiều (không phải tất cả là người quen thuộc) · 2. gần xa lui tới thích hợp sử lý quán trọ, du lịch, hưu nhàn đồng đẳng nghề nghiệp · 3. có thể bát phương tài tới, có thể theo nghề cà phê, ăn uống. Phối ngẫu thể chất tốt.",
        "quyen": "1 bên cạnh nhiều bạn thành công · 2. bạn thành tựu ta kiếm tiền · 3. tứ phương vượng tài có thể xử lý nghề hàng hóa tinh phẩm, giá trị cao · 4. phối ngẫu thể chất cường.",
        "khoa": "1. từng giọt tích lại, không thể không có lợi",
        "ky": "1. Giao hữu tư chất kém phòng bạn bè dây dưa nhiều hao tổn · 2. Giao dukhông bố trí phòng vệ, Tiểu nhân hiểu rõtaTình trạng tài chánh, Sợ chỉ hi vọng đạt được · 3. bạn bè có người có kinh tế căng thẳng, cẩn thận bị kéo vào mệt mỏi · 4. kiểm điểm kế toán, phòng dẫn sói vào nhà, tiểu nhân bên cạnh."
      }
    ]
  },
  {
    "id": "thien_di",
    "name": "Cung Thiên Di",
    "shortDesc": "Biểu tượng cung và Quả báo cung: chủ về diện mạo xã giao bên ngoài, sân khấu cuộc đời, dịch mã xuất ngoại, tế ngộ quý nhân, căn khí thiên phú, tai nạn nhân quả và tài chính phối ngẫu. Thuộc Tha cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Thiên Di đối xung Mệnh nên Tự Hóa tại Thiên Di tác động trực tiếp ra diện mạo xã giao: Tự Lộc dễ bị lợi dụng nếu đụng Kỵ; Tự Quyền trọng sĩ diện; Tự Kỵ thẳng tính thiếu khéo. Ngược lại, Tự Hóa Hướng Tâm từ Thiên Di quay về Mệnh lại giúp bản mệnh dễ tiếp thu cơ hội bên ngoài.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Thiên Di có Sinh Niên Hóa Lộc (Thiên Di là cung Biểu Tượng & Quả Báo), ra ngoài giao tiếp cởi mở, thân thiện, được quý nhân trợ giúp, nhiều cơ hội đi xa hoặc xuất ngoại cầu tài và hưởng hậu vận tốt. Hợp nghề ngoại giao, kinh doanh dịch vụ (tránh nể nang quá mức thiếu dứt khoát).",
      "quyen": "Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Quyền, ra ngoài quyết đoán, năng động, ứng biến giỏi và dễ đạt chức vị hoặc thu nhập tốt trong môi trường chuyên môn. Nếu cách cục kém cần tiết chế sự sắc bén, nóng nảy kẻo chuốc va chạm.",
      "khoa": "Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Khoa, hình tượng bên ngoài nho nhã, thanh tú, giao tiếp có chừng mực (tránh quá cầu kỳ hình thức).",
      "ky": "Theo Sách 672: Khi Thiên Di mang Sinh Niên Hóa Kỵ (xung thẳng về Mệnh), tính cách thẳng thắn, chất phác, không giỏi khéo léo lấy lòng hay nhìn sắc mặt người khác, tuổi trẻ khó phát sớm nên hợp đi làm ổn định và tránh đầu cơ may rủi. Cách cục kém dễ gặp tai nạn bất ngờ ngoài đường hoặc bệnh nghiệp."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. tế ngộ tốt, nhiều cơ hội, dễ dàng kết duyên, giỏi vận dụng tài nguyên xã hội, thường thành sự suy nghĩ trong đầu · 2. thông minh cởi mở, thiên phú tốt, căn khí cao (tôn giáo tinh) · 3. thường giao tiếp công việc, nghiệp vụ phát triển · 4. bát phương hữu tài, hoặc xuất ngoại phát đạt, cũng du lịch nhiều · 5. Phúc báo tốt, quý nhân vượng, gặp nạn có tường. Lão vận tốt sẽ không tịch mịch · 6. Phòng a dua nịnh nọt, dối trá khen ngợi · 7. Gặp thiên tài tinh, trúng giải, tài bất ngờ.",
        "quyen": "1. địa vị xã hội tốt dễ dàng kinh doanh đắc thế, sáng tạo cơ hội · 2. tích cực, trí khôn, đảm thức, mưu lược. Một mình phụ trách một khía cạnh, Lãnh đạo thống ngự · 3. tế ngộ tốt, năng lực cường, xuất ngoại thành tựu cao, nên hướng ra phía ngoài phát triển · 4. giỏi dùng tài nguyên, lợi cho lên chức gây dựng sự nghiệp nhưng cũng dễ thành nịnh bợ · 5. chuyên kỹ, chuyên nghiệp vưu giai · 6. thiên tài tinh, trúng thưởng, tài ngoại ý.",
        "khoa": "1. xử thế ôn văn, tu dưỡng, phẩm vị không hư hoa · 2. được quý nhân, thanh danh.",
        "ky": "1. Không giỏi dựa dẫm, không giỏi giao tiếp · 2. Phòng tiểu nhân, mất danh dự, chuyện thị phi, Không thẻ huyênh hoang dễ gặp tai hoa, bị vu vạ · 3. tế ngộ không tốt, lúc gặp hoa, bị vu vạ không có chứng cớ, không nên đầu cơ đánh bạc, không mơ mộng ôm cây đợi thỏ · 4. hành động cẩn thận ăn nói giữ mồm. Còn phòng hoài bích có tội · 5. Phá cách tính cô độc, ít giao du. nhân khí lạnh nhạt · 6. dễ tự mình lập nghiệp không thích nợ ân tình · 7. về già phòng cô quả."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. bên ngoài duyên tốt, học tập lâu dài, tiếp thu mau, phản ứng khéo · 2. kiến thức rộng, không câu nệ, xử lý hài hòa, xử sự viên mãn · 3. dễ dàng cùng trưởng bối (sếp) thượng tầng nhân sĩ quen biết · 4. phòng xu nịnh, dối trá khen ngợi · 5. phòng hào nhoáng bên ngoài · 6. thi cử tốt, vận may nhiều · 7. căn khí cao, trí tuệ viên dung (tông giáo tinh).",
        "quyen": "1. học tập mau, phản ứng tốt, kiến thức rộng, học tập có sở trường · 2. thích hợp tại chức bổ túc, vừa làm vừa học · 3. khảo vận tốt, vận may tốt · 4. giỏi làm quen dựa thế, thượng tầng xã hội quan hệ tốt · 5. phòng nịnh nọt, ỷ thế ngạo mạn, tiếp tay cho giặc.",
        "khoa": "1. sống đến già, học đến già · 2. phòng kiểu cách, mua danh trục lợi bên ngoài.",
        "ky": "1. Kiến thức nông cạn hoặc cá tính thẹn thùng, xấu hổ, khép kín, đần độn · 2. không giỏi kết giao hoặc cá tính lạnh lùng cô độc, xã hội quan hệ kém · 3. hoặc đối nhân sử thếhiểu, phản ứng kémthường bảo sao nghe vậy, dễ hùa theo, đoán mò · 4. mệnh kém hoặc hành động quai gở, hàm dưỡng chưa đủ, nói lời không theo sách vở, không chịu dạy dỗ · 5. xuất ngoại phòng giấy tờ, bất ngờ, giấy phạt."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. có phúc, tự tại, vong ưu, thích du lịch (thái âm lộc) · 2. dễ dàng chuyện tốt đến cửa, trời giáng phúc (tài hoặc thọ) gặp nạn có tường, chuyện lớn hóa nhỏ, thọ trường, lão vận tốt · 3. thiên tài tinh dễ dàng trúng giải, tài bất ngờ · 4. thiên phú cao, tài hoa tốt (tài nghệ tinh) · 5. căn khí tốt, thiện duyên, trí khôn (tông giáo tinh)",
        "quyen": "1. tham công thật lớn, tự tin quá mức · 2. thích thể diện, nói phô trương, xa hoa lãng phí · 3. gặp thiên tài tinh trúng giải, tài ngoại ý · 4. người tu hành căn khí cao, tinh tấn dũng mãnh (tông giáo tinh).",
        "khoa": "1. tư duy cử chỉ ôn hòa tế nhị · 2. trí tuệ có thể tiếp xúc tôn giáo, triết học. Hợp chính nghĩa tâm linh chỉ đạo (tôn giáo tinh)",
        "ky": "1. lệch với trạng thái bình thường: nghiện, tự trói mình · 2. phòng ngoại ý, cô độc, tai bệnh, tổn thọ · 3. chớ đánh bạc, đầu cơ · 4. tu hành giả: kiệm ước tích phúc, an bần nhạc đạo, nhập thế độc lập, bế quan tu hành, minh tâm kiến tính, diệu hữu chân không (tông giáo tinh)."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. Bên ngoài duyên tốt, xuất ngoại cơ hội nhiều · 2. dịch mã dễ dàng, tha hương biến cố hương. cũng dễ dàng phát đạt xứ lạ, cũng dễ dàng trí sản ở vùng khác, dễ áo gấm vinh quy · 3. thiện duyên phúc tốt, ngũ phúc lâm môn, trên trời giáng phúc, đắc trợ trí sản (thiên tài tinh) · 4. mở tiệm khu vực tốt, làm ăn khá, bát phương tài lai · 5. về già tốt con cháu đầy nhà (thiên di-tôn tử vị) · 6. láng giềng hòa thuận, nhà an trạch cát · 7. tổ đức lưu danh, tổ tiên từng có người phát đạt Chú: người có ngũ phúc là:thê, tài, tử, lộc, thọ.",
        "quyen": "1. hoạt lực, khai sáng đắc trợ duyên · 2. bên ngoài phát đạt, ngoại địa trí sản, có thể áo gấm về làng · 3. trời ban hoàng phúc phát tài sản (thiên tài tinh) · 4. hoàng kim điếm diện, khu vực náo nhiệt (thiên tài tinh) · 5. Lợi cho sáng nghiệp, gây dựng sự nghiệp buôn bán · 6. tổ tiên hoặc có người làm quan.",
        "khoa": "1. nhà ở hoàn cảnh an tĩnh nhã thính · 2. tổ tiên có sĩ thân văn nhân.",
        "ky": "1. gia tộc xã hội quan hệ không tốt hoặc gia đạo đi xuống · 2. không giữ tổ nghiệp, ly hương lìa tỉnh, tha hương làm cố nhân · 3. Phòng vô danh chi xuất, bên ngoài thần thông nội quỷ · 4. cẩn thận môn hộ phòng đạo cướp, thiên tai · 5. chớ đánh bạc, đầu cơ · 6. cẩn thận về già (cô đơn chiếc bóng)(tử tức thiểu hoặc con cháu ai đi đường nấy) · 7. trước cửa đìu hiu xe ngựa vắng bóng."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. tế ngộ tốt, có chỗ dựa, đắc nhân hòa · 2. có phúc, công việc cơ hội tốt, dễ có đơn hàng vào tay. Vận khí tốt tâm tưởng trưởng thành · 3. Xuất ngoại dễ kiếm tiền, dễ gặp quý nhân, nhất là chuyện lớn hóa nhỏ, gặp nạn có tường · 4. tứ phương hữu tài, thích hợp nghiệp vụ công việc. mua bán tới lui, vận chuyển, cũng có thể hưu nhàn, du lịch, thời trang mode · 5. buôn bán đặc chủng (thiên tài tinh).",
        "quyen": "1. địa vị cao dễ có chỗ dựa đắc thế · 2. sức sống, hăng hái lợi cho lên chức, gây dựng sự nghiệp · 3. Có thể thành lập phẩm chất cùng uy tín · 4. Giỏi dùng xã hội tài nguyên, nước dâng thuyền lên bát phương có tài, dễ đứng vào hàng ngũ vị trí quan trọng · 5. xã hội địa vị cao càng cao, khởi nghiệp thuận càng thuận.",
        "khoa": "1. gặp nhiều quý nhân · 2. sự nghiệp để đời. phải biết kiên nhẫn chờ đợi",
        "ky": "1. không giỏi dựa dẫm, không thích gặp gỡ · 2. gặp sự ít lý luận, còn phòng tiểu nhân hãm hại bất ngờ, ngăn trở, xui xẻo, sự tình mất danh dự · 3. tế ngộ không tốt, nhân sự rối bời, người tính không bằng trời tính, tốn sức không được cám ơn, làm việc nên cẩn trọng ăn nói giữ mồm miệng, không can thiệp chuyện không đâu · 4. vận chuyển, tài xế, du mục các loại hoàn cảnh đồng đẳng nghề nghiệp · 5. tài nguyên xã hội kém, đơn độc phấn đấu (chú:tam phương mệnh (lộc) nhập phúc đức tam phương thì dạng lạc quan, viên xảo, lấy lòng mà dễcận lợihành động. Thích hợp giao tiếp, tiêu thụ sự nghiệp công việc. Mệnh tam phương (quyền) nhập phúc đức tam phương thì kiểu ý đồ, ứng biến, khai sángnhờ côngmà hành động, thích hợp lãnh đạo, thi thành phát triển công việc. Giả như có thể được lộc đắc quyền ủng, quyền được lộc củng thì gấm thêu hoa, hợp nhau càng tạo thêm sức mạnh vậy.)"
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. quen biết rộng, giỏi kết bạn, khôn khéo linh hoạt, mạnh vì gạo bạo vì tiền · 2. thân thiện không cau nệ, già trẻ đều thích, quần chúng mị lực · 3. khắp nơi đều kết giao bằng hữu · 4. giỏi mượn lực sử dụng, nhiều tình nghĩa ân huệ · 5. phòng đạo đức giả, a dua xàm mị · 6. thích hợp: trính trị (thái dương tinh), nghệ thuật (tham lang, liêm trinh) sinh nhaigiao tiếp (được hoan nghênh).",
        "quyen": "1. Cách cục tốt, xã giao năng lực tốt, là nguồn tài nguyên năng lượng hoạt động · 2. Tích cực, Chủ động, dễ dàng làm náo động, vui vẻ đột hiển chính mình. Cách cục không tốt, Khoe khoang, tự cao thái, Chiếm thượng phong, dễ dàng trêu chọc gây chuyện sai trái. Nhưng đề phòng thành mây mờ che mắtHư vinh ngạo mạn · 3. Trong công việcSáng ý lãnh đạo lưu hànhcác loại công việc về sản phẩm · 4. Dễ dàng:Xu nịnh theo thời thế và kết giao với người quyền quý · 5. Đề phòng cảnh tượng lãng phí, những nơi ăn chơi hoang phí mà ảnh hưởng tới thanh danh",
        "khoa": "1. bên ngoài hình ảnh tốt, danh tiếng tốt · 2. phòng mua danh trục lợi, giả nhân giả nghĩa · 3. bạn lâu mất liên lạc vẫn chung hướng, bên ngoài gặp bạn cũ, nhân tình lâu dài.",
        "ky": "1. không thích náo nhiệt, không thích kết bạn, không giỏi giao tiếp · 2. di thế độc lập, hưởng thụ thanh tĩnh, còn phòng đố thế kỵ tục."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "Theo Khâm Thiên & Sách 672 — Thiên Di Tự Hóa Lộc (Ly tâm -): Ra ngoài ưa trải nghiệm điều mới, tùy duyên vui vẻ nhưng dễ thiếu lập trường và dễ bị tác động theo số đông. Nếu gặp Tha cung phi Kỵ vào cùng sao (song Kỵ) dễ bị người khác lợi dụng lòng tốt rồi sinh oán hận.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Thiên Di Tự Hóa Quyền (Ly tâm -): Dễ phô trương hình thức hoặc thích thể hiện khi ra ngoài (nhất là khi hội Lộc), nhưng thiếu sự kiên định và nguyên tắc bền bỉ.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Thiên Di Tự Hóa Khoa (Ly tâm -): Cử chỉ lịch sự nhưng dễ do dự, nặng kiểu cách bên ngoài.",
        "ky": "Theo Khâm Thiên & Sách 672 — Thiên Di Tự Hóa Kỵ (Ly tâm -): Bộc trực thiếu khéo léo, đôi khi xuề xòa hay quên rút kinh nghiệm cũ, hoặc vì không thích nịnh bợ mà vô tình làm mất lòng người xung quanh.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Thiên Di đối xung Mệnh nên Tự Hóa tại Thiên Di tác động trực tiếp ra diện mạo xã giao: Tự Lộc dễ bị lợi dụng nếu đụng Kỵ; Tự Quyền trọng sĩ diện; Tự Kỵ thẳng tính thiếu khéo. Ngược lại, Tự Hóa Hướng Tâm từ Thiên Di quay về Mệnh lại giúp bản mệnh dễ tiếp thu cơ hội bên ngoài."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. Đa phần du lịch, thích du lịch, tính thích tiêu dao du hý · 2. thích cảm giác mới mẻ, tình cảm tốt đẹp · 3. dễ buông thả, ít trách nhiệm lý trí · 4. người tu hành phóng hạ, tự tại (tông giáo tinh).",
        "quyen": "1. hoàn cảnh làm việc công việc thường khẩn trương. Phí sức lực hoặc liên tục hoạt động · 2. họa lực, tinh thần phấn chấn, thân thể sức khỏe, có tính chịu đựng cao · 3. nhưng phòng bất ngờ bị thương, lao lực nội thương.",
        "khoa": "1. Xuất ngoại phùng hung hóa cát · 2. thân hình nho nhã, có văn hóa, không nhanh không chậm",
        "ky": "1. bôn ba vội vã, tính vội vàng không rảnh rỗi · 2. cuộc sống khẩn trương thân bất do kỷ · 3. công việc tính nguy hiểm cao, nhưng phòng tai ách bị thương, lưu hành vi khuẩn · 4. phòng nhân sự phân tạp, tiểu nhân dây dưa · 5. cách cục xấu, nghiệp lực bệnh (song kỵ trở lên)."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. tế ngộ cơ hội tốt, dễ dàng dựa thế, tám phương tài tới · 2. tài nguyên tiến rộng, kiếm tiền dễ dàng, xuất ngoại kiếm tiền. Vận dụng tài nguyên xã hội, quảng cáo, có thể khai sáng tài lộ thu nhập · 3. trên trời ban xuống hoàng phúc (tài, thọ) chuyện lớn hóa nhỏ, gặp nạn có tường · 4. thích hợp hoa hồng tiền lương, nghiệp vụ công việc · 5. thích hợp du lịch, hưu nhàn sản nghiệp. lưu hành mode, cũng có thể xử lý tinh thần, tâm linh, tôn giáo các loại công việc · 6. phối ngẫu thu nhập tốt, tay nắm thuận lợi.",
        "quyen": "1. sức sống, tích cực, năng lực mạnh hướng ngoại có thể cầu đa tài · 2. nắm giữ thời cơ dễ dàng kinh doanh được thế, sáng tạo lợi nhuận · 3. chuyên kỹ, chuyên nghiệp thu nhập tốt hơn · 4. giỏi dùng xã hội tài nguyên, lợi cho lên chức, gây dựng sự nghiệp, có thể đứng hàng vị trí quan trọng · 5. dễ dàng chức cao, lương cao, thu nhập cao · 6. Phối ngẫu thu nhập cao.",
        "khoa": "1. tích lũy nhỏ giọt, không tiêu vô bổ, thường đi làm hưởng lương.",
        "ky": "1. không giỏi luồn cúi hoặc không thích gặp gỡ, tài lộ nhỏ mọn · 2. tài ngộ không tốt, tế ngộ không đẹp, gặp việc đuối lý · 3. Phòng bất ngờ phá tài, giấy phạt. Phạm tiểu nhân, bị gài bẫy, tiểu nhân cướp công cướp tài · 4. phòng kim tiền áp lực, bị thương bất ngờ (xung phúc đức) · 5. trời không chiều lòng người, ngàn vạn lần chớ đánh bạc, đầu cơ."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. tiểu bối trược mặt hình ảnh tốt, lực tương tác tốt · 2. xuất môn tại ngoại thời gian nhiều, ở nhà thời gian ít · 3. vận dụng xã hội tài nguyên, che chở con cái · 4. lão vận có phúc, lão vận không cô tịch. Con cháu làm bạn · 5. phòng phi lai diễm phúc (đào hoa tinh) · 6. có thiện căn, thiên duyên (tôn giáo tinh).",
        "quyen": "1 tự thân dạy dỗ con cái (thiên di là hình ảnh vị) · 2. giỏi dùng xã hội tài nguyên (thành tựu tử nữ) · 3. vọng tử thành long, muốn con cái thành công.",
        "khoa": "1. trước mặt tiểu bối hình ảnh tốt.",
        "ky": "1. trước mặt vãn bối hình ảnh không tốt, đối với con cái dạy dỗ không tốt hoặc (không quan tâm) · 2. bôn ba dịch mã, chạy ngược chạy xuôi (phòng lao lực mà không ăn thua) · 3. dễ lạc đường, phòng bất ngờ thương tổn, thị phi tai họa bất ngờ · 4. tăng cường tu dưỡng, việc nhỏ thiểu lý, không xen vào chuyên người khác để tránh thị phi không đáng có · 5. phòng khi về già khó vui vẻ, vãn vận còn sợ phải tự bảo vệ sức khỏe (tử nữ- phúc dức đích 1 6 cộng tông)."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. Dễ dàng giải cấu tình, lộ thủy uyên ương, phong hoa tuyết nguyệt, dễ dàng có được mầm mống đa tình (đào hoa tinh) · 2. hình ảnh tốt dễ dàng được khác phái xem trọng · 3. tế ngộ tốt (lộc chiếu sự nghiệp) · 4. lui tới giao lưukhác pháinhiều hơn đồng phái · 5. phùng thiên tài tinh là trúng thưởng, tài ngoại ý",
        "quyen": "1. tế ngộ mạnh dễ khai sáng đạt được địa vị cùng thành tựu · 2. xuất ngoại có phát triển cơ hội (quyền chiếu sự nghiệp) · 3. gặp thiên tài tinh, trúng giải, tài bất ngờ.",
        "khoa": "1. tình xưa xa vời hoặc tương tư lưỡng địa sầu · 2. thêm lộc dễ có một đoạn tình cảm xúc động",
        "ky": "1. phòng có người thứ ba hoặc ngoai lực phá hoai (trở ngại) hôn nhân của mình (tình cảm) · 2. bất thiện ngụy sức, sẽ không có lời ngon tiếng ngọt · 3. phòng ý ngoại, tai bệnh, tai họa bất ngờ (xung sự nghiệp) · 4. chớ đánh bạc, đầu cơ"
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. tế ngộ tốt, cơ hội kiếm tiền nhiều, giỏi xã giao hoặc có mị lực với quần chúng · 2. bát phương tài tới rộng rãi, tốt nhất là nên phát triển nghiệp vụ · 3. vận dụng xã hội quan hệ, tài nguyên xã hội ưu đãi ta nhiều · 4. trời ban phúc dễ tâm sự trưởng thành, vô tình cắm liễu liễu xanh rờn · 5. sức khỏe tốt, có nhiều quý nhân · 6. lợi cho lên chức gây dựng sự nghiệp, buôn bán, có khả năng phát phú · 7. bất ngờ phát (thiên tài tinh).",
        "quyen": "1. tế ngộ tốt, dễ dàng đắc duyên tạo thế, tích cực, hoạt diệu, địa vị xã hội cao · 2. vận hành xã hội tài nguyên tốt, dễ dàng sáng tạo cục diện · 3. lợi cho lên chức, gây dựng sự nghiệp, lợi cho cạnh tranh, tranh cử (hội giao hữu lộc) phát triển, khai sáng · 4. thành công, có thể giàu sang (thiên tài tinh) · 5. sức khỏe du duyệt, cát tường như ý.",
        "khoa": "1. gặp hung hóa cát, tuyệt xứ phùng sinh",
        "ky": "1. xã hội tài nguyên điều kiện hơi kém, trắng tay dựng nghiệp, độc lập phấn đấu · 2. không giỏi múa may, không giỏi dựa dẫm · 3. không hợp ý, mơ tưởng viển vông · 4. phòng ngoại vụ hao tổn, phá tài, thiên tai nhân họa · 5. cần quản lý tài sản làm đầu, kế toán kín đáo · 6. phòng bệnh tật phổ biến mà bất ngờ tỏn hại sức khỏe · 7. thích hợp đi làm an ổn."
      }
    ]
  },
  {
    "id": "tat_ach",
    "name": "Cung Tật Ách",
    "shortDesc": "1–6 Cộng Tông của Mệnh: chủ về thể xác, sức khỏe, béo gầy, tập tính phản ứng cá nhân, gia vận, phòng làm việc (Điền của Quan Lộc) và quan hệ xã hội của cha mẹ. Thuộc Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tật Ách 1–6 Cộng Tông với Mệnh và là môi trường làm việc của Quan Lộc: Tự Hóa ở Tật phản ánh thói quen sinh hoạt và sức bền thể chất (Tự Lộc dễ ù lì, Tự Quyền dễ va chạm, Tự Kỵ dễ vội vàng kiệt sức).",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Tật Ách có Sinh Niên Hóa Lộc, tâm tình dễ chịu, đời sống vật chất đầy đủ và ít mắc bệnh mãn tính đau đớn; do Tật Ách là Điền Trạch của Quan Lộc nên môi trường làm việc thoải mái, quan hệ với cha mẹ và bạn đời cũng hòa nhã (lưu ý tránh lười vận động dễ tăng cân).",
      "quyen": "Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Quyền, thể chất cường tráng, sức đề kháng tốt và ưa vận động; cha thường có cá tính mạnh, quyết đoán. Cần đề phòng té ngã, va chạm hoặc chấn thương khi hoạt động mạnh.",
      "khoa": "Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Khoa, cử chỉ nho nhã, ít cực đoan và khi ốm đau dễ gặp thầy gặp thuốc tốt.",
      "ky": "Theo Sách 672: Khi Tật Ách mang Sinh Niên Hóa Kỵ, bản thân chăm chỉ chịu khó, ít khi nhàn rỗi (thể hình khó béo phì), hay làm thêm giờ và cha thường là người thật thà phúc hậu. Nếu cách cục xấu mới cần chú ý lao lực hoặc bệnh tích tụ âm thầm."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. lười biếng, ít suy nghĩ cũng dễ bị mập · 2. gia vận tốt, không cần bận tâm đảm đương. Cuộc sống điều kiện hậu đãi, hưởng thụ tốt. Tâm tình thường tốt · 3. công việc địa phương (tiệm, công trường, phòng làm việc) (dễ chịu) · 4. hoãn tán hữu phúc, ít bệnh mãn tính · 5. vợ duyên tốt.",
        "quyen": "1. trời sinh chịu vất vả, cường tráng, sức đề kháng tốt, · 2. thể chất tốt, sức sống, yêu vận động hoạt động · 3. gia vận cường · 4. dám liều, thích hợp công việc vận động sức lực, cũng thích vật chất.",
        "khoa": "1. vóc người vừa phải, bộ dáng văn nhược · 2. cá tính ôn hòa bình dị",
        "ky": "1. bận rộn áp lực, thân bất do kỷ, số vất vả. công việc nhiều mệt mỏi nặng nhọc · 2. cá tính nói là làm không thích lề mề · 3. mệnh cách tốt, cá tính nội liễm trầm ổn. Mệnh cách kém dễ dàng ưu tư thành căm tức, buồn phiền tâm tình dễ bất định · 4. phòng bệnh mãn tính, bệnh nghề nghiệp, bệnh lâu dày vò · 5. gia vận thì khiên trệ · 6. không dễ mập, mập thì là mắc bệnh · 7. nữ mệnh phần nhiều ngành nghề chuyên môn của phụ nữ."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. tính khí tốt tâm tình thường vui vẻ · 2. ôn hòa, nói hay, hài hước, vui cười · 3. thân cận trưởng giả · 4. phòng nịnh bợ, nịnh hót.",
        "quyen": "1. Cử chỉ thô lỗ ngạo mạn. dễ xung động, thêm kỵ thì không kín miệng, nói gở mồm · 2. nên đọc sách thành hiền thì trượng nghĩa nói thẳng, hoặc đào tạo chuyên nghiệp, chuyên kỹ thì thao thao biện thuyết.",
        "khoa": "1. Văn nhã lễ độ, cử chỉ ôn hòa.",
        "ky": "1. trực tính, vui giận ra vẻ (thêm quyền thì xung động dễ giận) · 2. ác khẩu không ác tâm, thiếu chịu đựng, thiếu kiên nhẫn. cuộc sống phập phồng · 3. cách cục kém, phát bệnh thuốc vô hiệu lực hoặc chết rất nhanh, thường bị tàn phế (tật ách- kỵ xuất)."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. lười vận động không tích cực, phát phì · 2. không có bệnh lâu, gặp thày thuốc tốt, bệnh nặng chết nhẹ nhàng · 3. gia vận tốt, nhà an trạch cát · 4. sinh hoạt hậu đãi, hưởng thụ vật chất.",
        "quyen": "1. Cường tráng, ít bệnh, đa động, chịu vất vả, hăng hái · 2. cá tính thô tục, túi cơm túi rượu, thống khoái, thỏa mãn · 3. phòng đa nhục dục, tham ăn (tham lang, liêm trinh).",
        "khoa": "1. kiệm kiển, dưỡng sinh, tích thân, tích phúc.",
        "ky": "1. hoàn cảnh sinh hoạt khẩn trương áp lực · 2. bệnh lâu trầm kha, cả người tiều tụy · 3. tâm tình không sáng sủa."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. gia vận tốt, nhà an trạch hảo · 2. ở nhà thời gian nhiều, cùng người nhà dễ ở chung · 3. thích không gian rộng rãi, sáng sủa. Cuộc sống hưởng thụ · 4. Sức khỏe tốt, phòng ít vận động mà mập ra.",
        "quyen": "1. Gia vận hưng vượng · 2. thích không gian sáng sủa rộng lớn · 3. kiện khang, hoạt lực, ít đau bệnh. Tính duy trì lâu dài chính là hoạt (vận) động.",
        "khoa": "1. sinh hoạt điềm đạm, điềm đạm mà có tư vị.",
        "ky": "1. bệnh cũ, bệnh lâu tâm tình u ám lâu dài · 2. Cá tính không bước chân ra khỏi nhà, ít giao tế · 3. gia vận tắc nghẽn trì trệ."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. Phòng (không tích cực, bất kính nghiệp) · 2. chức vụ công việc dễ chịu · 3. cuộc sống điều kiện hậu đãi, hưởng thụ sẵn dễ tâm khoan hòa người béo phì · 4. phòng béo phì khó giảm cân · 5. gia vận tốt.",
        "quyen": "1. Vóc người cường tráng, thích vận động, thường là vận động viên · 2. cá tính ngay thẳng, hoạt lực, dứt khoát · 3. chức vụ công việc lớn · 4. trọng vật chất sinh hoạt",
        "khoa": "1. dáng người văn nhược (không phải thì là có bệnh).động tác ôn văn · 2. chức vụ công việc không lớn, vừa phải.",
        "ky": "1. chức vụ công việc nhỏ, xấu. Hoàn cảnh công việc kém · 2. tai chức, mệt mỏi. công việc thường không bằng lòng, không chịu nổi công việc · 3. nên đi làm yên ổn hoặc kỹ thuật, môi giới, nghề phục vụ · 4. dáng người gầy yếu, không dễ mập (chú:điền trạch tam phương là cung giữ thành quả (tài khố), đơn kỵ tọa thủ thì an ổn. song kỵ trở lên thì hỗn loạn đổ nát, phòng tiền bạc không thuận lợi, sự nghiệp không thuận) (chú:mệnh tam phương lộc nhập điền trạch tam phương là loạithuận lợi có phúc. nhưng không phải làhăng hái xông lên. Điền tam phương lộc nhập mệnh tam phương thì phát giàu có phúc, điều kiện hậu đãi) (chú:mệnh tam phương khoa nhập điền tam phương là đời sống văn nhã thư hương. mà ngược lại là đời sống vật chất u nhàn đạm bạc) (chú: mệnh tam phương kỵ nhập điền trạch tam phương: cần kiệm tẫn trách, thủ thành an ổn. ngược lại thì dưới điều kiện nghịch cảnh không tốt trách nhiệm áp lực) (chú: 1 mệnh tam phương lộc nhập điền tam phương hoặc ngược lại thì thích hợp kiếm tiền tiêu thụ, nghiệp vụ · 2. quyền nhập thì thích hợp cho sáng nghiệp, phát triển · 3. khoa nhập thì tiếp tục lâu dài, bình an là phúc · 4. kỵ nhập thì nên đi làm yên ổn, kiếm tiền vất vả)"
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. sức khỏe trong sáng, cùng người dễ ở chung. dễ có ngôn ngữ cơ thể, thân thiết, ôn hòa, mị lực · 2. khác phải còn phòng quấn quýt nhau mà sát thương tẩu hỏa (đào hoa tinh) · 3. mặt tiền nhiều người qua lại, nên bán buôn, hàng ăn, trà, ẩm thực.",
        "quyen": "1. tình trạng sức khỏe tốt, cùng người sống chung với nhau chủ động, rộng rãi · 2. có thể sử lý bán sỉ, bán buôn.",
        "khoa": "1. cùng người sống chung lịch sự, ưu nhu, kín đáo.",
        "ky": "1. cùng người sống chung không thích vui vẻ kết thân, cũng không thích bằng hữu lâu dài · 2. cẩn thận sức khỏe tụt dốc · 3. phòng vợ chồng đồng sang dị mộng, nên phân giường chia phòng · 4. tập quán xấu khiến người khác không vui."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. tính tình hiền lành dễ ở chung · 2. dễ dàng mập ra nhưng ít bệnh lâu hành hạ · 3. bệnh nhẹ, bệnh nặng cũng gặp lương y cứu chữa · 4. không tích cực, ưu du tự tại. tùy theo hoàn cảnh, ý trí dễ dàng ngả nghiêng · 5. hoàn cảnh làm việc tốt.",
        "quyen": "1. Thân thể cường tráng, hoạt lực, sức đề kháng mạnh, háo động, kháng áp tính · 2. Cá tính mạnh bạo, dứt khoát, can đảm, rộng lượng · 3. sự nghiệp công việc lớn.",
        "khoa": "1 có bệnh dễ gặp lương y · 2. cử chỉ ưu nhã nhưng phòng ưu nhu do dự.",
        "ky": "1. cá tính hấp tấp không sức chịu đựng · 2. phòng xử sự thiếu nguyên tắc, tự rối loạn · 3. hoàn cảnh làm việc kém hoặc điều đi lưu động · 4. gầy không dễ mập, mập là bị mắc bệnh · 5. cách cục kém dễ bị thương tàn phế. huyết quang rất nhanh chết.(tật ách kỵ xuất)(khuyết hãm hoặc bộ phận bỏ đi)."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "Theo Khâm Thiên & Sách 672 — Tật Ách Tự Hóa Lộc (Ly tâm -): Tính ưa an nhàn hưởng thụ, thiếu sự quyết liệt nên dễ chậm chạp bỏ lỡ cơ hội hoặc dễ tăng cân.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Tật Ách Tự Hóa Quyền (Ly tâm -): Dáng người chắc khỏe, hiếu động nhưng tính hơi qua loa, thiếu định hướng kiên trì nên dễ bị va quệt, bầm tím.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Tật Ách Tự Hóa Khoa (Ly tâm -): Tác phong lịch thiệp nhưng dễ do dự, cầu kỳ.",
        "ky": "Theo Khâm Thiên & Sách 672 — Tật Ách Tự Hóa Kỵ (Ly tâm -): Dễ mệt mỏi vì vội vàng, sức bền kém khi gặp biến cố bất ngờ. Nếu cách cục xấu (Tật Tự Kỵ xuất quá nặng) cần lưu ý bệnh phát nhanh hoặc tổn thương cơ thể.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tật Ách 1–6 Cộng Tông với Mệnh và là môi trường làm việc của Quan Lộc: Tự Hóa ở Tật phản ánh thói quen sinh hoạt và sức bền thể chất (Tự Lộc dễ ù lì, Tự Quyền dễ va chạm, Tự Kỵ dễ vội vàng kiệt sức)."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. tài phong hoa tuyết nguyệt, kiếm tiền dễ (đào hoa tinh) · 2. ít đổ mồ hôi, sợ gian khổ (lộc chiếu phúc đức). Cuộc sống điều kiện hậu đãi, hưởng thụ có sẵn · 3. tài tới dễ dàng, tùy tính sử dụng.",
        "quyen": "1. bán khổ cực, tiền khổ cực, thu nhập kiểu vất vả · 2. càng luyện thể thao thân thể càng khỏe · 3. phòng bị thương, tai nạn nghề nghiệp · 4. trọng vật chất sinh hoạt.",
        "khoa": "1. Thân ảnh ưu nhu văn nhược · 2. tốt lành, có bệnh gặp quý nhân.",
        "ky": "1. kiếm tiền quá mệt nhọc hoặc trong túi không có tiền · 2. tiêu tiền không phương pháp, hoặc cùng đường dứt giậu · 3. bệnh đau tốn tiền hoặc thời gian dài tốn tiền chữa bệnh · 4. thích hợp kỹ thuật, môi giới, cố vấn nghề phục vụ · 5. gia vận yếu."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. thân cận trẻ con, đối tiểu hài hòa nhã nhẫn nại · 2. đa dục (đào hoa tinh) thích (đi dạo bên ngoài).",
        "quyen": "1. đa động, không kiên nhẫn, hỉ hoan lưu đáp · 2. sức khỏe, tính năng lực mạnh · 3. đối trẻ con dạy dỗ thô bạo",
        "khoa": "1 tấm gương tốt · 2. cùng trẻ con như gần như xa, đối trẻ con nhỏ giọng hòa nhã.",
        "ky": "1. tấm gương không tốt hoặc không thích trẻ con dây dưa · 2. không kiên nhẫn, không chịu đựng, thích đi dạo bộ · 3. cá tính không ổn định, cuộc sống nhiều phập phồng · 4. phòng the công thức hóa, thiếu gợi cảm · 5. phòng sớm suy, vận hạn kém dễ tử vong."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. Dễ dàng mập, giảm cân không dễ, càng ngày càng lười ra · 2. ôn nhu thể thiếp, tứ chi tỏ tình · 3. gia vận tốt (lộc chiếu sự nghiệp)",
        "quyen": "1. vận động viên, thân thể cường, vận động kéo dài (phu thê là tật ách đích điền trạch-thu tàng cung) · 2. cường tráng (đẹp), hoạt lực, háo động · 3. tính năng lực tốt.",
        "khoa": "1. Vóc người vừa phải, đẹp mắt · 2. Cử chỉ đi đứng ưu nhã.",
        "ky": "1. Thể chất gầy, yếu · 2. tính năng lực chưa đủ, cuộc sống hôn nhân nhạt nhẽo."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. thân cận anh em · 2. sức khỏe bình thuận, hưởng thụ cuộc sống · 3. thân cận con cái (huynh đệ là tử nữ đích phúc đức cung) · 4. công việc phương diện rộng kiếm tiền càng thuận lợi",
        "quyen": "1. sức sống, sức khỏe, vận động kiện thân · 2. sức chịu đựng, sức đề kháng, thu nhập cao · 3. cá tính thô thoáng, dứt khoát, chủ động (quyền xung giao hữu).",
        "khoa": "1. dưỡng sinh, bảo kiện.",
        "ky": "1. thể chất nghèo nàn, tâm tình u ám · 2. ít giao lưu, xã giao (xung giao hữu) · 3. bệnh lâu, dinh vệ kém, cần kéo dài dưỡng sinh cùng vận động."
      }
    ]
  },
  {
    "id": "tai_bach",
    "name": "Cung Tài Bạch",
    "shortDesc": "Chủ về duyên phận với tiền bạc, nghề và trạng thái kiếm tiền mặt, hôn nhân đối đãi (Phu Thê của Phu Thê), tâm tình sức khỏe cha mẹ (Tật của Phụ) và phòng khách. Thuộc Ngã cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Cung Tài Bạch Tự Hóa cho thấy việc quản lý dòng tiền chưa thật ổn định (Tự Lộc tiêu thoáng, Tự Kỵ dễ hao tán), cần kết hợp cung Điền Trạch và Huynh Đệ (kho giữ tiền) để khóa chặt tài sản.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Tài Bạch có Sinh Niên Hóa Lộc, duyên với tiền bạc rất tốt, dễ kiếm tiền qua kinh doanh dịch vụ và ít lo thiếu thốn; hôn nhân đối đãi êm ấm (vì Tài là Phu Thê của Phu Thê) và cha mẹ ít bệnh tật. Hợp Quyền hội để mở rộng quy mô hoặc Khoa hội để giữ nguồn tài bền.",
      "quyen": "Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Quyền, năng lực kiếm tiền mạnh mẽ, hợp nghề phát triển thị trường, quản lý, hưởng hoa hồng hoặc chuyên môn kỹ thuật thu nhập cao; cha mẹ khỏe mạnh, có năng lực.",
      "khoa": "Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Khoa, thu nhập vừa đủ ổn định, xoay vòng các khoản nhỏ thuận lợi, hợp tích tiểu thành đại hoặc đi làm công ăn lương.",
      "ky": "Theo Sách 672: Khi Tài Bạch mang Sinh Niên Hóa Kỵ, tiền kiếm vất vả hoặc phải lao tâm tính toán nhiều, nên hợp công việc hưởng lương cố định, bán lẻ tiền mặt thu hồi ngay (tránh giữ hàng lâu hoặc mạo hiểm đầu cơ)."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. lạc quan có phúc, thu nhập tốt (không phải tất cả do mình kiếm được), tiền tới dễ dàng, tiền mặt thuận lợi (chưa chắc giàu có) · 2. thu nhập tốt, dễ dàng được hoa hồng cao · 3. duyên tốt với tiền mặt thích hợp nghiệp vụ, tiêu thụ công việc và buôn bán tiền mặt · 4. lộc mừng gặp quyền thì cơ hội sẽ càng phát thực, phát triển không gian lớn hơn, gặp khoa thì tài nguyên lâu dài, gặp kỵ thì gặp nhiều gian khổ. (chú: lộc là phúc, nhất định có không gian khá lớn để phát triển, không thích hợp đi làm công ăn lương)",
        "quyen": "1. tích cực, tự tin, phát triển, năng lực tốt, thu nhập cao, lợi nhuận dầy · 2. Thích hợp mở mang, lãnh đạo cùng tiêu thụ công việc. Lợi cho lên chức, gây dựng sự nghiệp · 3. tốt nhất là chuyên nghiệp chuyên kỹ có lương cao chức cao, tiền thưởng công lao · 4. quyền mừng gặp lộc cơ hội sẽ tốt hơn, điều kiện phát triển rộng hơn.",
        "khoa": "1. tiết kiệm lâu dài, thích hợp bán lẻ, đi làm hưởng lương · 2. liệu cơm gắp mắm.",
        "ky": "1. kiếm tiền mồ hôi nước mắt hoặc lợi nhuận thấp, thích hợp đi làm hưởng lương · 2. cách cục tốt thì cũng khổ cực mà cách cục kém thì thường vì tiền mà quẫn bách · 3. hoặc chán ghét tiền bạc nhức đầu mà không giỏi quản lý tiền bạc · 4. thường tính toán chi li, tiết kiệm chi tiêu, không quản khó nhọc · 5. gặp thiên tài tinh hóa kỵ phòng đánh bạc hoặc mê tửu sắc mà tạo thành tội lỗi."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. tiền mặt gởi ngân hàng, cùng nhiều người có tiền kết giao · 2. quản lý tài sản chữ tín lương hảo · 3. nuôi dưỡng phụ mẫu · 4. dễ là nhân viên ngân hàng.",
        "quyen": "1. cũng người có tiền quan hệ, chữ tín tốt, số tiền lớn · 2. dễ là nhân viên ngân hàng.",
        "khoa": "1. kế toán quản lý tài sản, thu chi thăng bằng · 2. các khoản tiền phân chia rõ ràng.",
        "ky": "1. Chi ra nhiều túi tiền có liền rỗng · 2. không giỏi quản lý tài sản, thu không đủ chi, cuộc sống bấp bênh · 3. phòng vay ngân hàng, vay bạn bè, vay quỹ hỗ trợ · 4. người khác mượn tiền ta thì dễ mượn lớn trả nhỏ, dây dưa không trả."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. Lạc quan có tài, tài tới dễ dàng.(không phải tất cả do mình kiếm được). Áo cơm đầy đủ (không phải tất giàu có) · 2. ít quản lý tài sản, ít quan niệm tiền bạc. Tiêu tiền kiểu tùy tính · 3. Thích hợp nghiệp vụ, tiêu thụ.",
        "quyen": "1. tích cực, sức sống, ái hiện, thể hiện, dám nghĩ dám làm · 2. Dễ lấy tiền thỏa mãn dục vọng, nặng đời sống vật chất. Phòng xa hoa lãng phí · 3. nên theo chuyên nghiệp, kỹ năng, tài nghệ.",
        "khoa": "Bình thường không màu mè, ít ham muốn không gặp nạn.",
        "ky": "1. nặng hưởng thụ, chịu chi (tốn ở mình tốt hơn) · 2. cách cục xấu không giữ được tiền, mang nhiều tiêu nhiều · 3. Phòng mê mệt không dứt ra được, không ý chí. Không thích hợp đánh bạc, hợp ý, phòng si mê chán chường"
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. tài tới dễ dàng, tài nguyên lâu dài nhưng không kinh doanh mệt nhọc · 2. gia đình che chở, ít so đo, thu nhập tốt, gia cảnh ưu · 3. dễ cùng cha mẹ ở chung (tài bạch là phụ mẫu đích tật ách cung) · 4. lương cao, công trạng tiền lương hoa hồng, thích hợp làm ăn · 5. dễ dàng cấu ốc trí sản (tượng tăng tiến).",
        "quyen": "1. có hoạt lực cùng mưu tính · 2. quản lý tài sản, có thu nhập cao, sáng tạo tài sản · 3. chuyên nghiệp chuyên kỹ có khả năng phát triển tương lai · 4. lương cao, cũng thích hợp gây dưng sự nghiệp · 5. dễ trang hoàng, xây thêm nhà hoặc đổi nhà lớn hơn.",
        "khoa": "1. thu nhập không cao nhưng đều đặn · 2. quản lý tài sản ra vào thu chi thăng bằng.",
        "ky": "1. tiết kiệm tích cóp từng chút, khổ cực · 2. thủ thành, an định đi làm hưởng lương, buôn bán tiền mặt (kỵ tích từng chút) · 3. cách cục tốt. Cần kiệm trí thú tích lũy từng chút · 4. đối bằng hữu ít tình cảm, ít xã giao (xung giao hữu tam phương) · 5. thu tàng tinh (kỵ) nhập thu tàng cung, thíc cất giữ"
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. làm ăn khá, vốn quay vòng mau, buôn bán càng làm càng thuận.(mệnh tam phương nội làđộng dươngcung, tượngthường xuyên, tuần hoàn đầu tư) · 2. dễ dàng lương cao, chức cao, công trạng được tiền thưởng · 3. thường biểu hiện mau, buôn bán tiền mặt · 4. lộc mừng gặp quyền, khoa thì tài nguyên lâu dài, kỵ thì có nhiều khổ cực.",
        "quyen": "1. tích cực, phát triển. Buôn bán càng ngày càng lớn, vốn càng ngày càng nhiều · 2. dễ dàng lương cao chức cao, công trạng thưởng tiền hoa hồng, cũng dễ gây dựng sự nghiệp · 3. tốt nhất chuyên nghiệp chuyên kỹ, thị trường mở mang, lãnh đạo các loại công việc tương tự · 4. quyền mừng lộc cơ hội phát triển tốt, phát triển không gian lớn hơn.",
        "khoa": "1. bình thuận là phúc, chớ tham lớn, cầu lợi cao · 2. thường lên kế hoạch, kế toán viên, làm văn phòng · 3. đi làm công an ổn.",
        "ky": "1. không thích hợp vốn lớn, thu hồi chậmnghề sản xuất · 2. thích hợp không tích hàng, áp vốn. Buôn bán nhỏ, trọng giới, kỹ thuật cố vấn các loại nghề phục vụ · 3. tốt nhất là đi làm hưởng lương."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. trong tay thuận lợi chi ra nhiều (chưa chắc giàu có). Ít có quan niệm quản lý tài sản · 2. nhân duyên vui vẻ, tiền bạc tới lui nhiều ít so đo · 3. xử sự chữ tín tốt, tiếng đồn hay · 4. cách cục kém thì phòng bên ngoài đẹp trong hư xấu, giao hữu tọa kỵ thì bánh bao ném chó · 5. thích hợp với bán buôn bán sỉ.",
        "quyen": "1. dám tiêu tiền, sĩ diện hão · 2. thường chi lớn, tiếng đồn tốt, chữ tín tốt · 3. hoạt diệu, ái hiện cẩn thận tiền lộ liễu chiêu dẫn trộm cướp tới · 4. thích hợp bán giảm giá, bán buôn, bán sỉ",
        "khoa": "1. quân tử thông tài (có chừng mực) · 2. chi ra có kế hoạch. tới lui chữ tín tốt",
        "ky": "1. trọng nghĩa tán tài, hao hụt tiền bạc bất súc, không giỏi quản lý tài sản, chi ra nhiều · 2. kiếm tiền không phải mấu chốt, lời mỏng manh, chuyện nhiều công ít (xung khố) · 3. mệnh cách kém thì nhập vào không đủ xuất, túi rỗng, còn phòng thiếu nợ bất tín, cuộc sống nhiều phập phồng · 4. ít cùng người có tiền lui tới vay mượn, phòng bằng hữu vô nghĩa, vườn không nhà trống."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. cách cục tốt, tài nguyên thuận lợi, nắm giữ lợi thế (chưa chắc giàu có) · 2. tiền mặt xuất nhập nhiều, quay vòng biểu hiện mau, tài tới dễ dàng · 3. thích hợp tiền mặt buôn bán · 4. bên ngoài duyên tốt, nhân hòa, uy tín tốt · 5. giỏi quản lý tài sản · 6. thích hợp nghiệp vụ, giao tiếp, tiêu thụ công việc hoặc xuất ngoại kiếm tiền · 7. cách cục kém dễ dàng làm nhân viên ngân hàng.",
        "quyen": "1. Cách cục tốt, năng lực chi mạnh, tín dụng · 2. tích cực, tự tin, chuyên nghiệp chuyên kỹ thu nhập tốt hơn · 3. giỏi dùng thủ pháp kinh doanh, dễ dàng đại thủ bút xuất ra · 4. Cách cục kém, nhìn như có tiền nhưng nhìn kỹ thì không trọng dụng. Hoặc là nhân viên ngân hàng quản lý tài sản chuyên viên.",
        "khoa": "1. quản lý tài sản, dùng tiền có kế hoạch, thường đi làm công · 2. dễ dàng thuyên chuyển.",
        "ky": "1. cá tính ngay thẳng, không giỏi luồn cúi, ít tâm cơ tính toán, năng lực kiếm tiền kém · 2. tế ngộ không tốt, tài không thuận lợi, vận làm giàu không kéo dài, tốn sức không được cảm ơn · 3. đi làm an ổn, ít buôn bán, kinh doanh · 4. phòng chi tiêu bạt mạng, dự trù khó khăn lúc chi ra · 5. thời vận không đủ thì lúc sau chính lànguyễn nang tu sáp, lộ cảnh khó xử · 6. Ngàn lần chớ đánh bạc, đầu cơ."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. tài tới ung dung, tiền tới dễ dàng · 2. tình hình kinh tế thuân lợi nên không tích cực kiếm tiền · 3. thiếu sót quản lý tài sản kế hoạch và quan niệm tiền bạc · 4. có thể lương cao hoặc tiền huê hồng.",
        "quyen": "1. tích cực, sức sống, hăng hái, mệt nhọc, thu nhập tốt · 2. cá tính chủ động, dứt khoát, kháng ap tính · 3. tốt nhất là kỹ thuật nặng · 4. cách cục tốt thu nhập cao, lương cao chức cao. Cũng có thể gây dựng sự nghiệp.",
        "khoa": "1. túi lớn ít tiền, vừa vặn đủ dùng · 2. thu nhập đều đặn, tiêu tiền kiểu do dự",
        "ky": "1. tiết kiệm, chuyên cần, quyết đoán, không chút lãng phí · 2. kiếm tiền khổ cực hoặc dùng tiền trên lưỡi dao · 3. đối với bằng hữu ít tình, hoặc ít xã giao (xung giao hữu tam phương) · 4. thích hợp buôn bán tiền mặt (kỵ, tích lũy từng chút) · 5. cách cục tốt tích ít thành nhiều · 6. thu tàng tinh (kỵ) nhập thu tàng cung, thích cất giữ."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "Theo Khâm Thiên & Sách 672 — Tài Bạch Tự Hóa Lộc (Ly tâm -): Tiền mặt dễ đến nhưng chi tiêu phóng khoáng thiếu kế hoạch; hợp buôn bán tiền mặt xoay vòng và cần chủ động rèn thói quen tiết kiệm. Gặp Tha cung phi Kỵ đụng vào (song Kỵ) dễ bị lừa tiền.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Tài Bạch Tự Hóa Quyền (Ly tâm -): Có khả năng kiếm các khoản lớn nhưng cũng chi tiêu mạnh tay, cần bổ sung kỷ luật quản lý tài sản dài hạn.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Tài Bạch Tự Hóa Khoa (Ly tâm -): Xoay vòng tiền nhỏ dễ nhưng quản lý tài sản thiếu chặt chẽ, dễ phát sinh nhiều khoản chi lặt vặt.",
        "ky": "Theo Khâm Thiên & Sách 672 — Tài Bạch Tự Hóa Kỵ (Ly tâm -): Tiền bạc khó tụ tĩnh trong túi (có tiền lại có việc phải chi), không hợp đầu tư buôn bán lớn; nên chọn làm lương ổn định, kỹ thuật, môi giới hoặc cố vấn.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Cung Tài Bạch Tự Hóa cho thấy việc quản lý dòng tiền chưa thật ổn định (Tự Lộc tiêu thoáng, Tự Kỵ dễ hao tán), cần kết hợp cung Điền Trạch và Huynh Đệ (kho giữ tiền) để khóa chặt tài sản."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. cho con cái nhiều tiền tiêu xài hoặc cưng chiều · 2. tiền mặt thuận lợi quản lý tài sản kế hoạch mà chi tiêu nhiều dễ thành lãng phí · 3. nên ra ngoài cầu tài không thích hợp mở quán chờ khách · 4. có tượng hợp tác làm ăn.",
        "quyen": "1. kim tiền thành tựu (tài bồi, trợ giúp) tử nữ · 2. Dám dùng tiền, có thể diện [ không thấy được bên trong ]. Vẫn phòngLãng phí.",
        "khoa": "1. chi xuất có kế hoạch · 2. cho trẻ con xài tiền vặt có tiết chế.",
        "ky": "1. yêu con cái, tổn tài · 2. hao hụt tiền bạc bất súc. Có tiền mà không giữ được, thối bại không giỏi quản lý tài sản, cuộc sống nhiều phập phồng (xung khố)."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. Đối ngẫu không so đo tiền bạc, quản lý tiền bạc tin tưởng lẫn nhau · 2. kiếm tiền trôi chảy, tiền tới dễ dàng (lộc chiếu sự nghiệp) · 3. hợp ý nhau, hôn nhân vui vẻ, kêt thiện duyên rồi tới hôn nhân · 4. sau khi kết hôn rất thuận lợi, rất dễ dàng trí sản an gia (phu thê điền trạch 1-6 cộng tông) · 5. thích hợp nghiệpvuj, tiêu thụ (lộc chiếu sự nghiệp).",
        "quyen": "1. song phương phối hợp quản lý tài sản càng thuận lợi, sau khi cưới thu nhập có thể cao hơn · 2. chủ động tích cực, kiếm tiền thuận lợi (quyền chiếu sự nghiệp) · 3. dễ dàng trí sản an gia (phu thê điền trạch 1-6 cộng tông) · 4. gặp thiên tài tinh, đầu cơ, tài ngoại ý",
        "khoa": "1. quản lý tài sản có thương lượng",
        "ky": "1. hôn nhân bình đạm ít tư vị · 2. tốt nhất mỗi người mỗi quỹ · 3. phòng tế ngộ không tốt, thu nhập không ổn định (xung sự nghiệp) · 4. không thích hợp sản xuất, trữ hàng, áp vốn, thường là tiền mặt, quay vòng mau trong buôn bán · 5. không thích hợp đầu cơ, đánh bạc · 6. thích hợp đi làm hưởng lương hoặc bán lẻ."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. tiền tài thuận lợi, thu nhập tốt nhưng không mệt mỏi quá sức · 2. kiếm tiền dễ dàng, kinh tế ưu. Nhật hữu sở trường (tượng tăng tiến) · 3. thích hợp lương cao, tiền lương hoa hồng hoặc gây dựng sự nghiệp làm ăn · 4. cùng huynh đệ ít so đo tiền bạc, cho trẻ con xài tiền thỏa thích.",
        "quyen": "1. sức sống tích cực dễ khai sáng · 2. thu nhập cức lớn, năng lực kinh tế tốt · 3. chuyên nghiệp, chuyên kỹ nhưng thu nhập cao · 4. lương cao, hoa hồng tiền lương hoặc sáng nghiệp.",
        "khoa": "1. quản lý tài sản trữ súc, dành dụm không nhiều. Đủ ứng lúc nguy cấp.",
        "ky": "1. chuyên cần, kiệm ước, trữ súc, thủ thành, dẹp yên · 2. thích hợp đi làm hưởng lương, cũng có thể làm thêm giờ, cũng thích hợp tiền mặt buôn bán (kỵ, tích lũy từng chút) · 3. cách cục tốt cần kiệm trí phú, bán lẻ kiếm tiền · 4. đối bằng hữu không nhiều tình cảm, ít xã giao (xung tam phương giao hữu) · 5. Thu tàng tinh kỵ nhập thu tàng cung, thích cất giữ."
      }
    ]
  },
  {
    "id": "tu_tuc",
    "name": "Cung Tử Tức",
    "shortDesc": "Chủ về duyên phận con cái, đời sống sinh lý, đào hoa ngoài hôn nhân, tái hôn, người vai dưới/hợp tác, dịch mã ra ngoài sinh sống (Thiên Di của Điền Trạch) và cảnh già. Thuộc Tha cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Tử Tức ảnh hưởng đồng thời tới cách nuôi dạy con cái, hợp tác cổ phần và chuyện đào hoa ngoài gia đình (nên chú trọng giao tiếp kiên nhẫn với con và thận trọng khi góp vốn chung).",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Tử Tức có Sinh Niên Hóa Lộc, có duyên con cái, con dễ nuôi và hiếu thuận; đồng thời thuận lợi hùn hạp làm ăn, ra ngoài nhiều cơ hội và hậu vận có chỗ dựa (vì Tử Tức 1–6 Cộng Tông với Phúc Đức). Cần giữ chừng mực trong chuyện đào hoa.",
      "quyen": "Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Quyền, con cái cá tính mạnh và dễ thành đạt (dạy con tốn tâm sức), thuận hợp tác kinh doanh, xuất ngoại cầu tài và hậu vận tốt.",
      "khoa": "Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Khoa, con cái thông minh, khôn khéo, văn nhã.",
      "ky": "Theo Sách 672: Khi Tử Tức mang Sinh Niên Hóa Kỵ (xung Điền Trạch), con cái thường cố chấp khó bảo, dễ ít ở chung nhà lâu dài và bản thân hay thay đổi chỗ ở, ít đứng tên bất động sản lớn; hậu vận cần chú trọng tu dưỡng phúc đức."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. dễ dàng sinh nhiều con, con cái cũng có tiền đồ, hưởng phúc con cái · 2. Con cái nhiều thông tình đạt lý, con cái thân cận ta · 3. có thể làm bảo mẫu, bán đồ dùng sinh hoạt phẩm cho trẻ con, . · 4. thân thích lui tới nhiều · 5. hợp tác tốt · 6. vãn vận cát tường.",
        "quyen": "1. con cái năng lực mạnh, có chủ kiến. Con cái có thành tựu · 2. cách cục kém, con cái khó dạy phòng không vâng lời · 3. hợp tác thành công · 4. đồng hành áp lực cạnh tranh.",
        "khoa": "1. con cái nho nhã, có văn hóa có thể đào tạo con cái thư hương khí chất.",
        "ky": "1. thiếu nợ con cái, trẻ con cố chấp khó thấu hiểu, đối thoại, ngang ngược.(sức khỏe không tốt), dạy dỗ vất vả tốn công sức · 2. tử tức duyên kém hoặc trẻ con thiếu tiền đồ · 3. hợp tác vận trình tắc nghẽn không thông, không kiếm được tiền · 4. bất lợi cho cạnh tranh đồng hành · 5. phòng ngoại ý, tai nạn, về già kém (phúc đức 1-6 cộng tông)"
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. trẻ con miệng nói ngọt như mía lùi, lễ độ, rất kiểu lấy lòng · 2. con cái thành tích tốt, duyên thầy cô tốt · 3. con cái khi đọc sách không có toàn lực học tập.",
        "quyen": "1. Trẻ con vô lễ, ngạo mạn, khó dạy nên dạy dỗ phương pháp kỹ lưỡng · 2. cách cục tốt trẻ con thông minh thích đi học",
        "khoa": "1. trẻ con thư hương, dạy dỗ tốt · 2. con cái thanh tú.",
        "ky": "1. trẻ con ngay thẳng, vui giận ra mặt · 2. cách cục tốt trẻ con hiểu chuyện, thích đọc sách, thích đi học · 3. cách cục xấu, trẻ con vô lý, cực đoan, không thích giáo dục (thêm quyền vưu hiển) · 4. hợp tác kinh doanh khó thành chuyện hoặc duyên không dài."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. hưởng con cái phúc cũng thích đứa trẻ chân thật · 2. phòng con cái vô tư buông tuồng thiếu tích cực · 3. tính tình cuộc sống vui thich (đào hoa tinh) · 4. về già không lo tình cha con vui vẻ · 5. Hợp tác kiếm tiền · 6. Thân thích lui tới vui vẻ (tử nữ là thân thích vị)",
        "quyen": "1. con cái ỷ mình, ngạo mạn, khó dạy dỗ · 2. hợp tác kiếm tiền.",
        "khoa": "1. trẻ con có tính thư hương, tinh thần tố dưỡng.",
        "ky": "1. nhiều vì con cái mà phiền lòng · 2. phòng trẻ con ham chơi, sức khỏe rối loạn, tập thói nghiện ngập · 3. hợp tác khó thành chuyện hoặc hợp tác thua thiệt tiền · 4. phòng về già buồn phiền, về già tự thương xót."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. con cái ấm gia, tử nữ kinh tế thành công, con cái trí sản · 2. nhiều con cái (đa sinh nhi tử) sống chung với nhau hòa hợp, hai mặt cha con đều vui vẻ · 3. phòng (đào hoa)(đào hoa tinh) · 4. thân thích lui tới nhiều · 5. có thể theo nghiệp giữ trẻ.",
        "quyen": "1. tiểu hài có tài năng, có thể khuyêch trương sản nghiệp, quang tông diệu tổ · 2. con cái trong nhà chiếm quyền, còn phòng tranh sinh không thuận hòa.",
        "khoa": "1 trẻ con tú tuệ, khôn khéo, ít mang phiền toái vào nhà.",
        "ky": "1. trẻ con tính độc lập tốt, trẻ con cần kiệm cố gia, độc lập môn hộ · 2. cách cục không đẹp, phòng tử nữ (tư tâm nội đấu), (so đo) · 3. hoặc tử nữ (ngấp nghé sản nghiệp), bên ngoài kẻ gian dòm ngó, tai họa vào nhà."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. hợp tác duyên tốt, hợp tác thịnh vượng · 2. tử nữ công việc vừa ý · 3. xuất ngoại kiếm tiền · 4. thích hợp buôn bán liên quan đến trẻ con.",
        "quyen": "1. hợp tác có thành tựu · 2. con cái năng lực tốt, sự nghiệp vững tâm · 3. đồng hành áp lực cạnh tranh.",
        "khoa": "1. nên theo nghiệp bán văn phòng phẩm cho trẻ con",
        "ky": "1. con cái sự nghiệp nặng tâm trí · 2. hợp tác khó khăn phát triển · 3. bất lợi cho đồng hành cạnh tranh (chú: người mà sự nghiệp, tài bạch cung tứ hóa nhập nhiều vào giao hữu tam phương, thấy nhiều kỵ thì nên hợp cách đi làm hưởng lương, không thích hợp gây dựng sự nghiệp làm ông chủ lớn)"
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. con cái cái với mình như môt người bạn · 2. con cái thân cận phối ngẫu · 3. con cái nhân duyên tốt, được khen tặng · 4. sinh hoạt tính mỹ mãn (đào hoa tinh)(tử nữ- tật ách là phúc đức cung)",
        "quyen": "1. phòng trẻ con cứng đầu gây chuyện thị phi.",
        "khoa": "1. con cái bằng hữu ít nhưng là bạn tốt.",
        "ky": "1. Phòng trẻ con kết bạn xấu · 2. con cái khi còn bé quấn quýt phối ngẫu · 3. phòng hợp tác kinh doanh, hợp vốn mà không kiếm được tiền (chú: phúc đức là đức, chỉ hậu thiên là hành đức, lấy tam phương giao hữu là đức (thu tàng cung). Có thể nói lộc, kỵ nhập giao hữu nhiều tình nghĩa, lộc kỵ nhập phụ mẫu nặng lễ hiếu, lộc kỵ nhập tử nữ là người từ ái) (chú:Phàm mệnh tam phương và sinh niên hóa khiến tam phương giao hữu thấy nhiều kỵ, ít cùng người hợp tác kinh doanh thì tốt. mà giao hữu tam phương hỗ hóa thấy nhiều kỵ cùng giao hữu bản thân tam phương- xung với điền trạch tam phương, thì cũng ít hợp tác kinh doanh thì tốt hơn. Hai cái này đều là khả năng thời vận không tốt hoặc gặp tiểu nhân lừa gạt kiếm chác.)"
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. trẻ con bên ngoài duyên tốt · 2. con cái dạy dỗ thành công, được hoan nghênh · 3. con gái có nhiều tiền đồ · 4. con cái thuận toại, không cần quá bận tâm · 5. thuộc hạ tư chất tốt · 6. hợp tác duyên vượng, hợp tác cũng tốt.",
        "quyen": "1. Tử nữ có người có năng lực cường · 2. trẻ con độc lập, có tiền đồ nhưng phòng thời kỳ thanh thiếu niên dạy dỗ không tốt · 3. thuộc hạ đắc lực · 4. Hùn vốn có thành tựu, phát triển không ngừng",
        "khoa": "1. trẻ con văn tú, dạy dỗ tốt, bên ngoài háo thanh danh.",
        "ky": "1. Con cái tại viễn phương · 2. trẻ con không ở bên người hoặc có như không · 3. con cái thực thà hoặc trẻ con thành tựu kém · 4. lão vận hơi kém, nuôi mà không thể dưỡng lão · 5. hợp tác khó thành chuyện hoặc hợp tác duyên không dài · 6. cách cục xấu phòng ngoại ý, nghiệp lực bệnh (song kỵ trở lên)."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. trẻ con duyên tốt, con cái thân cận ta · 2. có trẻ con nhõng nhẽo · 3. con cái bị động, lệ thuộc · 4. dễ thành đào hoa (đào hoa tinh)",
        "quyen": "1. trẻ con hiếu động, dễ ngã đụng · 2. con cái sức khỏe · 3. tính sinh hoạt nên tiết chế, cẩn thận che chở mầm non, đèn cạn dầu.",
        "khoa": "1. thư sinh tiểu hài, dạy dỗ tốt, có quy củ.",
        "ky": "1. trẻ con dây dưa, bám lấy ta · 2. trẻ con nhỏ không sức khỏe, không kiên nhẫn nhưng lớn lên độc lập và có sức chịu đựng · 3. ta không có phúc tính · 4. phòng ngoại ý, nghiệp lực bệnh (song kỵ trở lên) · 5. hợp tác mệt người hoặc hợp tác bất như ý."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. con cái sẽ kiếm được tiền (nhưng không nhất định biết chi tiêu) · 2. con cái kiếm tiền biếu cho mình · 3. hợp tác kiếm tiền 4 xuất ngoại kiếm tiền (tử nữ- dịch mã vị) · 5. phụ mẫu kim tiền không lo thiếu thốn (tử nữ-phụ mẫu đích tài bạch) · 6. thích hợp buôn bán những đồ trẻ con dùng.",
        "quyen": "1. con cái năng lực mạnh, thu nhập cao, giỏi quản lý tài sản · 2. cha mẹ thu nhập tốt (tử nữ-phụ mẫu đích tài bạch) · 3. thích hợp buôn bán đồ dùng trẻ em · 4. đồng hành cạnh tranh áp lực.",
        "khoa": "1. con cái thu nhập hữu hạn · 2. con cái quản lý tài sản có kế hoạch.",
        "ky": "1. con cái thích kiếm tiền, con cái thu nhập ổn định · 2. cách cục kém, con cái nợ tiền bạc · 3. hợp tác thua thiệt tiền · 4. không có lợi cho đồng hành cạnh tranh · 5. về già nên tiết kiệm · 6. phòng bất ngờ phá tài, tai thương."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "Theo Khâm Thiên & Sách 672 — Tử Tức Tự Hóa Lộc (Ly tâm -): Con cái tự lập sớm nhưng cách dạy con dễ thiếu nguyên tắc hoặc thiếu tận tâm; nếu hội đào hoa tinh cần tránh tình cảm phóng túng.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Tử Tức Tự Hóa Quyền (Ly tâm -): Con cái bướng bỉnh khó dạy hoặc phương pháp giáo dục chưa đi vào trọng tâm.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Tử Tức Tự Hóa Khoa (Ly tâm -): Con cái hiền lành có văn hóa nhưng hơi thiếu quyết đoán.",
        "ky": "Theo Khâm Thiên & Sách 672 — Tử Tức Tự Hóa Kỵ (Ly tâm -): Duyên với con cái không sâu đậm hoặc dễ bất đồng quan điểm khi dạy dỗ (\"có cũng như không\" lúc về già); hợp tác làm ăn với người ngoài dễ ngắn ngủi khó bền.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Tử Tức ảnh hưởng đồng thời tới cách nuôi dạy con cái, hợp tác cổ phần và chuyện đào hoa ngoài gia đình (nên chú trọng giao tiếp kiên nhẫn với con và thận trọng khi góp vốn chung)."
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. có thai mà cưới · 2. tính sinh hoạt mỹ mãn · 3. thân thích thúc đẩy hôn nhân, hoặc anh em hỗ trợ xúc tiến hôn nhân (tử nữ là họ hàng cung vị) · 4. hợp tác kiếm tiền.",
        "quyen": "1. Bổng tử thành hôn (có bầu trước khi cưới) · 2. trẻ con thành tựu tốt (quyền chiếu sự nghiệp)",
        "khoa": "1. tái hôn nhưng cùng vợ cũ tới lui · 2. bên ngoài gặp đối tựng cùng phối ngẫu có lui tới.",
        "ky": "1. ăn cơm trước kẻng · 2. trẻ con thích bám dính phối ngẫu · 3. trẻ con không nhiều phòng liên lụy (xung sự nghiệp) · 4. con cái cảm tình cố chấp · 5. phòng đào hoa (con chim cưu chiếm tổ con chim tước) · 6. hợp tác khó thành chuyện hoặc hợp tác duyên không dài."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. trẻ con thân cận huynh đệ ta · 2. con cái thu nhập nhiều, kinh tế tốt · 3. con cái thể chất tốt, sức khỏe thuận lợi · 4. hợp tác kiếm tiền.",
        "quyen": "1 trẻ con có tiền đồ, trẻ con lớn lên giúp cho ta kinh tế · 2. con cái thể chất tốt. Sức khỏe ít bệnh tật · 3. tính sinh hoạt tiết chế, đèn cạn dầu, che chở nuôi dưỡng.",
        "khoa": "1. tính sinh hoạt nhiều thú vị.",
        "ky": "1. Tiểu hài kiệm ước thủ thành, công việc an định · 2. không có tính phúc, họa mi không hót, chuyện phòng the không vui"
      }
    ]
  },
  {
    "id": "phu_the",
    "name": "Cung Phu Thê",
    "shortDesc": "Chủ về tình cảm hôn nhân và phối ngẫu, thiểu tiểu hạn (vận nhỏ), phúc phần tài chính của Phúc Đức, nhà bếp, vận khí xuất ngoại (Khí số của Thiên Di) và hình dáng. Thuộc Tha cung.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phu Thê mang nghĩa năng lượng tình cảm tự phát tán (\"Xuất\"): Tự Lộc dễ hời hợt; Tự Quyền dễ tranh quyền; Tự Khoa dễ lãnh đạm; Tự Kỵ dễ xa cách (cần sự tương tác Hướng Tâm giữa Mệnh và Phu Thê để giữ bền).",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Phu Thê có Sinh Niên Hóa Lộc, duyên khác giới vượng, phối ngẫu thông tình đạt lý, hôn nhân dễ êm ấm; sau kết hôn công việc và tiền bạc suôn sẻ hơn (do Lộc chiếu Quan Lộc và Phu Thê là Tài Bạch của Phúc Đức). Tuy nhiên nếu gặp đào hoa tinh cần tránh đa tình.",
      "quyen": "Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Quyền, phối ngẫu cá tính mạnh (dễ tranh luận với nhau) nhưng công việc của bản thân lại được thúc đẩy mạnh mẽ (Quyền chiếu Quan Lộc), tài chính thuận lợi.",
      "khoa": "Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Khoa, bạn đời thanh tú nho nhã, gia cảnh bình dị và tình cảm dù có trắc trở vẫn dễ vương vấn khó dứt.",
      "ky": "Theo Sách 672: Khi Phu Thê mang Sinh Niên Hóa Kỵ, bạn đời hoặc bản thân dễ cố chấp trong tình cảm, hôn nhân nhiều va chạm hoặc dây dưa khó dứt; do Kỵ xung Quan Lộc nên công việc cũng dễ biến động theo. Cần tránh đào hoa ngoài luồng và đầu cơ."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. phúc lấy được hôn nhân (khác phái). Phối ngẫu hiền lương · 2. tình (cưới) duyên sớm phát · 3. sau khi cưới mọi chuyện thuận lợi, sau khi cưới mọi chuyện khá sống động (lộc chiếu di) · 4. duyên khác phái tốt (phòng hai lòng, ngoại tình) · 5. ngoại ngộ có nhiều khả năng giấy bọc được lửa (có phúc) · 6. cách cục kém khi nhỏ đã lăn lôn kiếm ăn, cách cục tốt hai vợ, vợ có tài kiếm tiền · 7. Làm nghiệp vụ, khác phái hợp tác cũng tốt, khách hàng khác phái cũng tốt, cấp trên bằng hữu cấp dưới khác phái cũng tốt · 8. gặp thiên tài tinh trúng giải, tiền bất ngờ · 9. thiểu tiểu vận bình hòa (trước đại vận thứ hai)",
        "quyen": "1. Phối ngẫu năng lực hành động, phối ngẫu có chủ kiến (hôn nhân cần nhiều bao dung) · 2. Khác phái thành tựu · 3. Sau khi cưới mới có thể có thành tựu · 4. Gặp thiên tài tinh trúng giải, tài bất ngờ.",
        "khoa": "1. Phối ngẫu có khí chất, tình đoạn duyên chưa dứt.",
        "ky": "1. Phói ngẫu cố chấp, liên lạc không tốt, chuyện gì cũng can thiệp · 2. hôn nhân nợ nần tình cảm, hoặc phối ngẫu nhiều rối loạn (ví dụ như sức khỏe), sai lầm mang đến rất nhiều khổ não · 3. Sau khi cưới nên thu liễm không nên kích động (kỵ xung di) · 4. nên cưới muộn (tâm trí thành thục) · 5. đào hoa tất gây phiền toái (bên ngoài gặp tất giấy không gói được lửa) · 6. chớ đánh bạc, đầu cơ đừng mong không khó nhọc mà thành."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. phối ngẫu (trưởng bối duyên tốt), cha mẹ vui vẻ · 2. tình cảm vui sướng, hôn kỳ cận hỷ (phụ mẫu-hôn nhân điền trạch) · 3. hôn nhân danh chính ngôn thuận · 4. ít có vấn đề mẹ chồng con dâu, sau khi cưới có thể ở cùng nhau · 5. sau khi cưới vẫn có duyên học tập.",
        "quyen": "1. cách cục kém phòng phói ngẫu hỗn láo với cha mẹ, được thế không tha người · 2. cách cục đẹp phối ngẫu thích đi học, kiến thức rộng · 3. công chứng kết hôn · 4. sau khi cưới thường sống riêng.",
        "khoa": "1. phối ngẫu thanh nhã, có khí chất học thức · 2. trưởng bối giới thiệu hôn nhân (phúc đức khoa nhập phụ mẫu đồng luận)",
        "ky": "1. ở chung mà vô danh phận · 2. phòng ly dị danh phận biến mất · 3. vợ chồng bất đồng hộ tịch · 4. phòng hôn nhân trách cứ ra mặt · 5. phối ngẫu lo việc nhà bố mẹ quá thể · 6. cách cục tốt phối ngẫu hiếu thuận hoặc phối ngẫu hỷ nộ hiện sắc"
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. hôn nhân dị tính cho ta hạnh phúc, nhân duyên tốt đẹp, thu được dị tính phúc, sau khi cưới mọi chuyện mỹ mãn · 2. Phòng một ngựa hai yên hưởngduyên phúc hôn nhân (đào hoa tinh) · 3. gặp thiên tài tinh là trúng giải, được tài bất ngờ.",
        "quyen": "1. phối ngẫu lòng hiếu thắng mạnh, sau khi cưới đời sống vật chất xa hoa · 2. luyến ái đa phần đối phương chủ động · 3. Sau khi cưới vận làm giàu phát.",
        "khoa": "1. dị tính phối ngẫu nhu tình, thêm lộc: lãng mạn · 2. hôn nhân coi trọng đời sống tinh thần, thản nhiên điềm tĩnh vui vẻ.",
        "ky": "1. Ác duyên hôn nhân, thiếu hôn nhân, nợ · 2. phối ngẫu khác phái u mê sở dục, khó thấu hiểu, đối thoại, tình thương cảm · 3. cách cục kém hôn nhân mang đến thống khổ, rối loạn, mê loạn quá mức hoặc sinh ly tử biệt · 4. chớ đánh bạc, đầu cơ (phu thê- phúc phần tài, bất hậu)"
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. kết hôn trí sản () (Chú: trí sản là tiền để mua tài sản mua nhà mua xe cộ thì tiền đó đều gọi là trí sản) · 2. hôn nhân sinh hoạt vui vẻ, sau khi cưới kinh tế vững vàng trôi chảy · 3. phối ngẫu cùng người nhà dễ dàng sống chung với nhau · 4. phối ngẫu ấm gia. Đắc thê (phu) tài, dễ dàngphối ngẫu có tài sản · 5. hôn nhân trí sản, có hai đồng lòng hoặc phối ngẫu tương trợ trí sản · 6. khác phái giúp ta tài sản · 7. phòng khác phái xen vào cuộc sống gia đình, ẩm hàm song thê (phu) cách · 8. lúc nhỏ gia cảnh không khổ, cơm no áo ấm (người phu thê phúc đức đích tài bạch, lộc ở điền trạch là khố vị. Một đời có phúc).",
        "quyen": "1. phối ngẫu chăm lo việc nhà (hoặc chiếm quyền) · 2. kết hôn dễ dàng trí sản · 3. sau khi kết hôn kiếm tiền thuận lợi · 4. hồi nhỏ không khổ, cuộc sống áo cơm đầy đủ.",
        "khoa": "1. cuộc sống hôn nhân đạm bạc vui vẻ · 2. phối ngẫu lo việc nhà đâu vào đấy sạch sẽ an ổn · 3. hôn nhân có khả năng từ gia nhân hoặc hàng xóm.",
        "ky": "1 mệnh chủ theo đuổi gia đình cuộc sống trường kỳ ổn định, phối ngẫu không đẹp nhưng cần kiệm cố gia · 2. nam mệnh cưới nhiều lầnnghề nghiệp phụ nữ · 3. ít vọng tưởngduyên phúc hôn nhân (Người Dịch Chú: duyên phúc hôn nhân xuất phát từ Mạnh tử: tề nhân có một thê một thiếp) · 4. đào hoa bại tài."
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. sau khi cưới sự nghiệp thuận. Phối ngẫu (khác phái) giúp ta sự nghiệp · 2. duyên với khác phái tốt · 3. tứ phương có tài. nên nhập khẩu buôn bán · 4. doanh nghiệp đặc thù (thiên tài tinh) · 5. Phòng hôn ngoại tình (đào hoa tinh, cảm tình lộc xuất)",
        "quyen": "1. phối ngẫu năng lực tốt. Phối ngẫu (khác phái) làthành tựu của ta · 2. khác phái nhân viên trợ lực tốt · 3. sau khi cưới giúp gây dựng sự nghiệp, sau khi cưới sự nghiệp càng thuận · 4. thích hợp lập nghiệp trước cưới vợ sau.",
        "khoa": "1. nên dụng phương thức tiêu thụ lâu dài, nhân duyên đến từ đồng nghiệp.",
        "ky": "1. Phối ngẫu nặng tâm về sự nghiệp · 2. Phòng hôn nhân có khoảng cách, bằng mặt không bằng lòng (đào hoa tinh).(phối ngẫu đào hoa, phu thê kỵ xuất) · 3. Vợ chồng tốt nhất là tự mình làm việc của mình, nếu không phòng ý kiến, miệng lưỡi · 4. Chớ nên đánh bạc, ít nên đầu cơ."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. nhiều bằng hữu khác phái, sau khi cưới ngược lại nhân tế duyên nghiễm · 2. phối ngẫu nhân duyên tốt, sáng suốt · 3. đi có đôi có cặp, chỉ muốn làm uyên ương · 4. được mọi người chúc phúc, hôn nhân hạnh phúc, · 5. phòng bản thân sau khi cưới sảy ra tình trạng đào hoa (đào hoa tinh)",
        "quyen": "1. thể diện hôn nhân · 2. phối ngẫu can thiệp, sang lọc bạn hữu của ta · 3. phối ngẫu chiếm quyền của mình, phối ngẫu bận rộn giúp người ngoài · 4. sau khi cưới bạn hữu thành tựu lui tới nhiều.",
        "khoa": "1. phòng sau khi cưới biết được phối ngẫu là bằng hữuChân ngoài · 2. Coi trọng cảm giác sinh hoạt hôn nhân.",
        "ky": "1. Phối ngẫu tiếc tình trọng nghĩa, cánh tay vươn ra ngoài · 2. Phòng cứng nhắc không được tự nhiên, trong cuộc sống hôn nhân · 3. phối ngẫu can thiệp vào quan hệ của ta, sau khi cưới ít dần bạn đi"
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. phối ngẫu bên ngoài duyên tốt, người khác ca ngợi hôn nhân hòa hợp, chỉ muốn làm uyên ương không ao ước làm thần tiên, thêm khoa tình cảm la mạn đế khắc. đặc biệt thích yêu · 2. khác phái duyên vượng (đào hoa tinh), khác phái ở mọi nơi che đỡ cho bản thân · 3. Dễ đào hoa khí nặng mới gặp đã như quen từ lâu, đầy trời vui vẻ, hoặc dễ tán tỉnh, tình một đêm (đào hoa tinh) · 4. hôn hậu mọi chuyện thuận ý toại lòng · 5. phòng cảm tính thái quá, dễ động tình sinh ra cưới ngoại hôn · 6. đặc mệnh nghề nghiệpđào hoa tài (đào hoa tinh) · 7. phùng thiên tài tinh là trúng thưởng, tài ngoại ý.",
        "quyen": "1. phối ngẫu năng lực mạnh một mình một phương diện · 2. sau khi cưới dễ có hành động, vì hôn nhân đắc quý hoặc bám váy đàn bà · 3. sau khi cưới dễ có trí sản (phu thê điền trạch đích một sáu cộng tông) · 4. gặp thiên tài tinh, trúng giải, tài ngoại ý",
        "khoa": "1. phối ngẫu tú tuệ bên ngoài · 2. hôn nhân thanh danh tốt.",
        "ky": "1. phối ngẫu ngay thẳng có thừa, hôn nhân có phần khó kiến tạo, ít tình cảm, bình thản không thú vị · 2. bản thân với người khác phái duyên không đẹp, cũng khó diễn tả tình cảm · 3. phòng hôn nhân bằng mặt không bằng lòng, vợ chồng sản sinh khoảng cách, trong lòng sinh điều ngờ vực mất hết tình cảm · 4. chớ đánh bạc, đầu cơ."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. phối ngẫu khác phái, quan tâm hoặc đối phương đa tình · 2. khac phái duyên tốt, về lâu về dài dễ sinh tình cảm · 3. dễ dàng có tình một đêm (đào hoa tinh) · 4. phối ngẫu ít can thiệp hành động, tự do · 5. sau khi cưới cũng dễ bị mập.",
        "quyen": "1. phối ngẫu (khác phái) sức khỏe, sức sống, yêuđối phương chủ động tỏ tình, nhiệt tình · 2. Phối ngẫu can thiệp hành động · 3. Phối ngẫu cá tính thẳng thắn dứt khoát.",
        "khoa": "1. tình cảm ưu nhu, kín đáo (thêm lộc thì lãng mạn) Nhỏ giọng, ôn nhu · 2. duyên tình chưa dứt, dẫu lìa ngó ý còn vương tơ lòng.",
        "ky": "1. Phối ngẫu chuyên cần không ở yên · 2. hôn nhân nhạt nhẽo · 3. Phối ngẫu (khác phái) dính lấy mình, bám riết. luyến ái không rời nhau."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. Mỹ mãn lương duyên, tương kính lẫn nhau (hôn nhân đối đãi quan hệ tốt) · 2. Phối ngẫu không so đo tiền bạc, sau khi cưới kiếm tiền tốt · 3. nhiêu người khác phái giúp đỡ, khách hàng khác phái, người khác phái cho tiền · 6. có thể làm bất động sản môi giới (thiên tài tinh), đồ ngủ, điện nhà đồ dùng (phu thê điền trạch một sáu cộng tông).hôn hữu xã · 7. doanh nghiệp đặc thù (đào hoa tinh) · 8. gặp thiên tài tinh trúng thưởng, tài ngoại ý.",
        "quyen": "1 phối ngẫu cầm quyền, tiền · 2. phối ngẫu (khác phái) giúp ta kiếm tiền, sau khi cưới thu nhập tốt hơn · 3. có thể bất động sản môi giới (thiên tài tinh) đồ ngủ, điện dân dụng · 4. gặp thiên tài tinh, đầu cơ, tài ngoại ý.",
        "khoa": "1. hôn nhân bình hòa, tinh thần hòa hợp, đạm bạc mà có tư vị.",
        "ky": "1. vợ chồng bần tiện, trăm chuyện bi ai hoặc hay cãi vã không thì cũng lãnh đạm · 2. hôn nhân kiểu thiếu nợ nhau, tương thông không tốt hoặc sống chung không có tư vị gì · 3. sau khi cưới cần chú ý quản lý tài cần phòng vì tài mà thương tổn · 4. không thích hợp làm cùng nhau để tránh tranh cãi không đâu · 5. không đánh bạc, đầu cơ · 6. dễ đào hoa phá tài, đào hoa tinh."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. phối ngẫu cùng tiểu hài có thể liền thành 1 mảnh · 2. phối ngẫu (thích trẻ con) khả năng kết hôn lập tức · 3. chị em dâu dễ ở chung (tử nữ là huynh đệ đích phu thê cung) · 4. dễ hôn ngoại tình (đào hoa tinh)",
        "quyen": "1. phối ngẫu đối tử nữ dạy dỗ nghiêm khắc",
        "khoa": "1. thân thích mai mối hôn nhân · 2. Phối ngẫu dạy con có cách · 3. dễ là song hôn (hoặc đào hoa) cùng phối ngẫu cũ qua lại liên lạc.",
        "ky": "1. Phối ngẫu yêu con cái · 2. phòng hôn nhân có khoảng cách hoặc ngoại tình (đào hoa tinh)(dễ phá hư hôn nhân- xung điền trạch)"
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "Theo Khâm Thiên & Sách 672 — Phu Thê Tự Hóa Lộc (Ly tâm -): Duyên khác giới dễ nảy nở nhưng tình cảm nhanh đến nhanh phai, bề ngoài ngọt ngào nhưng dễ bằng mặt không bằng lòng. Nếu gặp Tha cung phi Kỵ đụng vào (song Kỵ) dễ vướng rắc rối tình cảm dẫn tới oán trách.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Phu Thê Tự Hóa Quyền (Ly tâm -): Phối ngẫu có phần tự cao, phóng khoáng làm theo ý riêng, dễ nảy sinh tư tưởng bất đồng trong hôn nhân.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Phu Thê Tự Hóa Khoa (Ly tâm -): Vợ chồng văn nhã nhưng sinh hoạt tình cảm dễ khô khan thiếu lửa (bề ngoài bình thản mà trong lòng vẫn có tình).",
        "ky": "Theo Khâm Thiên & Sách 672 — Phu Thê Tự Hóa Kỵ (Ly tâm -): Thiếu khéo léo trong cách vun đắp hôn nhân hoặc ít gần gũi nhau khiến tình cảm sinh khoảng cách, bằng mặt không bằng lòng.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Phu Thê mang nghĩa năng lượng tình cảm tự phát tán (\"Xuất\"): Tự Lộc dễ hời hợt; Tự Quyền dễ tranh quyền; Tự Khoa dễ lãnh đạm; Tự Kỵ dễ xa cách (cần sự tương tác Hướng Tâm giữa Mệnh và Phu Thê để giữ bền)."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "1. phối ngâu nhiều đắn đo suy tính, cùng anh em cũng dễ ở chung · 2. Phối ngẫu kinh tế tốt sau khi cưới kinh tế sáng sủa · 3. tình cảm duyên dễ dàng sớm phát (đại hạn thứ hai) · 4. khuê phòng rộn tiếng oanh ca · 5. chị em dâu thân cận · 6. một kiếp sống áo cơm phong túc, (người có phu thê: phúc đức đích tài bạch, lộc ở huynh đệ khố vị, một kiếp sống hưởng phúc).",
        "quyen": "1. phối ngẫu năng hành động, giỏi quản lý tài sản · 2. Phối ngẫu sức khỏe sức sống · 3. sau khi cưới, kim tiền sự nghiệp thuận toại · 4. một kiếp sống áo cơm không lo · 5. phòng chị em dâu không thuận.",
        "khoa": "1. sau khi cưới có khả năng đi lại cùng tình duyên trước lúc cưới · 2. sau khi cưới quản lý tài sản nhập xuất.",
        "ky": "1. Phối ngẫu (cần kiệm thủ phận). Nam mệnh đa thú (nghề nghiệp đàn bà) · 2. bận rộn một mình, hôn nhân sống cùng nhau ít thời gian (xung hôn nhân 1-6 cộng tông) · 3. sau khi cưới thủ túc nhạt nhẽo, cũng dễ sau khi cưới ít đi bạn bè · 4. di chứng hôn nhân uể oải"
      }
    ]
  },
  {
    "id": "huynh_de",
    "name": "Cung Huynh Đệ",
    "shortDesc": "Chủ về tình thủ túc, mẹ đẻ (khi lập cực), Tài khố tiền mặt tiết kiệm/ngân hàng (Kinh tế vị), thành tựu sự nghiệp (1–6 của Quan Lộc), thể chất vận (Khí số của Tật) và phòng ngủ. Thuộc Tha cung trong Khâm Thiên, Ngã cung trong một số nhánh Lương Phái.",
    "tuHoaBasics": {
      "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Huynh Đệ ảnh hưởng trực tiếp đến tình cảm anh em và túi tiền tiết kiệm (\"Kinh tế vị\"): Tự Lộc/Tự Quyền kiếm nhanh nhưng khó tụ; Tự Kỵ dễ hao hụt âm thầm nếu không quản trị tài chính chặt.",
      "loc": "Theo Sách 672 (Lương Nhược Du): Khi Huynh Đệ có Sinh Niên Hóa Lộc, anh em hòa thuận tình thâm; vì Huynh Đệ là \"Thành tựu vị\" (1–6 của Quan Lộc) và \"Kinh tế vị\" nên sự nghiệp nhiều thuận lợi, dòng tiền xoay vòng tốt, gặp bế tắc vẫn có lối thoát, sức khỏe ổn định và duyên với mẹ tốt.",
      "quyen": "Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Quyền, anh em dễ có thành tựu (thường có anh lớn hoặc mẹ năng lực mạnh), bản thân làm ăn tích cực, thăng tiến tốt và thể lực khỏe mạnh.",
      "khoa": "Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Khoa, anh em có học thức nhã nhặn; thu nhập tuy không quá cao nhưng biết quản lý tài sản tốt, kinh tế bình hòa, hợp đi làm ổn định và giữ nếp dưỡng sinh.",
      "ky": "Theo Sách 672: Khi Huynh Đệ mang Sinh Niên Hóa Kỵ, thu nhập hoặc tiền tích lũy bị siết chặt nên cần sống tiết kiệm, tự thân làm lấy nhiều việc (\"tích tiểu thành đại\"); do xung Nô Bộc nên bạn bè không nhiều, thích sự yên tĩnh kín đáo."
    },
    "phiHoaTargets": [
      {
        "targetId": "menh",
        "targetName": "Cung Mệnh",
        "loc": "1. huynh đệ thông tình đạt lý, thủ túc tình thâm, mẫu duyên cũng tốt · 2. sự nghiệp bình thuận, kiếm tiền ung dung, không lo thiếu thốn kinh tế. Ít có quản lý tài sản · 3. gia đình sinh phát, thu nhập tốt. Quay vòng thuận lợi · 4. hưởng thụ hiện hành, cuộc sống điều kiện hậu đãi · 5. thể chất tốt, thích nghệ thuật, không gian ấm cúng · 6. Lợi lương cao, gây dựng sự nghiệp · 7. cùng con cái sống chung với nhau vui vẻ.",
        "quyen": "1. Huynh đệ có người tài giỏi · 2. khả năng anh em bất cư trường, anh em thành tựu. Anh em cầm quyền · 3. thể chất tốt, sức sống tinh thần phấn chấn · 4. kinh tế thực lực tốt, sự nghiệp nước dâng thuyền lên, vốn càng xoay càng nhiều · 5. tích cực khai sáng. cách ông chủ · 6. Trọng vật chất sinh hoạt.",
        "khoa": "1. quản lý tài sản, kinh tế bình thỏa, tiếp tục lâu dài · 2. bệnh đau thì gặp được quý nhân · 3. anh em có thương lượng trao đổi",
        "ky": "1. dễ dàng là con trai trưởng, vì anh em mệt mỏi · 2. phòng kinh tế áp lực (thu vào ít chi ra nhiều) · 3. nên tính toán tỉ mỉ, tăng thu giảm chi, tiết kiệm, chịu vất vả · 4. tốt nhất là đi làm yên ổn, kinh doanh vốn nhỏ. hoặc những nghề sử lý kỹ thuật, môi giới, cố vấn · 5. Nữ mệnh thì thường là ngành nghề chuyên môn của phụ nữ."
      },
      {
        "targetId": "phu_mau",
        "targetName": "Cung Phụ Mẫu",
        "loc": "1. huynh đệ (a dua nịnh nọt) được (hoặc làlấy lòng) Trưởng bối hân hoan · 2. anh em bạn bè cung kính (cũng chỉ biểu hiện bên ngoài) · 3. anh em có người học tập tốt · 4. Bản thân ta kinh tế dư giả, chữ tín tốt · 5. thể chất tốt, thần thanh khí sảng.",
        "quyen": "1. anh em có người vô lễ, ngạo mạn · 2. cách cục tốt, anh em có người học tập tốt · 3. bản thân ta có năng lực kinh tế tốt, chi tiêu căn chinh, chữ tín tốt.",
        "khoa": "1. quản lý tài sản ghi chép, nhập xuất căn cơ · 2. thích hợp theo kỳ hạn trả tiền, chi tiền.",
        "ky": "1. Huynh đệ hiếu thuận hoặc huynh đệ vui giận ra mặt · 2. bản thân kinh tế chi ra nhiều, không giỏi quản lý tài sản. phòng nhập không đủ chi, thiếu nợ, cuôc sống nhiều phập phồng · 3. chơi họ, tiền vay áp lực · 4. cho vay khó đòi nợ."
      },
      {
        "targetId": "phuc_duc",
        "targetName": "Cung Phúc Đức",
        "loc": "1. anh em sống yen vui, tay chân tình nồng thắm · 2. kinh tế dư đủ, sự nghiệp bình thuận, kiếm tiền ung dung · 3. gia đình thu nhập tốt, cơm áo đầy đủ · 4. sức khỏe ôn hòa",
        "quyen": "1. huynh đệ hiếu thắng, yêu thể diện, có người xa xỉ lãng phí · 2. kinh tế mạnh, gia đình thu nhập tốt, nhiều sự nghiệp thuận lợi · 3. tích cực, hăng hái, dám kiếm tiền, chất lượng cuộc sống mắc tiền · 4. sức khỏe, sức sống.",
        "khoa": "1. tích từng chút một cũng không phải là vô ích · 2. anh em nhàn nhã vô ưu.",
        "ky": "1. anh em có người nặng tính hưởng thụ · 2. thủ túc khó cậy nhờ · 3. khố lậu khó tích trữ, kinh tế cực khổ · 4. sức khỏe xuống dốc, nên dưỡng sinh, vận động."
      },
      {
        "targetId": "dien_trach",
        "targetName": "Cung Điền Trạch",
        "loc": "1. huynh đệ hòa thuận, thủ túc đậm tình, ít có so bì · 2. gia đình thu nhập tốt, kinh tế sung túc, sự nghiệp càng làm càng thuận, tài sản tăng cao · 3. lần lượttrí sản (tăng tiến giống) · 4. trưởng tử cách.",
        "quyen": "1. giỏi kinh doanh, tiền càng xoay càng nhiều, Càng làm càng thuận · 2. huynh đệ khuyếch trương sản nghiệp, anh em thô bạo, huynh đệ tranh quyền · 3. mua nhà trí sản, chưng chưng nhật thượng (tượng tăng tiến).",
        "khoa": "1. Huynh đệ lúc gần lúc xa (không mất lễ nghi) · 2. kinh tế bình thỏa, kế hoạch tínhtrữ súc",
        "ky": "1. Anh em rãnh nhà ai người nẩy xẻ · 2. thủ túc tình đạm, trợ lực không lớn · 3. Kiệm ước, trữ súc, dần dần tích lũy · 4. bước một bước cho vững, gian khổ dựng nghiệp"
      },
      {
        "targetId": "quan_loc",
        "targetName": "Cung Quan Lộc",
        "loc": "1. huynh đệ sự nghiệp trôi chảy, tay chân hữu tình, anh em che chở cho ta · 2. Vốn đầy đủ, vòng quay trôi chảy, tuần hoàn doanh lợi · 3. thu nhập tốt, có thể gây dựng sự nghiệp · 4. cùng anh em hợp tác tốt · 5. Sinh hoạt điều kiện hậu đãi.",
        "quyen": "1. anh em có người thành đạt, anh em trợ giúp ta · 2. vốn đầy đủ, tái đầu tư khuyêch trương · 3. cùng anh em hợp tác sự nghiệp tốt · 4. Lợi cho lên chức, gây dựng sự nghiệp · 5. trọng vật chất sinh hoạt.",
        "khoa": "1. nên đi làm tính toán kế hoạch rồi sau đó hành động.",
        "ky": "1. anh em có người kính trọng · 2. tốt nhất đi làm hưởng lương hoặc hiện kim, buôn bán vốn nhỏ, kỹ thuật môi giới nghề phục vụ · 3. cẩn thận giữ bổn phận, một bước vững một bước. Mưu tính kỹ rồi mới hành động."
      },
      {
        "targetId": "no_boc",
        "targetName": "Cung Nô Bộc",
        "loc": "1. anh em có người có nhân duyên tốt · 2. giỏi kết duyên, phần nhiều vãng lai giao dịch · 3. kinh tế tốt, bình thường chi ra nhiều · 4. thích hợp buôn bán, cũng thích hợp trào lưu, thời thượng buôn bán · 5. thích hợp bán sỉ, bán buôn.",
        "quyen": "1. giỏi về nắm chắc, sáng tạo cơ hội làm ăn · 2. năng lực kinh tế tốt, đại bút chi ra phòng chiêu lấy hi vọng · 3. huynh đệ tốt có người cường mạnh 4, có thể bán sỉ, bán buôn, dẫn đầu trào lưu, mở mang, mode các loại",
        "khoa": "1. thu chi cân bằng, liệu cơm gắp mắm",
        "ky": "1. hao tài, lãnh phá, nhập không đủ dùng, không giỏi quản lý tài sản · 2. cách cục kém, phòng thiếu nợ mệt mỏi, cuộc sống nhiều phập phồng · 3. mượn tiền cho người khó thu về · 4. sức khỏe sụt giảm, chú ý dưỡng sinh, vận động."
      },
      {
        "targetId": "thien_di",
        "targetName": "Cung Thiên Di",
        "loc": "1. huynh đệ (xã hội quan hệ tốt) hoặc anh em bên ngoài duyên tốt · 2. ta sự nghiệp thuận toại, kinh tế sung túc, thực lực, uy tín, địa vị tất cả biểu dương (thiên di vi huynh đê đích cộng tông một sáu) · 3. quay vòng thuận lợi, chữ tín tốt. giỏi quản lý tài sản tiền sinh tiền · 4. giỏi dùng quảng cáo, văn tuyên, truyền thông dễ dàng trợ cho nghiệp vụ, khai thác phát triển · 5. thích hợp nghiệp vụ tiêu thụ, lợi cho gây dựng sự nghiệp, lên chức · 6. sức khỏe, du duyệt, như ý · 7. anh em, cha mẹ vợ đều vinh hiển trong xã hội.",
        "quyen": "1. thực lực mạnh, tài lực dầy, địa vị xã hội cao · 2. sức khỏe, sức sống, tích cực, khai sáng · 3. kế hoạch tỉ mỉ, doanh tiêu sách lược, quảng cáo tất thu hoạch nhiều · 4. giỏi quản lý tài sản · 5. uy tín, chuyên nghiệp, kỹ thuật có thể thủ thắng · 6. anh em, nhà vợ có địa vị trong xã hội (chú huynh đệ cung là tài bạch đích điền trạch. Kinh tế vị cũng là sự nghiệp đích tật ách sinh tài của (cục diện vị). Có thể lấy huynh đệ cung đánh giá toàn diện thực lực (thành tựu cung). Cho nên huynh đệ cung tốt thì tình cảm tất đẹp. Mà thiên di cung cùng huynh đệ cung 1 -6 cộng tông. Người mà có cung huynh đệ đẹp thì địa vị tất cao trong xã hội thuộc loại nước lên thuyền lên).",
        "khoa": "1. quản lý tài sản sổ sách. Thu chi thăng bằng · 2. quản lý kế hoạch.",
        "ky": "1. huynh đệ có ngươi thật thà · 2. bản thân không giỏi quản lý tài sản hoặc chi ra nhiều, kinh tế chán chường, thái độ quẫn bách · 3. không thích hợp trữ hàng, áp vốn. thích hợp môi giới mua bán, kỹ thuật phục vụ, chuyên nghiệp cố vấn, buôn bán vốn nhỏ · 4. không nên xử lý vốn lớn, sản xuất quay vòng chậm · 5. tốt nhất là đi làm an ổn."
      },
      {
        "targetId": "tat_ach",
        "targetName": "Cung Tật Ách",
        "loc": "1. tay chân tình thâm, đa tụ, dễ thương lượng · 2. kinh tế sung túc, kiếm tiền nhàn hạ, dễ làm ăn · 3. thể chất kiện khang, ít đau bệnh · 4. đời sống vật chất tốt.",
        "quyen": "1. Huynh đệ thân thể cường tráng, cá tính thô thoáng · 2. bản thân công việc hao tổn thể lực, hoạt động nhiều · 3. sức đề kháng cao, càng tập thể thao càng khỏe · 4. thu nhập cao, kinh tế không lo lắng.",
        "khoa": "1. thủ túc tình đạm (lễ phép tới lui)",
        "ky": "1. anh em cần cù hoặc ta làm anh em mệt mỏi · 2. thủ túc bất thân, ai lo nhà nấy (kỵ nhập điền trạch tam phương không khỏi ích kỷ) · 3. ta công việc bận rộn, quá mệt nhọc, hiếm khi thay người giúp việc."
      },
      {
        "targetId": "tai_bach",
        "targetName": "Cung Tài Bạch",
        "loc": "1. Anh em có kinh tế tốt, anh em là phúc của ta, cùng ta có thông tài nghĩa · 2. ta có kinh tế tốt, trong tay thuận lợi, cuộc sống điều kiện hậu đãi · 3. thích hợp tiền mặt buôn bán, quay vòng biểu hiện mau · 4. nhưng phòng thiếu quản lý tài sản mà dùng quá mức.",
        "quyen": "1. anh em có người có năng lực kiếm tiền mạnh · 2. bản thân ta năng lực kiếm tiền cũng tốt, có thu nhập lớn · 3. gia đình kinh tế tốt, thiện quản lý tài sản, tiền đẻ ra tiền · 4. trọng vật chất sinh hoạt",
        "khoa": "1. quản lý tài sản, tác trương, Liệu cơm gắp mắm.",
        "ky": "1. hao tài, hao tổn, chi ra nhiều · 2. không giỏi quản lý tài sản, không dễ gởi tiền, kinh tế áp lực · 3. tốt nhất là đi làm thu nhập cố định, kỹ thuật, môi giới, cố vấn nghề phục vụ · 4. phòng đầu tư bại tài, sự nghiệp héo tàn · 5. sức khỏe đi xuống (thân thể là khí số vị xung phúc đức) · 6. phòng anh em vất vả, cẩn trọng vay mượn tiền anh em."
      },
      {
        "targetId": "tu_tuc",
        "targetName": "Cung Tử Tức",
        "loc": "1. huynh đệ thích trẻ con · 2. ta kinh tế tốt, chi ra nhiều ít có quan niệm quản lý tài sản · 3. cho trẻ con tiền xài vặt nhiều · 4. sức khỏe tốt, cuộc sống mỹ mãn · 5. trẻ con thích chạy ra bên ngoài · 6. có cơ hội hợp tác (chưa chắc là cát)",
        "quyen": "1. huynh đệ nghiêm dạy con cái · 2. ta kinh tế tốt, chi ra mạnh · 3. kinh tế thành tựu con cái, trẻ con xài tiền rất khẳng khái · 4. sức khỏe tốt, tính năng lực cường · 5. hợp tác thành tựu.",
        "khoa": "1. quản lý tài sản vào ra · 2. tính sinh hoạt trọng điều chế.",
        "ky": "1. huynh đệ mỗi người độc lập môn hộ · 2. khố lậu, khó giữ tiền. không giỏi quản lý tài sản. phòng thiếu nợ, cuộc sống nhiều phập phồng · 3. sức khỏe xuống dốc, phòng đèn cạn dầu · 4. phòng trẻ con ở nhà khó sống được"
      },
      {
        "targetId": "phu_the",
        "targetName": "Cung Phu Thê",
        "loc": "1. Huynh đệ đối người khác phái đa tình · 2. anh em cùng ta sự nghiệp kiếm tiền cũng thuận lợi (lộc chiếu sự nghiệp) · 3. chi em dâu thân cận · 4. ít có vấn đề với mẹ chồng.",
        "quyen": "1. huynh đệ có hành động, anh em dễ dàng gây dựng sự nghiệp · 2. ta cũng có thể hành động (quyền chiếu sự nghiệp) · 3. phòng chị em dâu không nhường nhịn.",
        "khoa": "1. dễ là thanh mai trúc mã hoặc bạn học, đồng nghiệp sinh tình cảm mà cưới (phúc đức khoa đồng luận)",
        "ky": "1. sau khi cưới anh em rãnh nhà ai người nấy sẻ · 2. Sau khi cưới thường độc lập môn hộ · 3. phòng sức khỏe xuống dốc, hôn nhân ít lạc thú · 4. đầu tư ít lợi nên đi làm an ổn."
      },
      {
        "targetId": "huynh_de",
        "targetName": "Cung Huynh Đệ",
        "loc": "Theo Khâm Thiên & Sách 672 — Huynh Đệ Tự Hóa Lộc (Ly tâm -): Anh em bề ngoài hòa nhã nhưng thực tế khó nhờ cậy lẫn nhau; kinh tế tự túc nhưng thiếu kế hoạch giữ tiền (hợp buôn bán tiền mặt xoay vòng nhanh). Gặp Tha cung phi Kỵ đụng vào dễ tổn thất tài khố.",
        "quyen": "Theo Khâm Thiên & Sách 672 — Huynh Đệ Tự Hóa Quyền (Ly tâm -): Anh em dễ tự ái can thiệp chuyện của nhau, thiếu đoàn kết; tài chính kiếm mạnh nhưng dễ chi tiêu không kiểm soát.",
        "khoa": "Theo Khâm Thiên & Sách 672 — Huynh Đệ Tự Hóa Khoa (Ly tâm -): Anh em lịch sự nhã nhặn, có ý thức lập kế hoạch quản lý tài sản.",
        "ky": "Theo Khâm Thiên & Sách 672 — Huynh Đệ Tự Hóa Kỵ (Ly tâm -): Anh em có tâm tư riêng, ít trợ lực cho nhau; tiền tiết kiệm dễ âm thầm hao hụt nên cần ghi chép kế toán chặt chẽ, đồng thời chú ý vận động dưỡng sinh giữ thể lực.",
        "tuHoa": "Theo Khâm Thiên & Sách 672: Tự Hóa tại Huynh Đệ ảnh hưởng trực tiếp đến tình cảm anh em và túi tiền tiết kiệm (\"Kinh tế vị\"): Tự Lộc/Tự Quyền kiếm nhanh nhưng khó tụ; Tự Kỵ dễ hao hụt âm thầm nếu không quản trị tài chính chặt."
      }
    ]
  }
];

  // Tự động sinh 576 mục tra cứu Sách 672 (48 Tự Hóa + 528 Phi Hóa 12x11 cung) từ PALACES12 để tìm kiếm toàn văn không trùng lặp trên đĩa
  const HOA_META = [
    { key: 'loc', label: 'Lộc', full: 'Hóa Lộc' },
    { key: 'quyen', label: 'Quyền', full: 'Hóa Quyền' },
    { key: 'khoa', label: 'Khoa', full: 'Hóa Khoa' },
    { key: 'ky', label: 'Kỵ', full: 'Hóa Kỵ' }
  ];

  const ALL_ENTRIES = CORE_ENTRIES.slice();

  for (let i = 0; i < PALACES12.length; i++) {
    const p = PALACES12[i];
    const fromShort = PALACE_NAMES[p.id] || p.name;
    const fromLow = fromShort.toLowerCase();
    for (let j = 0; j < p.phiHoaTargets.length; j++) {
      const tg = p.phiHoaTargets[j];
      const toShort = PALACE_NAMES[tg.targetId] || tg.targetName;
      const toLow = toShort.toLowerCase();
      const isSelf = (p.id === tg.targetId);

      for (let k = 0; k < HOA_META.length; k++) {
        const hm = HOA_META[k];
        const bodyText = tg[hm.key];
        if (!bodyText) continue;

        const title = isSelf
          ? (fromShort + ' Tự Hóa ' + hm.label)
          : (fromShort + ' phi ' + hm.full + ' nhập ' + toShort);

        const tags = isSelf
          ? [
              fromLow + ' tự hóa ' + hm.label.toLowerCase(),
              'tự hóa ' + hm.label.toLowerCase(),
              'ly tâm tự hóa',
              fromLow + ' tự ' + hm.label.toLowerCase() + ' xuất',
              fromLow
            ]
          : [
              fromLow + ' phi ' + hm.label.toLowerCase() + ' vào ' + toLow,
              fromLow + ' phi ' + hm.label.toLowerCase() + ' nhập ' + toLow,
              fromLow + ' hóa ' + hm.label.toLowerCase() + ' nhập ' + toLow,
              fromLow + ' ' + hm.label.toLowerCase() + ' nhập ' + toLow,
              hm.label.toLowerCase() + ' nhập ' + toLow,
              fromLow,
              toLow
            ];

        ALL_ENTRIES.push({
          id: 's672-' + (isSelf ? 'th' : 'ph') + '-' + p.id + '-' + tg.targetId + '-' + hm.key,
          school: 'sach_672',
          source: 'Sách 672 (Lương Nhược Du) — Phi Tinh Đẩu Số 12 Cung 672 Tượng',
          category: isSelf ? 'Tự Hóa' : 'Phi Hóa',
          title: title,
          tags: tags,
          cungFrom: p.id,
          cungTo: tg.targetId,
          hoa: isSelf ? hm.label : hm.label,
          content: bodyText
        });
      }
    }
  }

  global.TV_BAC_PHAI_DATA = {
    meta: { version: '1.0', updated: '2026-12-15' },
    schools: SCHOOLS,
    palaceOrder: PALACE_ORDER,
    palaceNames: PALACE_NAMES,
    entries: ALL_ENTRIES,
    palaces12: PALACES12
  };

  try {
    global.dispatchEvent(new Event('tvdict:bacphai-ready'));
  } catch (e) {}
})(typeof window !== 'undefined' ? window : globalThis);
