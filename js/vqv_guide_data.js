/**
 * Tử Vi Đời Sống — Interactive Guide Data (Homepage 8 chapters + 23 section mini-guides)
 * Contract shared with js/vqv_guide_player.js & vqv_shared.js.
 * Pure vanilla JS, zero dependencies.
 */
(function () {
  'use strict';

  // Helper tao nhanh 1 beat cho trang chu (giu gon file nhung du key hop dong)
  function bt(at, x, y, click, target, hint) {
    return { at: at, x: x, y: y, click: !!click, target: target, hint: hint };
  }

  // Helper tao nhanh 1 step cho trang con
  function st(label, target, x, y, hint) {
    return { label: label, target: target, x: x, y: y, hint: hint };
  }

  window.VQV_GUIDE_DATA = {
    version: '20261214_v1',

    /* =====================================================================
     * 1. TRANG CHU (index.html) — 8 CHUONG DEMO NHANH (~45 GIAY)
     * ===================================================================== */
    home: {
      title: 'Video Hướng dẫn xem nhanh cách dùng mục này (45 giây)',
      shortTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này (45s)',
      storageKey: 'vqv_guide_home_state',
      chapters: [
        {
          id: 'lap-la-so',
          pill: '1. Lập lá số',
          badge: 'Bước 1/8',
          title: 'Lập lá số trong 10 giây',
          caption: 'Chọn lịch Dương hoặc Âm, điền ngày giờ sinh và Năm xem (Tứ Hóa mặc định Lương phái), rồi bấm Xem Lá Số Ngay.',
          durationMs: 6000,
          tryTarget: '#tv-form',
          tryLabel: 'Thử lập lá số ↗',
          sceneType: 'form',
          beats: [
            bt(0.08, 24, 24, 1, 'b1', 'Chọn Dương / Âm'),
            bt(0.42, 52, 52, 1, 'b2', 'Điền ngày giờ & Năm xem'),
            bt(0.74, 74, 82, 1, 'b3', 'Bấm Xem Lá Số Ngay')
          ]
        },
        {
          id: 'doi-kieu-3-phai',
          pill: '2. Đổi kiểu & 3 Phái',
          badge: 'Bước 2/8',
          title: 'Đổi kiểu lá số & đối chiếu 3 phái',
          caption: 'Bấm hàng Kiểu: (Nam Phái, Bửu Đình, Lương Phái & Nam Phái, Khâm Thiên, Kiểu Dễ Nhìn, Lộc Đồ, Kỵ Đồ) hoặc bật 📜 3 Phái để mở Nam Phái Mới · Khâm Thiên · Phi Tinh Lương Phái.',
          durationMs: 7000,
          tryTarget: '#pa5-board-controls',
          tryLabel: 'Thử đổi kiểu ↗',
          sceneType: 'schools',
          beats: [
            bt(0.08, 34, 24, 1, 'b1', 'Đổi 7 chip Kiểu: lá số'),
            bt(0.42, 70, 50, 1, 'b2', 'Chuyển ✨ Dễ Hiểu / 📜 3 Phái'),
            bt(0.74, 50, 78, 1, 'b3', 'Nam Phái Mới · Khâm Thiên · Lương Phái')
          ]
        },
        {
          id: 'luu-anh-sao-chep',
          pill: '3. Lưu ảnh & Sao chép',
          badge: 'Bước 3/8',
          title: 'Lưu ảnh gửi Zalo & sao chép nhanh',
          caption: 'Bấm 📷 Xuất Ảnh / Gửi Zalo để chọn 📲 Gửi Zalo / Chia sẻ, 📋 Copy ảnh hoặc ⬇️ Tải ảnh; dùng 📋 Copy Code AI và 📋 Sao chép bài luận khi cần lưu chữ.',
          durationMs: 5500,
          tryTarget: '#tv-btn-save-img',
          tryLabel: 'Thử xuất ảnh ↗',
          sceneType: 'export',
          beats: [
            bt(0.10, 28, 22, 1, 'b1', 'Bấm 📷 Xuất Ảnh / Gửi Zalo'),
            bt(0.44, 52, 58, 1, 'b2', '📲 Gửi Zalo / 📋 Copy ảnh / ⬇️ Tải ảnh'),
            bt(0.76, 76, 22, 1, 'b3', 'Hoặc bấm 📋 Copy Code AI')
          ]
        },
        {
          id: 'xem-bai-luan',
          pill: '4. Xem bài luận',
          badge: 'Bước 4/8',
          title: 'Đọc bài luận từ tổng quan đến chuyên sâu',
          caption: 'Chuyển 📜 Lá số gốc / 📅 Xem từng năm, xem Tổng Luận 6 Phần Quan Trọng, Bản Đồ Đại Vận 10 Năm, rồi mở 📜 3 Phái khi cần phân tích sâu.',
          durationMs: 6000,
          tryTarget: '#pa5-tong-luan',
          tryLabel: 'Xem bài luận ↗',
          sceneType: 'readings',
          beats: [
            bt(0.08, 32, 20, 1, 'b1', 'Chọn 📜 Lá số gốc / 📅 Xem từng năm'),
            bt(0.42, 48, 52, 1, 'b2', 'Mở Tổng Luận 6 Phần Quan Trọng'),
            bt(0.74, 64, 80, 1, 'b3', 'Bản Đồ Đại Vận 10 Năm & 📜 3 Phái')
          ]
        },
        {
          id: 'xem-tung-cung',
          pill: '5. Xem từng cung',
          badge: 'Bước 5/8',
          title: 'Bấm vào từng cung trên lá số',
          caption: 'Nhấp bất kỳ ô nào trong 12 cung (Mệnh, Tài Bạch, Quan Lộc, Phu Thê…) để xem phân tích chuyên sâu, lời khuyên và Hỏi – Đáp ngay bên cạnh.',
          durationMs: 5500,
          tryTarget: '#tv-board',
          tryLabel: 'Thử bấm cung ↗',
          sceneType: 'palace',
          beats: [
            bt(0.10, 24, 36, 1, 'b1', 'Bấm 1 trong 12 cung trên lá số'),
            bt(0.46, 68, 40, 0, 'b2', 'Xem chi tiết cung ở cột phải'),
            bt(0.76, 68, 78, 1, 'b3', 'Đọc phân tích chuyên sâu & Hỏi – Đáp')
          ]
        },
        {
          id: 'y-nghia-sao',
          pill: '6. Ý nghĩa sao',
          badge: 'Bước 6/8',
          title: 'Chạm tên sao để tra ý nghĩa ngay',
          caption: 'Chạm trực tiếp tên bất kỳ ngôi sao nào trong ô cung (điện thoại tự phóng to ô cung) để mở thẻ ý nghĩa cốt lõi, tam hợp và sao Cần gặp / Kỵ gặp.',
          durationMs: 5500,
          tryTarget: '#pa5-star-guide-banner',
          tryLabel: 'Thử tra sao ↗',
          sceneType: 'star',
          beats: [
            bt(0.10, 28, 42, 1, 'b1', 'Chạm tên sao trong ô cung'),
            bt(0.46, 64, 44, 0, 'b2', 'Xem ý nghĩa cốt lõi & tam hợp'),
            bt(0.76, 64, 76, 1, 'b3', 'Đối chiếu sao Cần gặp / Kỵ gặp')
          ]
        },
        {
          id: 'tu-dien-hoc',
          pill: '7. Từ điển & Học',
          badge: 'Bước 7/8',
          title: 'Tra Từ Điển 2 Chiều & Tự Học Miễn Phí',
          caption: 'Bấm 📖 Tra Từ Điển 2 Chiều ngay trên Trang chủ (hoặc Từ Điển Tử Vi — Bách Khoa 68 Sao) và vào Học Tử Vi Miễn Phí với 15 bài có sơ đồ trực quan.',
          durationMs: 5500,
          tryTarget: '#pa5-open-dict-btn',
          tryLabel: 'Mở Từ Điển ↗',
          sceneType: 'dict-learn',
          beats: [
            bt(0.10, 30, 24, 1, 'b1', 'Bấm 📖 Tra Từ Điển 2 Chiều'),
            bt(0.46, 36, 60, 1, 'b2', 'Tra từ khóa ↔ Bách Khoa 68 Sao'),
            bt(0.76, 74, 64, 1, 'b3', 'Học Tử Vi Miễn Phí (15 bài sơ đồ)')
          ]
        },
        {
          id: 'toan-bo-menu',
          pill: '8. Toàn bộ Menu',
          badge: 'Bước 8/8',
          title: 'Khám phá thanh chính & Menu Đầy Đủ ▾',
          caption: 'Dùng nhanh 8 mục trên thanh chính hoặc mở Menu Đầy Đủ ▾ (19 mục) gồm 48 Sự Việc, Tiên Đoán Đến Từng Giờ, Phú Tử Vi, Blog và nhóm nâng cao Nội Công, Nội Truyền, Độ Số.',
          durationMs: 6000,
          tryTarget: '#pa5-fullmenu-btn',
          tryLabel: 'Mở Menu Đầy Đủ ↗',
          sceneType: 'menu',
          beats: [
            bt(0.08, 36, 18, 0, 'b1', 'Thanh menu chính 8 mục cốt lõi'),
            bt(0.42, 78, 18, 1, 'b2', 'Bấm mở Menu Đầy Đủ ▾ (19 mục)'),
            bt(0.74, 64, 66, 1, 'b3', '48 Sự Việc, Tiên Đoán, Phú, Nội Công, Độ Số')
          ]
        }
      ]
    },

    /* =====================================================================
     * 2. 23 MUC CON (PER-SECTION MINI-GUIDES)
     *    Nhom A: 6 muc chinh | Nhom B: 11 muc Menu Day Du | Nhom C: 6 muc khoa MK
     * ===================================================================== */
    sections: {
      /* --- NHOM A: THANH MENU CHINH (6 MUC) --- */
      'kiem-tra-la-so': {
        slug: 'kiem-tra-la-so',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tra Lá Số Sai Giờ (10 giây · 4 bước)',
        title: 'Cách kiểm tra & chốt đúng giờ sinh',
        sceneType: 'compare3',
        mockLabels: {
          cta: 'Kiểm Tra & So Sánh 3 Lá Số',
          tabs: ['Kiểm Tra 3 Giờ Lân Cận', 'So 2 Lá Độc Lập (Tự Nhập)'],
          chips: ['Giờ Trước', 'Giờ Hiện Tại', 'Giờ Sau', 'Nạp hồ sơ hiện tại vào Lá A'],
          note: 'Đối chiếu tính cách, ngoại hình & sự kiện thực tế để chọn đúng lá số'
        },
        steps: [
          st('Chọn chế độ Kiểm Tra 3 Giờ Lân Cận hoặc So 2 Lá Độc Lập (Tự Nhập).', 's1', 34, 20, 'Chọn 2 chế độ so sánh'),
          st('Nhập giờ sinh dự đoán (hoặc dùng Nạp hồ sơ hiện tại vào Lá A / Chép Lá A sang Lá B để đổi giờ).', 's2', 42, 44, 'Điền giờ sinh / nạp Lá A'),
          st('Bấm Kiểm Tra & So Sánh 3 Lá Số để đối chiếu bảng tính cách, ngoại hình và sự kiện.', 's3', 72, 60, 'Bấm Kiểm Tra & So Sánh'),
          st('Bấm tab Giờ Trước / Giờ Hiện Tại / Giờ Sau để phóng to từng lá số và chốt đúng giờ sinh.', 's4', 50, 82, 'Soi 3 tab giờ lân cận')
        ]
      },

      'xem-que': {
        slug: 'xem-que',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Xem Quẻ (10 giây · 4 bước)',
        title: 'Cách lập quẻ & xem % Thành Công / Thất Bại',
        sceneType: 'xem-que',
        mockLabels: {
          cta: '☯ Lập Quẻ & Xem Giải Nghĩa (% Thành Công / Thất Bại)',
          tabs: ['🎲 Bốc Số Tâm Linh', '⏱ Theo Thời Gian'],
          chips: ['🎲 Điền Số Ngẫu Nhiên', '📋 Chọn nhanh 30 Sự Việc', '✍ Tự nhập câu hỏi riêng', 'Chung (Thế & Ứng)', 'Nam xem (Thê Tài)', 'Nữ xem (Quan Quỷ)'],
          note: 'Đối chiếu đồng thời 4 phương pháp luận quẻ chi tiết'
        },
        steps: [
          st('Bước 1: Chọn 🎲 Bốc Số Tâm Linh (nhập 3/2/1 số hoặc bấm 🎲 Điền Số Ngẫu Nhiên) hay ⏱ Theo Thời Gian.', 's1', 30, 20, 'Chọn 🎲 Bốc Số / ⏱ Thời Gian'),
          st('Bước 2: Bấm 📋 Chọn nhanh 30 Sự Việc hoặc ✍ Tự nhập câu hỏi riêng.', 's2', 52, 44, 'Chọn 30 Sự Việc / nhập câu hỏi'),
          st('Chọn đúng ngôi xem: Chung (Thế & Ứng), Nam xem (Thê Tài) hoặc Nữ xem (Quan Quỷ).', 's3', 54, 64, 'Chọn đúng ngôi xem quẻ'),
          st('Bấm ☯ Lập Quẻ & Xem Giải Nghĩa (% Thành Công / Thất Bại) để xem kết quả 4 phương pháp.', 's4', 50, 84, 'Bấm ☯ Lập Quẻ ngay')
        ]
      },

      'xem-ngay-tot': {
        slug: 'xem-ngay-tot',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Lịch Ngày Tốt (10 giây · 4 bước)',
        title: 'Cách tra Lịch Vạn Niên & lọc ngày giờ Hoàng Đạo',
        sceneType: 'ngay-tot',
        mockLabels: {
          cta: '🔍 Tìm Ngày Giờ Tốt Phù Hợp',
          tabs: ['Lịch Vạn Niên', 'Về hôm nay'],
          chips: ['Việc cần làm', 'Năm sinh', 'Khoảng ngày', '🔍 Xem Luận Giải Phong Thủy Chi Tiết 1 Ngày ▼'],
          note: 'Lọc nhanh ngày giờ Hoàng Đạo hợp tuổi theo từng việc cụ thể'
        },
        steps: [
          st('Duyệt Lịch Vạn Niên theo tháng/năm hoặc bấm Về hôm nay để xem nhanh ngày hiện tại.', 's1', 32, 22, 'Duyệt Lịch Vạn Niên'),
          st('Nhập việc cần làm, chọn năm sinh và khoảng ngày muốn tra cứu.', 's2', 44, 46, 'Nhập việc, tuổi & khoảng ngày'),
          st('Bấm 🔍 Tìm Ngày Giờ Tốt Phù Hợp để lọc danh sách ngày giờ Hoàng Đạo hợp tuổi.', 's3', 72, 62, 'Bấm Tìm Ngày Giờ Tốt'),
          st('Bấm 🔍 Xem Luận Giải Phong Thủy Chi Tiết 1 Ngày ▼ để soi chi tiết ngày chọn.', 's4', 50, 84, 'Xem luận giải chi tiết 1 ngày')
        ]
      },

      'tu-dien-tu-vi': {
        slug: 'tu-dien-tu-vi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Từ Điển Tử Vi (10 giây · 4 bước)',
        title: 'Tra cứu 2 chiều, Bách Khoa 68 Sao & đối chiếu lá số',
        sceneType: 'tu-dien',
        mockLabels: {
          cta: 'Tra Cứu 2 Chiều',
          tabs: ['Tra Cứu 2 Chiều', 'Duyệt Từ Điển Theo Vần', 'Bách Khoa 68 Sao'],
          chips: ['Gợi ý bấm nhanh', 'da thịt', 'chiếc xe', 'Thiên Cơ'],
          note: 'Tra từ khóa ↔ 68 sao Tự Điển Bửu Đình & chạm trực tiếp sao trên lá số PA5'
        },
        steps: [
          st('Gõ từ khóa vào ô tìm kiếm (VD: da thịt, chiếc xe, Thiên Cơ) hoặc bấm thẻ Gợi ý bấm nhanh.', 's1', 40, 22, 'Gõ từ khóa / bấm gợi ý'),
          st('Chuyển 3 chế độ: Tra Cứu 2 Chiều, Duyệt Từ Điển Theo Vần và Bách Khoa 68 Sao.', 's2', 52, 44, 'Chuyển 3 chế độ Từ Điển'),
          st('Bấm mở rộng kết quả để đọc toàn văn Tự Điển Bửu Đình và tính chất 68 sao.', 's3', 48, 64, 'Mở đọc toàn văn kết quả'),
          st('Kéo xuống lập lá số PA5 ngay trong trang và chạm vào từng sao để đối chiếu trực tiếp.', 's4', 56, 84, 'Lập lá số & chạm sao đối chiếu')
        ]
      },

      'hoc-tu-vi': {
        slug: 'hoc-tu-vi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Học Tử Vi Miễn Phí (10 giây · 3 bước)',
        title: 'Cách tự học 15 chuyên đề Tử Vi kèm sơ đồ SVG',
        sceneType: 'hoc-list',
        mockLabels: {
          cta: 'Mở chuyên đề & thực hành',
          tabs: ['Nhập Môn & An Sao (4)', 'Tử Vi Ứng Dụng (5)', 'Khâm Thiên Tứ Hóa (2)', 'Phi Tinh Lương Phái (2)', 'Vận Hạn & Tình Duyên (2)'],
          chips: ['Tìm bài học...', '15 bài có sơ đồ SVG'],
          note: '5 lộ trình học bài bản từ nhập môn đến luận vận hạn thực chiến'
        },
        steps: [
          st('Tìm nhanh chủ đề muốn học bằng ô tìm kiếm ngay đầu trang.', 's1', 38, 22, 'Tìm kiếm chủ đề học'),
          st('Lọc theo 5 lộ trình: Nhập Môn & An Sao (4), Tử Vi Ứng Dụng (5), Khâm Thiên (2), Lương Phái (2), Vận Hạn (2).', 's2', 54, 50, 'Lọc 5 lộ trình học'),
          st('Mở từng chuyên đề xem sơ đồ SVG trực quan rồi thực hành ngay trên lá số.', 's3', 50, 78, 'Mở chuyên đề & xem sơ đồ')
        ]
      },

      'tong-luan': {
        slug: 'tong-luan',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Lưu Trữ / Tổng Luận 6 Phái (10 giây · 4 bước)',
        title: 'Cách xem trọn bộ bài luận 6 phái & sao chép nhanh',
        sceneType: 'tong-luan',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['📚 Menu Tổng Luận 6 Phái', 'Nam Phái Mới', 'Khâm Thiên Tứ Hóa', 'Phi Tinh Lương Phái'],
          chips: ['📋 Sao chép bài luận', 'Đồng bộ hồ sơ Trang chủ'],
          note: 'Tổng hợp đầy đủ 6 trường phái luận giải trong cùng 1 trang lưu trữ'
        },
        steps: [
          st('Nhập ngày giờ sinh và bấm Xem Lá Số Ngay (hồ sơ tự đồng bộ với Trang chủ).', 's1', 34, 20, 'Lập lá số (tự đồng bộ)'),
          st('Chọn từng thẻ luận giải trong 📚 Menu Tổng Luận 6 Phái để đọc chi tiết.', 's2', 50, 46, 'Mở thẻ trong Menu 6 Phái'),
          st('Chuyển nhanh giữa các phái ở thanh trường phái ngay đầu và cuối bài.', 's3', 52, 66, 'Chuyển nhanh giữa các phái'),
          st('Bấm 📋 Sao chép bài luận để lưu toàn văn bài luận sạch.', 's4', 74, 84, 'Bấm 📋 Sao chép bài luận')
        ]
      },

      /* --- NHOM B: 11 MUC CONG KHAI TRONG MENU DAY DU --- */
      'tu-vi-phi-tinh-luong-phai': {
        slug: 'tu-vi-phi-tinh-luong-phai',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Phi Tinh Lương Phái (10 giây · 4 bước)',
        title: 'Xem Lộc Đồ, Kỵ Đồ & 10 tab Phi Tinh Lương Phái',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['Luận Tính Cách', 'Tài Bạch', 'Sự Nghiệp', '9. Tính Hạn'],
          chips: ['Lương phái', 'Lộc Đồ', 'Kỵ Đồ', '🔬 Chi tiết kỹ thuật luận'],
          note: 'Trực quan hóa đường bay Lộc – Kỵ và 10 chuyên mục luận Lương Phái'
        },
        steps: [
          st('Chọn bảng Tứ Hóa Lương phái và bấm Xem Lá Số Ngay.', 's1', 32, 20, 'Chọn Lương phái & lập lá số'),
          st('Bấm chip Lộc Đồ hoặc Kỵ Đồ ngay trên bàn lá số để soi đường bay Tứ Hóa.', 's2', 42, 42, 'Bật chip Lộc Đồ / Kỵ Đồ'),
          st('Chuyển lần lượt 10 tab luận giải từ Luận Tính Cách đến 9. Tính Hạn.', 's3', 54, 66, 'Chuyển 10 tab Lương Phái'),
          st('Bật/tắt 🔬 Chi tiết kỹ thuật luận để xem dẫn chứng phi tinh từng cung.', 's4', 74, 84, 'Bật 🔬 Chi tiết kỹ thuật luận')
        ]
      },

      'tu-vi-kham-thien-tu-hoa': {
        slug: 'tu-vi-kham-thien-tu-hoa',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Khâm Thiên Tứ Hóa (10 giây · 4 bước)',
        title: 'Xem Lai Nhân Cung, Tự Hóa +/- & 8 tab Khâm Thiên',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['12 Cung Vị', 'Bình hoành & Dụ sát', '⏳ Tính Đại Vận'],
          chips: ['Khâm Thiên', 'Lai Nhân Cung', 'Dấu +/- Tự Hóa', 'Tăng / giảm năm xem'],
          note: 'Hiển thị rõ Tự Hóa hướng tâm/ly tâm (+/-) và công cụ tính Đại Vận'
        },
        steps: [
          st('Điền thông tin ngày giờ sinh và bấm Xem Lá Số Ngay.', 's1', 30, 20, 'Lập lá số Khâm Thiên'),
          st('Bấm chip Khâm Thiên trên lá số để hiện rõ dấu +/- Tự Hóa và Lai Nhân Cung.', 's2', 44, 42, 'Bật chip Khâm Thiên'),
          st('Duyệt 8 tab chuyên sâu: 12 Cung Vị, Bình hoành & Dụ sát, ⏳ Tính Đại Vận…', 's3', 52, 66, 'Duyệt 8 tab Khâm Thiên'),
          st('Dùng nút tăng/giảm năm xem để đối chiếu nhanh từng mốc đại vận và lưu niên.', 's4', 74, 84, 'Tăng / giảm năm xem')
        ]
      },

      'tu-vi-ung-dung': {
        slug: 'tu-vi-ung-dung',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tử Vi Ứng Dụng (10 giây · 4 bước)',
        title: 'Xem bàn Bửu Đình & 9 tab Tử Vi Ứng Dụng',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['🏛️ Luận Giải 12 Cung', '📜 8 Đại Học Thuyết Bửu Đình', '💰 Tiền Tài & 3 Thái Cực'],
          chips: ['Bửu Đình', '📋 Sao chép bài luận'],
          note: 'Trọn bộ 8 Đại Học Thuyết Bửu Đình & hệ thống 3 Thái Cực thực chiến'
        },
        steps: [
          st('Điền thông tin sinh và bấm Xem Lá Số Ngay.', 's1', 30, 20, 'Lập lá số Tử Vi'),
          st('Bấm chip Bửu Đình trên bàn lá số để hiển thị đúng hệ thống sao ứng dụng.', 's2', 42, 42, 'Chọn chip Bửu Đình'),
          st('Chuyển 9 tab: 🏛️ Luận Giải 12 Cung, 📜 8 Đại Học Thuyết Bửu Đình, 💰 Tiền Tài & 3 Thái Cực…', 's3', 54, 66, 'Chuyển 9 tab Bửu Đình'),
          st('Bấm 📋 Sao chép bài luận để lưu toàn bộ bài phân tích về máy.', 's4', 74, 84, 'Bấm 📋 Sao chép bài luận')
        ]
      },

      'tu-vi-hien-dai': {
        slug: 'tu-vi-hien-dai',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tử Vi Hiện Đại (10 giây · 3 bước)',
        title: 'Xem nhanh Cách Cục & Bộ Sao Tử Vi Hiện Đại',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['⚑ Cách Cục', '★ Kết Luận Ngắn Gọn', 'Bộ Sao TVHĐ Trên Lá Số', 'Sức Khỏe', 'Đa Phu Thê & Ái Tình'],
          chips: ['📋 Sao chép bài luận', 'Đối chiếu phái khác'],
          note: 'Đọc nhanh kết luận trọng tâm về cách cục, sức khỏe và tình cảm'
        },
        steps: [
          st('Điền ngày giờ sinh và bấm Xem Lá Số Ngay.', 's1', 32, 22, 'Lập lá số Hiện Đại'),
          st('Chuyển 5 tab: ⚑ Cách Cục, ★ Kết Luận Ngắn Gọn, Bộ Sao TVHĐ Trên Lá Số, Sức Khỏe, Đa Phu Thê & Ái Tình.', 's2', 52, 52, 'Chuyển 5 tab TVHĐ'),
          st('Bấm 📋 Sao chép bài luận hoặc đổi sang trường phái khác để đối chiếu chéo.', 's3', 72, 82, 'Sao chép / đối chiếu phái')
        ]
      },

      'tu-vi-nam-phai': {
        slug: 'tu-vi-nam-phai',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tử Vi Nam Phái (10 giây · 3 bước)',
        title: 'Xem Tổng kết đại vận & đọc nhanh theo màu',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['1 · Tổng kết đại vận', '2 · Sơ đồ Gốc', '3 · Cách cục'],
          chips: ['Nam Phái', 'Hiện Sao Lưu'],
          note: 'Đọc nhanh theo màu: chữ đen là lý thuyết, chữ xanh là kết luận khớp lá số'
        },
        steps: [
          st('Lập lá số và chọn chip Nam Phái (tick Hiện Sao Lưu nếu đang xem hạn năm).', 's1', 34, 22, 'Chọn Nam Phái & Sao Lưu'),
          st('Mở 3 tab: 1 · Tổng kết đại vận, 2 · Sơ đồ Gốc và 3 · Cách cục.', 's2', 52, 52, 'Mở 3 tab Nam Phái'),
          st('Đọc nhanh theo màu: chữ đen là lý thuyết gốc, chữ xanh là kết luận ứng với lá số của bạn.', 's3', 56, 80, 'Đọc kết luận chữ xanh')
        ]
      },

      'tu-vi-mien-phi': {
        slug: 'tu-vi-mien-phi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tử Vi Cụ Từ (10 giây · 3 bước)',
        title: 'Xem luận giải Nam Bắc Phái Kết Hợp Cụ Từ',
        sceneType: 'school-tabs',
        mockLabels: {
          cta: 'Xem Lá Số Ngay',
          tabs: ['Nam Bắc Phái Kết Hợp', 'Mệnh – Thân', 'Tài – Quan – Vận Hạn'],
          chips: ['📋 Sao chép bài luận', 'Chuyển phái đối chiếu'],
          note: 'Tổng hợp lối luận Nam Bắc Phái Kết Hợp mạch lạc theo Cụ Từ'
        },
        steps: [
          st('Điền thông tin sinh và bấm Xem Lá Số Ngay.', 's1', 32, 22, 'Lập lá số Cụ Từ'),
          st('Chọn từng mục luận Nam Bắc Phái Kết Hợp Cụ Từ ngay bên dưới lá số.', 's2', 50, 54, 'Mở mục luận Cụ Từ'),
          st('Bấm 📋 Sao chép bài luận hoặc chuyển nhanh sang phái khác để đối chiếu.', 's3', 72, 82, 'Sao chép / đối chiếu phái')
        ]
      },

      'xem-48-su-viec': {
        slug: 'xem-48-su-viec',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: 48 Sự Việc (10 giây · 3 bước)',
        title: 'Tra ứng kỳ Năm – Tháng – Ngày cho 48 sự việc đời sống',
        sceneType: 'su-viec',
        mockLabels: {
          cta: '📅 Menu 48 Việc Quan Trọng Quanh Cuộc Sống (Ứng Kỳ Năm – Tháng – Ngày ÂL)',
          tabs: ['Sự nghiệp & Tài lộc', 'Tình duyên & Gia đạo', 'Nhà đất & Biến cố'],
          chips: ['Xem Lá Số Ngay', 'Ứng Kỳ Năm – Tháng – Ngày ÂL'],
          note: 'Tra cứu nhanh mốc ứng kỳ Âm lịch cho 48 tình huống trọng yếu'
        },
        steps: [
          st('Nhập thông tin ngày giờ sinh và bấm Xem Lá Số Ngay.', 's1', 32, 22, 'Lập lá số bản mệnh'),
          st('Bấm mở thanh 📅 Menu 48 Việc Quan Trọng Quanh Cuộc Sống (Ứng Kỳ Năm – Tháng – Ngày ÂL).', 's2', 50, 50, 'Mở Menu 48 Việc Quan Trọng'),
          st('Chọn đúng sự việc cần tra để xem dự báo ứng kỳ Năm – Tháng – Ngày Âm lịch.', 's3', 54, 80, 'Chọn sự việc cần tra')
        ]
      },

      'tien-doan-chi-tiet': {
        slug: 'tien-doan-chi-tiet',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Tiên Đoán Đến Từng Giờ (10 giây · 4 bước)',
        title: 'Soi vận hạn chi tiết theo Năm – Tháng – Ngày – Giờ',
        sceneType: 'tien-doan',
        mockLabels: {
          cta: '📅 Hôm nay',
          tabs: ['Năm', 'Tháng', 'Ngày', 'Giờ'],
          chips: ['Xem Theo Nam Phái', 'Xem Theo Bửu Đình', 'Xem Lá Số Ngay'],
          note: 'Soi biến động cát hung xuống tận từng ngày và từng canh giờ'
        },
        steps: [
          st('Điền ngày giờ sinh và bấm Xem Lá Số Ngay.', 's1', 30, 20, 'Lập lá số trước'),
          st('Chọn góc luận Xem Theo Nam Phái hoặc Xem Theo Bửu Đình.', 's2', 52, 42, 'Chọn Nam Phái / Bửu Đình'),
          st('Chọn mốc thời gian cần xem hoặc bấm nhanh nút 📅 Hôm nay.', 's3', 68, 62, 'Chọn mốc ngày / 📅 Hôm nay'),
          st('Chuyển 4 tab Năm – Tháng – Ngày – Giờ để soi chi tiết từng khung giờ.', 's4', 50, 84, 'Chuyển 4 tab Năm–Tháng–Ngày–Giờ')
        ]
      },

      'phu-tu-vi': {
        slug: 'phu-tu-vi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Phú Tử Vi (10 giây · 3 bước)',
        title: 'Lọc câu Phú cổ khớp trực tiếp lá số kèm giải nghĩa',
        sceneType: 'phu-tu-vi',
        mockLabels: {
          cta: '📜 Phú Tử Vi',
          tabs: ['Câu phú khớp lá số', 'Giải nghĩa chữ xanh'],
          chips: ['Xem Lá Số Ngay', '📜 Phú Tử Vi'],
          note: 'Tự động khớp cổ phú với bộ sao lá số và giải nghĩa dễ hiểu'
        },
        steps: [
          st('Nhập thông tin ngày giờ sinh và bấm Xem Lá Số Ngay.', 's1', 32, 22, 'Lập lá số của bạn'),
          st('Bấm mở thanh 📜 Phú Tử Vi ngay dưới bàn lá số.', 's2', 52, 50, 'Mở thanh 📜 Phú Tử Vi'),
          st('Đọc các câu phú khớp lá số kèm phần giải nghĩa rõ ràng bằng chữ xanh.', 's3', 50, 80, 'Đọc phú & giải nghĩa chữ xanh')
        ]
      },

      'lap-la-so-tu-vi': {
        slug: 'lap-la-so-tu-vi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Lập Lá Số Tử Vi (10 giây · 4 bước)',
        title: 'Lập lá số, đổi 7 kiểu hiển thị & xuất ảnh gửi Zalo',
        sceneType: 'chart-modes',
        mockLabels: {
          cta: '📷 Xuất Ảnh / Gửi Zalo',
          tabs: ['Nam Phái', 'Bửu Đình', 'Khâm Thiên', 'Lộc Đồ', 'Kỵ Đồ'],
          chips: ['Xem Lá Số Ngay', 'Hiện Sao Lưu', 'Khôi-Việt-Lưu Hà Theo TVVN', '📋 Copy Code AI'],
          note: 'Đủ 7 kiểu lá số, tùy chọn sao lưu, tải ảnh sắc nét và Copy Code AI'
        },
        steps: [
          st('Chọn lịch Dương hoặc Âm, điền ngày giờ sinh rồi bấm Xem Lá Số Ngay.', 's1', 30, 20, 'Chọn Dương / Âm & lập lá số'),
          st('Đổi nhanh hàng chip Kiểu: để xem lá số theo từng trường phái.', 's2', 50, 42, 'Đổi chip Kiểu: lá số'),
          st('Tick Hiện Sao Lưu hoặc Khôi-Việt-Lưu Hà Theo TVVN khi cần đối chiếu chuyên sâu.', 's3', 54, 64, 'Bật Sao Lưu / TVVN'),
          st('Bấm 📷 Xuất Ảnh / Gửi Zalo để lưu/gửi ảnh hoặc bấm 📋 Copy Code AI.', 's4', 70, 84, 'Xuất ảnh / Copy Code AI')
        ]
      },

      'blog': {
        slug: 'blog',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Blog/Bài Viết Hay (10 giây · 3 bước)',
        title: 'Tìm bài viết thực chiến & lọc nhanh theo chủ đề',
        sceneType: 'hoc-list',
        mockLabels: {
          cta: 'Mở bài đọc & đối chiếu',
          tabs: ['Sao & 12 Cung', 'Vận Hạn & Đời Sống', 'Tứ Hóa & Phi Tinh'],
          chips: ['Tìm bài viết...', 'Thực hành trên lá số'],
          note: 'Tuyển tập bài phân tích thực chiến dễ đối chiếu ngay lên lá số'
        },
        steps: [
          st('Gõ từ khóa tên sao hoặc chủ đề vào ô tìm kiếm đầu trang.', 's1', 38, 22, 'Tìm kiếm bài viết'),
          st('Bấm lọc theo nhóm chủ đề: Sao & 12 Cung, Vận Hạn & Đời Sống, Tứ Hóa & Phi Tinh…', 's2', 52, 50, 'Lọc theo nhóm chủ đề'),
          st('Mở bài đọc chi tiết rồi đối chiếu thực hành ngay trên lá số của bạn.', 's3', 50, 80, 'Mở bài đọc & thực hành')
        ]
      },

      /* --- NHOM C: 6 MUC KHOA MAT KHAU (TRONG WORKSPACE SAU KHI MO KHOA) --- */
      'bi-kip-tu-vi': {
        slug: 'bi-kip-tu-vi',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Nội Công Nam Bắc Phái (10 giây · 3 bước)',
        title: 'Tra cứu 2 chiều kho bài giảng & phóng to ảnh đồ hình',
        sceneType: 'vault-search',
        mockLabels: {
          cta: 'Tìm',
          tabs: ['Mục lục bài giảng', 'Khung đọc chi tiết'],
          chips: ['Tử Vi', 'Tứ Hóa', 'Phi Tinh', 'Lộc Chuyển Kỵ', 'Lai Nhân Cung'],
          note: 'Kho tra cứu 2 chiều Kiến Thức Từ Video kèm ảnh lá số minh họa'
        },
        steps: [
          st('Nhập từ khóa bấm Tìm, hoặc chọn thẻ gợi ý (Tử Vi, Tứ Hóa, Phi Tinh, Lộc Chuyển Kỵ, Lai Nhân Cung).', 's1', 42, 22, 'Tìm từ khóa / bấm thẻ gợi ý'),
          st('Chọn bài ở bảng mục lục bên trái để mở nhanh đúng đoạn bài giảng.', 's2', 28, 56, 'Chọn bài ở mục lục'),
          st('Bấm trực tiếp vào ảnh lá số minh họa trong bài để mở phóng to rõ nét.', 's3', 68, 74, 'Bấm ảnh để phóng to')
        ]
      },

      'kien-thuc-mat-truyen': {
        slug: 'kien-thuc-mat-truyen',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Nội Công Tử Vi (10 giây · 3 bước)',
        title: 'Tra cứu 2 chiều Bộ Tử Vi Ứng Dụng chuyên sâu',
        sceneType: 'vault-search',
        mockLabels: {
          cta: 'Tìm',
          tabs: ['Mục lục Bộ Tử Vi Ứng Dụng', 'Khung đọc chi tiết'],
          chips: ['Tử Vi', 'Không Kiếp', 'Tứ Hóa', 'Hạn', 'Lá số Nam'],
          note: 'Tra cứu 2 chiều theo tên sao, cách cục hoặc ví dụ lá số thực tế'
        },
        steps: [
          st('Gõ từ khóa bấm Tìm hoặc bấm nhanh thẻ (Tử Vi, Không Kiếp, Tứ Hóa, Hạn, Lá số Nam).', 's1', 42, 22, 'Tìm từ khóa / bấm thẻ nhanh'),
          st('Duyệt mục lục tra cứu 2 chiều Bộ Tử Vi Ứng Dụng để chọn đúng chuyên đề.', 's2', 28, 56, 'Duyệt mục lục 2 chiều'),
          st('Mở khung đọc chi tiết để xem trọn văn bản và ví dụ đối chiếu.', 's3', 68, 74, 'Mở khung đọc chi tiết')
        ]
      },

      'noi-truyen': {
        slug: 'noi-truyen',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Nội Truyền (10 giây · 4 bước)',
        title: 'Luận giải đa phái chuyên sâu & đối chiếu thực nghiệm',
        sceneType: 'noi-truyen',
        mockLabels: {
          cta: '🔍 Luận Giải Nội Truyền',
          tabs: ['Điểm Nhấn Vàng', 'Bento Đa Phái', 'Vận Hạn Thực Nghiệm'],
          chips: ['Dương', 'Âm', 'Soi mốc vận hạn'],
          note: 'Tổng hợp điểm nhấn vàng đa phái & soi sâu vận hạn thực nghiệm'
        },
        steps: [
          st('Chọn lịch Dương hoặc Âm rồi điền đầy đủ thông tin sinh trên biểu mẫu.', 's1', 30, 20, 'Chọn Dương / Âm & điền form'),
          st('Bấm 🔍 Luận Giải Nội Truyền để chạy hệ thống luận giải đa phái.', 's2', 70, 34, 'Bấm 🔍 Luận Giải Nội Truyền'),
          st('Đọc khung Điểm Nhấn Vàng và lưới Bento đối chiếu đa phái ngay bên dưới.', 's3', 48, 60, 'Đọc Điểm Nhấn Vàng & Bento'),
          st('Bấm sâu vào từng mốc vận hạn để xem chi tiết biến động thực nghiệm.', 's4', 62, 84, 'Soi chi tiết mốc vận hạn')
        ]
      },

      'do-so-la-so': {
        slug: 'do-so-la-so',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Độ Số Của Lá Số (10 giây · 4 bước)',
        title: 'Chấm điểm sinh lực, cách cục & đối chiếu 3 góc nhìn phái',
        sceneType: 'do-so',
        mockLabels: {
          cta: '🔍 Chấm Độ Số Lá Số',
          tabs: ['NAM PHÁI CHUNG', 'Phi tinh Lương Phái & Nam Phái', 'Khâm Thiên'],
          chips: ['Độ Số Tổng', 'Sinh Lực', 'Vận Hạn Trọng Yếu'],
          note: 'Định lượng độ số toàn cục và soi sâu các mốc vận hạn trọng yếu'
        },
        steps: [
          st('Điền thông tin ngày giờ sinh và năm xem trên biểu mẫu.', 's1', 30, 20, 'Điền thông tin sinh'),
          st('Bấm 🔍 Chấm Độ Số Lá Số để tính điểm sinh lực và cách cục.', 's2', 70, 34, 'Bấm 🔍 Chấm Độ Số Lá Số'),
          st('Chuyển 3 góc nhìn: NAM PHÁI CHUNG, Phi tinh Lương Phái & Nam Phái và Khâm Thiên.', 's3', 48, 60, 'Chuyển góc nhìn 3 phái'),
          st('Bấm vào các mốc vận hạn trọng yếu để soi chi tiết từng giai đoạn.', 's4', 62, 84, 'Soi mốc vận hạn trọng yếu')
        ]
      },

      'do-so-tai-chinh': {
        slug: 'do-so-tai-chinh',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Độ Số Tài Chính (BĐS) (10 giây · 4 bước)',
        title: 'Chấm độ số tiền tài, bất động sản & vận phát tài',
        sceneType: 'do-so',
        mockLabels: {
          cta: '💰 Chấm Độ Số Tài Chính',
          tabs: ['NAM PHÁI CHUNG', 'Phi tinh Lương Phái & Nam Phái', 'Khâm Thiên'],
          chips: ['↩ Quay về hồ sơ cá nhân', 'Tiền Tài', 'Bất Động Sản', 'Vận Phát Tài'],
          note: 'Đánh giá tiềm lực tài chính, điền sản & các vận hạn bứt phá tài lộc'
        },
        steps: [
          st('Dùng hồ sơ hiện có, nhập mới hoặc bấm ↩ Quay về hồ sơ cá nhân.', 's1', 34, 20, 'Chọn / quay về hồ sơ'),
          st('Bấm 💰 Chấm Độ Số Tài Chính để định lượng tiền tài và bất động sản.', 's2', 70, 34, 'Bấm 💰 Chấm Độ Số Tài Chính'),
          st('Chuyển đối chiếu giữa các phái: NAM PHÁI CHUNG, Phi tinh Lương Phái & Nam Phái, Khâm Thiên.', 's3', 48, 60, 'Đối chiếu giữa 3 phái'),
          st('Xem điểm tài lộc, bất động sản và bấm vào các vận hạn phát tài để soi kỹ.', 's4', 62, 84, 'Soi điểm BĐS & vận phát tài')
        ]
      },

      'do-so-12-cung': {
        slug: 'do-so-12-cung',
        barTitle: 'Video Hướng dẫn xem nhanh cách dùng mục này: Độ Số 12 Cung (10 giây · 4 bước)',
        title: 'Lập cực chấm % độ số từng cung & soi vận hạn riêng',
        sceneType: 'do-so',
        mockLabels: {
          cta: '🧭 Chấm Độ Số 12 Cung',
          tabs: ['NAM PHÁI CHUNG', 'Phi tinh Lương Phái & Nam Phái', 'Khâm Thiên'],
          chips: ['Mệnh 78%', 'Tài Bạch 84%', 'Quan Lộc 81%', 'Điền Trạch 76%'],
          note: 'Chọn bất kỳ cung nào kèm % độ số để lập cực phân tích theo 3 phái'
        },
        steps: [
          st('Điền hồ sơ ngày giờ sinh rồi bấm 🧭 Chấm Độ Số 12 Cung.', 's1', 34, 20, 'Bấm 🧭 Chấm Độ Số 12 Cung'),
          st('Bấm chọn từng cung (kèm % độ số) để lập cực phân tích chuyên sâu cung đó.', 's2', 46, 46, 'Chọn từng cung (% độ số)'),
          st('Chuyển góc nhìn trường phái: NAM PHÁI CHUNG, Phi tinh Lương Phái & Nam Phái, Khâm Thiên.', 's3', 52, 66, 'Đổi góc nhìn 3 phái'),
          st('Bấm sâu vào vận hạn của cung đang chọn để xem diễn biến từng năm.', 's4', 64, 84, 'Soi vận hạn từng cung')
        ]
      }
    }
  };
})();
