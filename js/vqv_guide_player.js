/**
 * Tử Vi Đời Sống — Interactive Vector/DOM Micro-Demo Guide Player ("Flash hiện đại")
 * Consumes `window.VQV_GUIDE_DATA` and exposes `window.VQV_GUIDE_PLAYER`:
 *   - mountHome(containerEl, opts)
 *   - mountSection(containerEl, slug, opts)
 * Zero external dependencies, GPU-composited cursor/ripple/progress,
 * IntersectionObserver + visibilitychange + prefers-reduced-motion aware.
 */
(function () {
  'use strict';

  var PLAYER_VERSION = '20261214_v1';
  var SECTION_STEP_MS = 3200;
  var PULSE_DURATION_MS = 2200;
  var activePulseTimer = null;
  var activePulseEl = null;

  var CURSOR_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M4.2 2.4L19.6 11.2L12.7 13.4L16.1 20.1L13.4 21.5L9.9 14.7L5.1 19.2Z" ' +
    'fill="#043927" stroke="#FFFFFF" stroke-width="1.9" stroke-linejoin="round"/>' +
    '</svg>';

  /* -------------------- Safe Utilities -------------------- */

  function escHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      if (window.localStorage) window.localStorage.setItem(key, String(val));
    } catch (e) {
      /* Ignore storage quota or file:/// private-mode errors */
    }
  }

  function prefersReducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function pick(arr, idx, fallback) {
    return Array.isArray(arr) && arr[idx] ? arr[idx] : fallback;
  }

  /**
   * Smoothly scroll to a real target on the live page and apply a 2.2s golden pulse ring.
   */
  function focusLiveTarget(selector) {
    if (!selector) return;
    var el = null;
    try {
      el = document.querySelector(selector);
    } catch (e) {
      return;
    }

    // Fallback to #tv-form if a dynamic post-generation panel is not yet visible
    if (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        el = document.querySelector('#tv-form') || document.querySelector('#tv-board') || el;
      }
    } else {
      el = document.querySelector('#tv-form') || document.querySelector('#tv-app');
    }
    if (!el) return;

    if (activePulseTimer) {
      clearTimeout(activePulseTimer);
      activePulseTimer = null;
    }
    if (activePulseEl) {
      activePulseEl.classList.remove('vqv-guide-target-pulse');
      activePulseEl = null;
    }

    var blockMode = (selector === '#pa5-fullmenu-btn' || selector === '#pa5-open-dict-btn') ? 'center' : 'center';
    try {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: blockMode });
    } catch (e) {
      el.scrollIntoView();
    }

    // Force animation restart cleanly
    el.classList.remove('vqv-guide-target-pulse');
    void el.offsetWidth;
    el.classList.add('vqv-guide-target-pulse');
    activePulseEl = el;
    activePulseTimer = setTimeout(function () {
      if (activePulseEl) {
        activePulseEl.classList.remove('vqv-guide-target-pulse');
        activePulseEl = null;
      }
      activePulseTimer = null;
    }, PULSE_DURATION_MS);
  }

  /* -------------------- Mini 12-Palace Board Helper -------------------- */

  function renderMini12Board(highlightHitAttr, centerTitle, centerSub, withTamHop) {
    var cells = [
      { n: 'TỊ · PHU', s: 'Tham Lang' },
      { n: 'NGỌ · TỬ', s: 'Cự Môn' },
      { n: 'MÙI · TÀI', s: 'Vũ Khúc', cls: 'is-th' },
      { n: 'THÂN · TẬT', s: 'Thiên Đồng' },
      { n: 'THÌN · HUYNH', s: 'Thái Âm' },
      { center: true },
      { n: 'DẬU · DI', s: 'Thất Sát' },
      { n: 'MÃO · MỆNH', s: 'Tử Vi (M)', hit: highlightHitAttr },
      { n: 'TUẤT · NÔ', s: 'Thiên Lương' },
      { n: 'DẦN · PHỤ', s: 'Thiên Cơ' },
      { n: 'SỬU · PHÚC', s: 'Phá Quân' },
      { n: 'TÝ · ĐIỀN', s: 'Thái Dương' },
      { n: 'HỢI · QUAN', s: 'Liêm Trinh', cls: 'is-th' }
    ];

    var html = '<div class="vm-board-12">';
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      if (c.center) {
        html +=
          '<div class="vm-pal-center">' +
          '<span>' + escHtml(centerTitle || 'THIÊN BÀN') + '</span>' +
          '<span class="vm-sub">' + escHtml(centerSub || 'Đinh Mão · Mộc') + '</span>' +
          '</div>';
      } else {
        html +=
          '<div class="vm-pal"' + (c.hit ? ' data-hit="' + escHtml(c.hit) + '"' : '') + '>' +
          '<span>' + escHtml(c.n) + '</span>' +
          '<span class="vm-pal-star">' + escHtml(c.s) + '</span>' +
          '</div>';
      }
    }
    if (withTamHop) {
      html +=
        '<svg class="vm-tamhop-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        '<polyline points="14,62 64,14 86,86 14,62" fill="rgba(212,175,55,0.08)" ' +
        'stroke="#D4AF37" stroke-width="1.6" stroke-dasharray="3 2"/>' +
        '</svg>';
    }
    html += '</div>';
    return html;
  }

  /* -------------------- 8 Homepage Scene Builders -------------------- */

  function renderHomeScene(sceneType) {
    switch (sceneType) {
      case 'form':
        return (
          '<div class="vm-topbar">' +
          '<span class="vm-topbar-brand">✦ LẬP LÁ SỐ TỬ VI PA5</span>' +
          '<span>Tứ Hóa: Lương phái</span>' +
          '</div>' +
          '<div class="vm-card">' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-seg" data-hit="b1">' +
          '<span class="vm-seg-opt is-on vm-flip-a">☀ Dương</span>' +
          '<span class="vm-seg-opt vm-flip-b">☾ Âm</span>' +
          '</div>' +
          '<span class="vm-chip">☐ Tháng Nhuận</span>' +
          '<span class="vm-chip vm-chip-gold">Năm xem: 2026</span>' +
          '</div>' +
          '<div class="vm-row" data-hit="b2">' +
          '<div class="vm-input">Nguyễn Minh Anh · Nữ</div>' +
          '<div class="vm-input" style="max-width:44%">15/08/1994 · Thìn</div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between;margin-top:2px">' +
          '<span class="vm-chip vm-chip-blue" data-reveal="2">✓ Đủ thông tin · Sẵn sàng</span>' +
          '<span class="vm-cta" data-hit="b3">✨ Xem Lá Số Ngay</span>' +
          '</div>' +
          '</div>'
        );

      case 'schools':
        return (
          '<div class="vm-card" data-hit="b1">' +
          '<div class="vm-label">Kiểu hiển thị lá số (7 chế độ)</div>' +
          '<div class="vm-row-wrap">' +
          '<span class="vm-chip vm-chip-emerald">Nam Phái</span>' +
          '<span class="vm-chip">Bửu Đình</span>' +
          '<span class="vm-chip vm-chip-gold">Lương &amp; Nam</span>' +
          '<span class="vm-chip">Khâm Thiên</span>' +
          '<span class="vm-chip">Dễ Nhìn</span>' +
          '<span class="vm-chip">Lộc Đồ</span>' +
          '<span class="vm-chip">Kỵ Đồ</span>' +
          '</div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between" data-hit="b2">' +
          '<div class="vm-seg">' +
          '<span class="vm-seg-opt is-on vm-flip-a">✨ Dễ Hiểu</span>' +
          '<span class="vm-seg-opt vm-flip-b">📜 3 Phái</span>' +
          '</div>' +
          '<span class="vm-chip">☑ Hiện Sao Lưu</span>' +
          '<span class="vm-chip">☑ TVVN</span>' +
          '</div>' +
          '<div class="vm-grid-3" data-hit="b3" data-reveal="1">' +
          '<div class="vm-pillar"><span>Nam Phái Mới</span><span class="vm-sub">Hợp nhất 4 phái</span></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>Khâm Thiên</span><span class="vm-sub">Tứ Hóa tự hóa</span></div>' +
          '<div class="vm-pillar"><span>Lương Phái</span><span class="vm-sub">Phi tinh Lộc Kỵ</span></div>' +
          '</div>'
        );

      case 'export':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="b1">📷 Xuất Ảnh / Gửi Zalo</span>' +
          '<span class="vm-chip vm-chip-gold" data-hit="b3">📋 Copy Code AI</span>' +
          '</div>' +
          '<div style="flex:1;position:relative;min-height:0">' +
          renderMini12Board('', 'LÁ SỐ HD', 'Sắc nét 2x', false) +
          '<div class="vm-modal-pop" data-reveal="1">' +
          '<div class="vm-label">Chia sẻ &amp; Lưu lá số nhanh</div>' +
          '<div class="vm-row-wrap">' +
          '<span class="vm-chip vm-chip-emerald" data-hit="b2">📲 Gửi Zalo / Chia sẻ</span>' +
          '<span class="vm-chip">📋 Copy ảnh</span>' +
          '<span class="vm-chip">⬇️ Tải ảnh</span>' +
          '</div>' +
          '<div class="vm-sub" data-reveal="2" style="color:var(--vg-emerald-mid);font-weight:800">✓ Đã sẵn sàng gửi Zalo &amp; dán AI</div>' +
          '</div>' +
          '</div>'
        );

      case 'readings':
        return (
          '<div class="vm-row" style="justify-content:space-between" data-hit="b1">' +
          '<div class="vm-seg">' +
          '<span class="vm-seg-opt is-on vm-flip-a">📜 Lá số gốc</span>' +
          '<span class="vm-seg-opt vm-flip-b">📅 Xem từng năm</span>' +
          '</div>' +
          '<span class="vm-chip vm-chip-gold">📜 3 Phái chuyên sâu</span>' +
          '</div>' +
          '<div class="vm-grid-3" data-hit="b2">' +
          '<div class="vm-pillar"><span>1. Mệnh Thân</span><div class="vm-line vm-line-gold"></div></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>2. Tài Bạch</span><div class="vm-line"></div></div>' +
          '<div class="vm-pillar"><span>3. Quan Lộc</span><div class="vm-line"></div></div>' +
          '<div class="vm-pillar"><span>4. Phu Thê</span><div class="vm-line"></div></div>' +
          '<div class="vm-pillar"><span>5. Điền Trạch</span><div class="vm-line"></div></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>6. Sức Khỏe</span><div class="vm-line"></div></div>' +
          '</div>' +
          '<div class="vm-card" data-hit="b3" data-reveal="1" style="padding:5px 7px">' +
          '<div class="vm-label">Bản Đồ Đại Vận 10 Năm</div>' +
          '<div class="vm-timeline">' +
          '<div class="vm-tl-node">24–33</div>' +
          '<div class="vm-tl-node is-on">34–43 ★</div>' +
          '<div class="vm-tl-node">44–53</div>' +
          '<div class="vm-tl-node">54–63</div>' +
          '</div>' +
          '</div>'
        );

      case 'palace':
        return (
          '<div class="vm-split-58">' +
          renderMini12Board('b1', 'THIÊN BÀN', 'Tam Hợp', true) +
          '<div class="vm-card" data-hit="b2" data-reveal="1" style="justify-content:space-between">' +
          '<div>' +
          '<div class="vm-label">✦ CUNG MỆNH (MÃO)</div>' +
          '<div class="vm-sub" style="margin-top:2px">Tử Vi (M) · Hóa Lộc</div>' +
          '<div class="vm-line vm-line-gold" style="margin-top:6px;width:92%"></div>' +
          '<div class="vm-line" style="margin-top:4px;width:78%"></div>' +
          '<div class="vm-line vm-line-blue" style="margin-top:4px;width:85%"></div>' +
          '</div>' +
          '<div class="vm-chip vm-chip-emerald" data-hit="b3" data-reveal="2">💬 Hỏi – Đáp từng cung</div>' +
          '</div>' +
          '</div>'
        );

      case 'star':
        return (
          '<div class="vm-split">' +
          '<div class="vm-card vm-card-gold" style="justify-content:space-between">' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-label">MỆNH · TÝ</span>' +
          '<span class="vm-sub">Bấm vào sao</span>' +
          '</div>' +
          '<div class="vm-row-wrap">' +
          '<span class="vm-chip vm-chip-red" data-hit="b1">★ Tử Vi (M)</span>' +
          '<span class="vm-chip vm-chip-red">Thiên Phủ (M)</span>' +
          '<span class="vm-chip vm-chip-emerald">Hóa Lộc</span>' +
          '<span class="vm-chip vm-chip-blue">Văn Xương</span>' +
          '<span class="vm-chip">Kình Dương</span>' +
          '</div>' +
          '<div class="vm-sub">Mobile tự phóng to ô cung</div>' +
          '</div>' +
          '<div class="vm-card" data-hit="b2" data-reveal="1" style="justify-content:space-between">' +
          '<div>' +
          '<div class="vm-label">★ TỬ VI (MIẾU VƯỢNG)</div>' +
          '<div class="vm-sub" style="margin-top:2px">Đế tinh chủ lãnh đạo &amp; uy tín</div>' +
          '<div class="vm-line vm-line-gold" style="margin-top:5px;width:88%"></div>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="b3" data-reveal="2">' +
          '<span class="vm-chip vm-chip-emerald">✓ Cần: Tả Hữu</span>' +
          '<span class="vm-chip vm-chip-red">✕ Kỵ: Không Kiếp</span>' +
          '</div>' +
          '</div>' +
          '</div>'
        );

      case 'dict-learn':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="b1">📖 Tra Từ Điển 2 Chiều</span>' +
          '<div class="vm-input" style="max-width:46%">🔍 Tử Vi · Hóa Kỵ...</div>' +
          '</div>' +
          '<div class="vm-split">' +
          '<div class="vm-card" data-hit="b2" data-reveal="1">' +
          '<div class="vm-label">Bách Khoa 68 Sao</div>' +
          '<div class="vm-row-wrap">' +
          '<span class="vm-chip vm-chip-gold">Sao → Ý nghĩa</span>' +
          '<span class="vm-chip vm-chip-blue">Tính cách → Sao</span>' +
          '</div>' +
          '<div class="vm-line vm-line-gold" style="width:90%;margin-top:4px"></div>' +
          '<div class="vm-line" style="width:70%"></div>' +
          '</div>' +
          '<div class="vm-card vm-card-gold" data-hit="b3" data-reveal="2">' +
          '<div class="vm-label">Học Tử Vi Miễn Phí</div>' +
          '<div class="vm-sub">15 bài lộ trình có sơ đồ</div>' +
          '<div class="vm-row-wrap" style="margin-top:2px">' +
          '<span class="vm-chip vm-chip-emerald">Bài 1 ✓</span>' +
          '<span class="vm-chip">Bài 2</span>' +
          '<span class="vm-chip">Bài 3</span>' +
          '</div>' +
          '</div>' +
          '</div>'
        );

      case 'menu':
      default:
        return (
          '<div class="vm-topbar">' +
          '<span class="vm-topbar-brand" data-hit="b1" style="padding:2px 5px;border-radius:5px">Trang Chủ · Xem Quẻ · Từ Điển · Học (8)</span>' +
          '<span class="vm-chip vm-chip-gold" data-hit="b2" style="padding:2px 6px">Menu Đầy Đủ ▾</span>' +
          '</div>' +
          '<div class="vm-menu-drop" data-hit="b3" data-reveal="1">' +
          '<div class="vm-menu-item">📋 48 Sự Việc</div>' +
          '<div class="vm-menu-item">⏱ Tiên Đoán Đến Từng Giờ</div>' +
          '<div class="vm-menu-item">📜 Phú Tử Vi</div>' +
          '<div class="vm-menu-item">✍ Blog / Bài Viết Hay</div>' +
          '<div class="vm-menu-item vm-menu-item-lock">🔒 Nội Công Nam Bắc</div>' +
          '<div class="vm-menu-item vm-menu-item-lock">🔒 Nội Truyền · Độ Số</div>' +
          '</div>'
        );
    }
  }

  /* -------------------- 14 Subpage Section Scene Builders -------------------- */

  function renderSectionScene(sceneType, labels) {
    var m = labels || {};
    var cta = m.cta || 'Xem kết quả';
    var tabs = Array.isArray(m.tabs) ? m.tabs : [];
    var chips = Array.isArray(m.chips) ? m.chips : [];
    var note = m.note || 'Xem phân tích chi tiết';

    switch (sceneType) {
      case 'compare3':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-seg" data-hit="s1">' +
          '<span class="vm-seg-opt is-on vm-flip-a">' + escHtml(pick(tabs, 0, '3 Giờ Lân Cận')) + '</span>' +
          '<span class="vm-seg-opt vm-flip-b">' + escHtml(pick(tabs, 1, 'So 2 Lá')) + '</span>' +
          '</div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-chip vm-chip-blue" data-hit="s2">' + escHtml(pick(chips, 3, 'Nạp hồ sơ Lá A')) + '</span>' +
          '<span class="vm-cta" data-hit="s3">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-grid-3" data-hit="s4" data-reveal="2">' +
          '<div class="vm-pillar"><span>' + escHtml(pick(chips, 0, 'Giờ Trước')) + '</span><div class="vm-meter-track"><div class="vm-meter-fill" style="width:55%"></div></div></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>' + escHtml(pick(chips, 1, 'Giờ Hiện Tại ★')) + '</span><div class="vm-meter-track"><div class="vm-meter-fill" style="width:92%"></div></div></div>' +
          '<div class="vm-pillar"><span>' + escHtml(pick(chips, 2, 'Giờ Sau')) + '</span><div class="vm-meter-track"><div class="vm-meter-fill" style="width:44%"></div></div></div>' +
          '</div>'
        );

      case 'xem-que':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-seg" data-hit="s1">' +
          '<span class="vm-seg-opt is-on">' + escHtml(pick(tabs, 0, '🎲 Bốc Số Tâm Linh')) + '</span>' +
          '<span class="vm-seg-opt">' + escHtml(pick(tabs, 1, '⏱ Thời Gian')) + '</span>' +
          '</div>' +
          '<span class="vm-chip vm-chip-gold">18·36·09</span>' +
          '</div>' +
          '<div class="vm-split-58">' +
          '<div class="vm-card" style="justify-content:space-between">' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-blue">' + escHtml(pick(chips, 1, '📋 30 Sự Việc')) + '</span>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="s3">' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 3, 'Chung (Thế & Ứng)')) + '</span>' +
          '</div>' +
          '<span class="vm-cta" data-hit="s4">☯ Lập Quẻ &amp; Xem %</span>' +
          '</div>' +
          '<div class="vm-card vm-card-gold" data-reveal="2" style="align-items:center;justify-content:center">' +
          '<div class="vm-hex">' +
          '<div class="vm-hao vm-hao-yang"></div>' +
          '<div class="vm-hao vm-hao-yin"></div>' +
          '<div class="vm-hao vm-hao-yang"></div>' +
          '<div class="vm-hao vm-hao-yang"></div>' +
          '<div class="vm-hao vm-hao-yin"></div>' +
          '<div class="vm-hao vm-hao-yang"></div>' +
          '</div>' +
          '<div class="vm-sub" style="margin-top:3px">4 phương pháp</div>' +
          '</div>' +
          '</div>'
        );

      case 'ngay-tot':
        return (
          '<div class="vm-row" style="justify-content:space-between" data-hit="s1">' +
          '<div class="vm-cal-grid" style="flex:1">' +
          '<div class="vm-cal-day">12</div><div class="vm-cal-day is-good">13★</div><div class="vm-cal-day">14</div>' +
          '<div class="vm-cal-day">15</div><div class="vm-cal-day is-good">16★</div><div class="vm-cal-day">17</div><div class="vm-cal-day is-good">18★</div>' +
          '</div>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(tabs, 1, 'Về hôm nay')) + '</span>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip">' + escHtml(pick(chips, 0, 'Việc cần làm')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(chips, 1, 'Năm sinh')) + '</span>' +
          '</div>' +
          '<span class="vm-cta" data-hit="s3">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-chip vm-chip-gold" data-hit="s4" data-reveal="2" style="align-self:flex-start;max-width:100%;overflow:hidden;text-overflow:ellipsis">' + escHtml(pick(chips, 3, note)) + '</div>'
        );

      case 'tu-dien':
        return (
          '<div class="vm-row" data-hit="s1">' +
          '<div class="vm-input">🔍 ' + escHtml(pick(chips, 1, 'da thịt')) + ', ' + escHtml(pick(chips, 2, 'chiếc xe')) + ', ' + escHtml(pick(chips, 3, 'Thiên Cơ')) + '</div>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 0, 'Gợi ý')) + '</span>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(tabs, 0, 'Tra 2 Chiều')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 1, 'Theo Vần')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(tabs, 2, 'Bách Khoa 68 Sao')) + '</span>' +
          '</div>' +
          '<div class="vm-split">' +
          '<div class="vm-card" data-hit="s3" data-reveal="1"><div class="vm-label">★ Tự Điển Bửu Đình</div><div class="vm-line vm-line-gold" style="width:88%"></div><div class="vm-line" style="width:65%"></div></div>' +
          '<div class="vm-card vm-card-gold" data-hit="s4" data-reveal="2"><div class="vm-label">Bàn lá số PA5</div><div class="vm-sub">Chạm sao đối chiếu</div></div>' +
          '</div>'
        );

      case 'hoc-list':
        return (
          '<div class="vm-row" data-hit="s1">' +
          '<div class="vm-input">🔍 ' + escHtml(pick(chips, 0, 'Tìm bài học...')) + '</div>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 1, 'Sơ đồ SVG')) + '</span>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(tabs, 0, 'Nhập Môn')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(tabs, 1, 'Ứng Dụng')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 2, 'Tứ Hóa')) + '</span>' +
          '</div>' +
          '<div class="vm-grid-3" data-hit="s3" data-reveal="1">' +
          '<div class="vm-pillar"><span>Chuyên đề 1</span><span class="vm-sub">Sơ đồ SVG</span></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>Chuyên đề 2</span><span class="vm-sub">Thực hành</span></div>' +
          '<div class="vm-pillar"><span>' + escHtml(cta) + '</span><span class="vm-sub">Đọc ngay ▸</span></div>' +
          '</div>'
        );

      case 'tong-luan':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(cta) + '</span>' +
          '<span class="vm-chip vm-chip-gold" data-hit="s2">' + escHtml(pick(tabs, 0, '📚 Menu 6 Phái')) + '</span>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="s3" data-reveal="1">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(tabs, 1, 'Nam Phái Mới')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 2, 'Khâm Thiên')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 3, 'Lương Phái')) + '</span>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-card" style="flex:1;padding:4px 6px"><div class="vm-line vm-line-gold" style="width:92%"></div><div class="vm-line" style="width:72%;margin-top:3px"></div></div>' +
          '<span class="vm-chip vm-chip-emerald" data-hit="s4" data-reveal="2">' + escHtml(pick(chips, 0, '📋 Sao chép bài luận')) + '</span>' +
          '</div>'
        );

      case 'school-tabs':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(cta) + '</span>' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(chips, 0, 'Chuyên sâu')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 1, 'Đối chiếu')) + '</span>' +
          '</div>' +
          '</div>' +
          '<div class="vm-split-58">' +
          '<div data-reveal="1">' + renderMini12Board('', pick(chips, 0, 'LÁ SỐ'), 'Chuyên sâu', true) + '</div>' +
          '<div class="vm-card" style="justify-content:space-between">' +
          '<div class="vm-row-wrap" data-hit="s3">' +
          '<span class="vm-chip vm-chip-blue">' + escHtml(pick(tabs, 0, 'Tab 1')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 1, 'Tab 2')) + '</span>' +
          '</div>' +
          '<span class="vm-chip vm-chip-gold" data-hit="s4" data-reveal="2">' + escHtml(pick(chips, 3, pick(tabs, 2, 'Chi tiết'))) + '</span>' +
          '</div>' +
          '</div>'
        );

      case 'chart-modes':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(pick(chips, 0, 'Xem Lá Số Ngay')) + '</span>' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(tabs, 0, 'Nam Phái')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(tabs, 3, 'Lộc Đồ')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 4, 'Kỵ Đồ')) + '</span>' +
          '</div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between" data-hit="s3" data-reveal="1">' +
          '<span class="vm-chip">☑ ' + escHtml(pick(chips, 1, 'Hiện Sao Lưu')) + '</span>' +
          '<span class="vm-chip">☑ ' + escHtml(pick(chips, 2, 'Khôi-Việt TVVN')) + '</span>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between" data-hit="s4" data-reveal="2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(cta) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 3, '📋 Copy Code AI')) + '</span>' +
          '</div>'
        );

      case 'su-viec':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(pick(chips, 0, 'Xem Lá Số Ngay')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 1, 'Ứng Kỳ ÂL')) + '</span>' +
          '</div>' +
          '<div class="vm-chip vm-chip-emerald" data-hit="s2" style="max-width:100%;overflow:hidden;text-overflow:ellipsis">' + escHtml(cta) + '</div>' +
          '<div class="vm-grid-3" data-hit="s3" data-reveal="1">' +
          '<div class="vm-pillar"><span>' + escHtml(pick(tabs, 0, 'Tài lộc')) + '</span></div>' +
          '<div class="vm-pillar vm-pillar-gold"><span>' + escHtml(pick(tabs, 1, 'Tình duyên')) + '</span></div>' +
          '<div class="vm-pillar"><span>' + escHtml(pick(tabs, 2, 'Nhà đất')) + '</span></div>' +
          '</div>'
        );

      case 'tien-doan':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(pick(chips, 2, 'Xem Lá Số Ngay')) + '</span>' +
          '<div class="vm-row-wrap" data-hit="s2">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(chips, 0, 'Nam Phái')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(chips, 1, 'Bửu Đình')) + '</span>' +
          '</div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-sub">Mốc thời gian cần soi</span>' +
          '<span class="vm-chip vm-chip-gold" data-hit="s3" data-reveal="1">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-timeline" data-hit="s4" data-reveal="2">' +
          '<div class="vm-tl-node">' + escHtml(pick(tabs, 0, 'Năm')) + '</div>' +
          '<div class="vm-tl-node">' + escHtml(pick(tabs, 1, 'Tháng')) + '</div>' +
          '<div class="vm-tl-node">' + escHtml(pick(tabs, 2, 'Ngày')) + '</div>' +
          '<div class="vm-tl-node is-on">' + escHtml(pick(tabs, 3, 'Giờ')) + ' ★</div>' +
          '</div>'
        );

      case 'phu-tu-vi':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-cta" data-hit="s1">' + escHtml(pick(chips, 0, 'Xem Lá Số Ngay')) + '</span>' +
          '<span class="vm-chip vm-chip-gold" data-hit="s2">' + escHtml(cta) + ' ▾</span>' +
          '</div>' +
          '<div class="vm-card" data-hit="s3" data-reveal="1">' +
          '<div class="vm-label">“' + escHtml(pick(tabs, 0, 'Câu phú khớp lá số')) + '”</div>' +
          '<div class="vm-sub" style="color:var(--vg-blue);font-weight:700">→ ' + escHtml(pick(tabs, 1, 'Giải nghĩa chữ xanh')) + ': ' + escHtml(note) + '</div>' +
          '</div>'
        );

      case 'vault-search':
        return (
          '<div class="vm-row" data-hit="s1">' +
          '<div class="vm-input">🔍 ' + escHtml(pick(chips, 0, 'Tử Vi')) + ' · ' + escHtml(pick(chips, 1, 'Tứ Hóa')) + ' · ' + escHtml(pick(chips, 2, 'Phi Tinh')) + '</div>' +
          '<span class="vm-cta">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-split-58">' +
          '<div class="vm-card" data-hit="s2" data-reveal="1"><div class="vm-label">📑 ' + escHtml(pick(tabs, 0, 'Mục lục')) + '</div><div class="vm-line" style="width:88%"></div><div class="vm-line vm-line-gold" style="width:72%"></div></div>' +
          '<div class="vm-card vm-card-gold" data-hit="s3" data-reveal="2"><div class="vm-label">🖼 ' + escHtml(pick(tabs, 1, 'Khung đọc')) + '</div><div class="vm-sub">Bấm ảnh phóng to</div></div>' +
          '</div>'
        );

      case 'noi-truyen':
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-seg" data-hit="s1"><span class="vm-seg-opt is-on">' + escHtml(pick(chips, 0, 'Dương')) + '</span><span class="vm-seg-opt">' + escHtml(pick(chips, 1, 'Âm')) + '</span></div>' +
          '<span class="vm-cta" data-hit="s2">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-card vm-card-gold" data-hit="s3" data-reveal="1">' +
          '<div class="vm-label">✦ ' + escHtml(pick(tabs, 0, 'Điểm Nhấn Vàng')) + ' · ' + escHtml(pick(tabs, 1, 'Bento Đa Phái')) + '</div>' +
          '<div class="vm-line vm-line-gold" style="width:88%"></div>' +
          '</div>' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-sub">' + escHtml(pick(chips, 2, 'Soi mốc vận hạn')) + '</span>' +
          '<span class="vm-chip vm-chip-emerald" data-hit="s4" data-reveal="2">' + escHtml(pick(tabs, 2, 'Vận Hạn ▸')) + '</span>' +
          '</div>'
        );

      case 'do-so':
      default: {
        // Detect 12-Cung variant (step 1 = CTA, step 2 = palace % chips) vs Lá Số / Tài Chính variant
        var is12Cung = chips.length > 0 && String(chips[0]).indexOf('%') !== -1;
        if (is12Cung) {
          return (
            '<div class="vm-row" style="justify-content:space-between">' +
            '<span class="vm-cta" data-hit="s1">' + escHtml(cta) + '</span>' +
            '<span class="vm-sub">Lập cực cung</span>' +
            '</div>' +
            '<div class="vm-row-wrap" data-hit="s2" data-reveal="1">' +
            '<span class="vm-chip vm-chip-gold">' + escHtml(pick(chips, 0, 'Mệnh 78%')) + '</span>' +
            '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(chips, 1, 'Tài Bạch 84%')) + '</span>' +
            '<span class="vm-chip">' + escHtml(pick(chips, 2, 'Quan 81%')) + '</span>' +
            '</div>' +
            '<div class="vm-row" style="justify-content:space-between">' +
            '<div class="vm-row-wrap" data-hit="s3" data-reveal="1">' +
            '<span class="vm-chip">' + escHtml(pick(tabs, 0, 'Nam Phái')) + '</span>' +
            '<span class="vm-chip">' + escHtml(pick(tabs, 2, 'Khâm Thiên')) + '</span>' +
            '</div>' +
            '<span class="vm-chip vm-chip-blue" data-hit="s4" data-reveal="2">Vận hạn cung ▸</span>' +
            '</div>'
          );
        }
        return (
          '<div class="vm-row" style="justify-content:space-between">' +
          '<div class="vm-input" data-hit="s1" style="max-width:48%">' + escHtml(pick(chips, 0, 'Hồ sơ ngày giờ sinh')) + '</div>' +
          '<span class="vm-cta" data-hit="s2">' + escHtml(cta) + '</span>' +
          '</div>' +
          '<div class="vm-row-wrap" data-hit="s3" data-reveal="1">' +
          '<span class="vm-chip vm-chip-emerald">' + escHtml(pick(tabs, 0, 'NAM PHÁI')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">' + escHtml(pick(tabs, 1, 'Lương &amp; Nam')) + '</span>' +
          '<span class="vm-chip">' + escHtml(pick(tabs, 2, 'Khâm Thiên')) + '</span>' +
          '</div>' +
          '<div class="vm-card" data-hit="s4" data-reveal="2">' +
          '<div class="vm-row" style="justify-content:space-between">' +
          '<span class="vm-label">' + escHtml(pick(chips, 1, 'Sinh Lực')) + ' · ' + escHtml(pick(chips, 2, 'Vận Hạn')) + '</span>' +
          '<span class="vm-chip vm-chip-gold">84%</span>' +
          '</div>' +
          '<div class="vm-meter-track"><div class="vm-meter-fill" style="width:84%"></div></div>' +
          '</div>'
        );
      }
    }
  }

  /* -------------------- Shared Stage Cursor & Ripple Controller -------------------- */

  function createStageController(stageEl) {
    var cursorEl = stageEl.querySelector('.vqv-cursor');
    var rippleEl = stageEl.querySelector('.vqv-ripple');
    var hintEl = stageEl.querySelector('.vqv-hint-pill');
    var progressEl = stageEl.querySelector('.vqv-stage-progress-fill');
    var sceneEl = stageEl.querySelector('.vqv-stage-scene');
    var clickTimer = null;
    var lastSpec = null;

    function computePoint(spec) {
      var w = stageEl.clientWidth || 320;
      var h = stageEl.clientHeight || 180;
      var px = (Math.max(6, Math.min(94, Number(spec.x) || 50)) / 100) * w;
      var py = (Math.max(8, Math.min(90, Number(spec.y) || 50)) / 100) * h;

      // Snap accurately onto matching [data-hit] control when measurable inside the stage
      if (spec.target && sceneEl) {
        var hitEl = sceneEl.querySelector('[data-hit="' + spec.target + '"]');
        if (hitEl) {
          var sRect = stageEl.getBoundingClientRect();
          var hRect = hitEl.getBoundingClientRect();
          if (sRect.width > 0 && hRect.width > 0 && hRect.height > 0) {
            px = (hRect.left - sRect.left) + hRect.width * 0.52;
            py = (hRect.top - sRect.top) + hRect.height * 0.55;
            px = Math.max(12, Math.min(w - 14, px));
            py = Math.max(12, Math.min(h - 14, py));
          }
        }
      }
      return { x: px, y: py, w: w, h: h };
    }

    function applyBeat(spec, stepIdx, fireClick) {
      lastSpec = spec;
      stageEl.setAttribute('data-beat', spec.target || '');
      stageEl.setAttribute('data-step-idx', String(stepIdx));

      // Update active hit highlight
      if (sceneEl) {
        var hits = sceneEl.querySelectorAll('[data-hit]');
        for (var i = 0; i < hits.length; i++) {
          var isMatch = hits[i].getAttribute('data-hit') === spec.target;
          hits[i].classList.toggle('is-hit', isMatch);
        }
      }

      var pt = computePoint(spec);

      if (cursorEl) {
        cursorEl.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0)';
      }

      // Position floating Vietnamese hint pill with smart edge clamping
      if (hintEl) {
        if (spec.hint) {
          hintEl.textContent = spec.hint;
          hintEl.classList.add('is-visible');
          var pillW = Math.min(170, hintEl.offsetWidth || 120);
          var pillH = hintEl.offsetHeight || 22;
          var hx = pt.x + 14;
          if (hx + pillW > pt.w - 8) {
            hx = Math.max(8, pt.x - pillW - 10);
          }
          var hy = pt.y - pillH - 8;
          if (hy < 6) {
            hy = Math.min(pt.h - pillH - 10, pt.y + 18);
          }
          hintEl.style.transform = 'translate3d(' + hx.toFixed(1) + 'px,' + hy.toFixed(1) + 'px,0)';
        } else {
          hintEl.classList.remove('is-visible');
        }
      }

      // Fire tactile click & golden ripple after cursor settles
      if (clickTimer) {
        clearTimeout(clickTimer);
        clickTimer = null;
      }
      if (fireClick && spec.click !== false && !prefersReducedMotion()) {
        clickTimer = setTimeout(function () {
          if (cursorEl) {
            cursorEl.classList.add('is-clicking');
            setTimeout(function () {
              if (cursorEl) cursorEl.classList.remove('is-clicking');
            }, 150);
          }
          if (rippleEl) {
            rippleEl.style.setProperty('--rx', pt.x.toFixed(1) + 'px');
            rippleEl.style.setProperty('--ry', pt.y.toFixed(1) + 'px');
            rippleEl.classList.remove('is-burst');
            void rippleEl.offsetWidth;
            rippleEl.classList.add('is-burst');
          }
        }, 230);
      }
    }

    function setProgress(ratio) {
      if (!progressEl) return;
      var clamped = Math.max(0, Math.min(1, ratio));
      progressEl.style.transform = 'scaleX(' + clamped.toFixed(4) + ')';
    }

    function relayout() {
      if (lastSpec) {
        var idx = Number(stageEl.getAttribute('data-step-idx')) || 0;
        applyBeat(lastSpec, idx, false);
      }
    }

    function destroy() {
      if (clickTimer) {
        clearTimeout(clickTimer);
        clickTimer = null;
      }
    }

    return {
      sceneEl: sceneEl,
      applyBeat: applyBeat,
      setProgress: setProgress,
      relayout: relayout,
      destroy: destroy
    };
  }

  /* -------------------- Shared Playback Lifecycle Helper -------------------- */

  function createPlaybackRuntime(rootEl, onTick, onStateChange) {
    var rafId = null;
    var lastTs = 0;
    var inView = true;
    var tabVisible = !document.hidden;
    var userPaused = false;
    var expanded = true;
    var reduced = prefersReducedMotion();
    var io = null;
    var ro = null;
    var resizeCb = null;

    function shouldRun() {
      return expanded && !userPaused && inView && tabVisible && !reduced;
    }

    function loop(ts) {
      if (!shouldRun()) {
        rafId = null;
        lastTs = 0;
        return;
      }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(100, ts - lastTs);
      lastTs = ts;
      onTick(dt);
      rafId = window.requestAnimationFrame(loop);
    }

    function sync() {
      if (shouldRun()) {
        if (!rafId) {
          lastTs = 0;
          rafId = window.requestAnimationFrame(loop);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        lastTs = 0;
      }
      if (onStateChange) onStateChange({ running: shouldRun(), userPaused: userPaused, reduced: reduced });
    }

    function onVisibility() {
      tabVisible = !document.hidden;
      sync();
    }

    document.addEventListener('visibilitychange', onVisibility);

    if (typeof window.IntersectionObserver === 'function') {
      io = new window.IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        inView = !!entries[0].isIntersecting;
        sync();
      }, { threshold: 0.15 });
      io.observe(rootEl);
    }

    function watchResize(el, cb) {
      resizeCb = cb;
      if (typeof window.ResizeObserver === 'function' && el) {
        ro = new window.ResizeObserver(function () {
          if (resizeCb) resizeCb();
        });
        ro.observe(el);
      }
    }

    function destroy() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
      document.removeEventListener('visibilitychange', onVisibility);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      io = null;
      ro = null;
    }

    return {
      setExpanded: function (v) { expanded = !!v; sync(); },
      setPaused: function (v) { userPaused = !!v; sync(); },
      isPaused: function () { return userPaused; },
      isReduced: function () { return reduced; },
      watchResize: watchResize,
      sync: sync,
      destroy: destroy
    };
  }

  /* -------------------- Cleanup Prior Mount -------------------- */

  function cleanupContainer(containerEl) {
    if (containerEl && typeof containerEl._vqvGuideCleanup === 'function') {
      containerEl._vqvGuideCleanup();
      containerEl._vqvGuideCleanup = null;
    }
  }

  /* -------------------- 1. HOMEPAGE PLAYER: mountHome -------------------- */

  function mountHome(containerEl, opts) {
    if (!containerEl) return null;
    var data = window.VQV_GUIDE_DATA && window.VQV_GUIDE_DATA.home;
    if (!data || !Array.isArray(data.chapters) || !data.chapters.length) return null;

    cleanupContainer(containerEl);

    var storageKey = data.storageKey || 'vqv_guide_home_state';
    var initialExpanded = (opts && typeof opts.expanded === 'boolean')
      ? opts.expanded
      : safeStorageGet(storageKey) === 'open';

    var chapters = data.chapters;
    var chIdx = 0;
    var beatIdx = -1;
    var elapsedMs = 0;
    var stageCtrl = null;
    var runtime = null;

    var root = document.createElement('section');
    root.className = 'vqv-guide vqv-guide--home';
    root.setAttribute('aria-label', data.title || 'Video Hướng dẫn xem nhanh cách dùng mục này');
    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    function renderCollapsed() {
      if (stageCtrl) { stageCtrl.destroy(); stageCtrl = null; }
      if (runtime) runtime.setExpanded(false);
      root.innerHTML =
        '<div class="vqv-guide-bar" role="button" tabindex="0" aria-expanded="false">' +
        '<div class="vqv-guide-bar-left">' +
        '<span class="vqv-guide-bar-icon" aria-hidden="true">🎬</span>' +
        '<span class="vqv-guide-bar-title">' + escHtml(data.shortTitle || data.title) + '</span>' +
        '</div>' +
        '<button type="button" class="vqv-guide-bar-btn">▶ Mở để xem video ▾</button>' +
        '</div>';

      var bar = root.querySelector('.vqv-guide-bar');
      function expandNow() {
        safeStorageSet(storageKey, 'open');
        renderExpanded();
      }
      bar.addEventListener('click', expandNow);
      bar.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          expandNow();
        }
      });
    }

    function renderExpanded() {
      var pillsHtml = '';
      for (var i = 0; i < chapters.length; i++) {
        pillsHtml +=
          '<button type="button" class="vqv-guide-pill" data-ch="' + i + '" aria-pressed="false">' +
          escHtml(chapters[i].pill || ('Bước ' + (i + 1))) +
          '</button>';
      }

      root.innerHTML =
        '<div class="vqv-guide-card">' +
        '<div class="vqv-guide-hd">' +
        '<div class="vqv-guide-hd-title">' +
        '<span class="vqv-guide-hd-badge" aria-hidden="true">🎬</span>' +
        '<span class="vqv-guide-hd-title-text">' + escHtml(data.title) + '</span>' +
        '</div>' +
        '<div class="vqv-guide-hd-actions">' +
        '<button type="button" class="vqv-guide-ctrl vqv-guide-ctrl-icon" data-act="prev" title="Chương trước" aria-label="Chương trước">‹</button>' +
        '<button type="button" class="vqv-guide-ctrl vqv-guide-ctrl-icon" data-act="next" title="Chương sau" aria-label="Chương sau">›</button>' +
        '<button type="button" class="vqv-guide-ctrl" data-act="pause" aria-label="Tạm dừng hoặc tiếp tục">' +
        '<span class="vqv-pause-ico">⏸</span><span class="vqv-guide-ctrl-lbl"> Tạm dừng</span>' +
        '</button>' +
        '<button type="button" class="vqv-guide-ctrl" data-act="replay" title="Xem lại từ đầu" aria-label="Xem lại">' +
        '<span>↻</span><span class="vqv-guide-ctrl-lbl"> Xem lại</span>' +
        '</button>' +
        '<button type="button" class="vqv-guide-ctrl vqv-guide-ctrl-collapse" data-act="collapse" aria-expanded="true">' +
        '<span class="vqv-guide-ctrl-lbl">Thu gọn </span>▴' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="vqv-guide-home-body">' +
        '<div class="vqv-stage" data-scene="" data-beat="" data-step-idx="0">' +
        '<div class="vqv-stage-scene"></div>' +
        '<div class="vqv-stage-overlay">' +
        '<div class="vqv-ripple"></div>' +
        '<div class="vqv-cursor">' + CURSOR_SVG + '</div>' +
        '<div class="vqv-hint-pill"></div>' +
        '</div>' +
        '<div class="vqv-stage-progress-track"><div class="vqv-stage-progress-fill"></div></div>' +
        '</div>' +
        '<div class="vqv-guide-info">' +
        '<div class="vqv-guide-info-top">' +
        '<div class="vqv-guide-meta-row">' +
        '<span class="vqv-guide-step-badge"></span>' +
        '<div class="vqv-guide-beat-dots" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="vqv-guide-chapter-title"></div>' +
        '<div class="vqv-guide-caption"></div>' +
        '<div class="vqv-guide-hint-live"><span class="vqv-guide-hint-dot"></span><span class="vqv-guide-hint-text"></span></div>' +
        '</div>' +
        '<div class="vqv-guide-info-foot">' +
        '<button type="button" class="vqv-guide-try"></button>' +
        '<span class="vqv-guide-status-tag"></span>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="vqv-guide-pills-wrap" role="tablist" aria-label="8 chương hướng dẫn">' + pillsHtml + '</div>' +
        '</div>';

      var stageEl = root.querySelector('.vqv-stage');
      var badgeEl = root.querySelector('.vqv-guide-step-badge');
      var dotsEl = root.querySelector('.vqv-guide-beat-dots');
      var titleEl = root.querySelector('.vqv-guide-chapter-title');
      var captionEl = root.querySelector('.vqv-guide-caption');
      var hintLiveEl = root.querySelector('.vqv-guide-hint-text');
      var tryBtn = root.querySelector('.vqv-guide-try');
      var statusTag = root.querySelector('.vqv-guide-status-tag');
      var pillsWrap = root.querySelector('.vqv-guide-pills-wrap');
      var pauseBtn = root.querySelector('[data-act="pause"]');

      stageCtrl = createStageController(stageEl);

      function scrollPillHorizontally(idx) {
        var pill = pillsWrap && pillsWrap.querySelector('[data-ch="' + idx + '"]');
        if (!pill || !pillsWrap) return;
        // Pure horizontal scrollLeft update — never jumps vertical page scroll
        var targetLeft = pill.offsetLeft - (pillsWrap.clientWidth - pill.offsetWidth) / 2;
        var maxScroll = Math.max(0, pillsWrap.scrollWidth - pillsWrap.clientWidth);
        var clamped = Math.max(0, Math.min(maxScroll, targetLeft));
        try {
          pillsWrap.scrollTo({ left: clamped, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        } catch (e) {
          pillsWrap.scrollLeft = clamped;
        }
      }

      function syncBeatDots(total, current) {
        var html = '';
        for (var d = 0; d < total; d++) {
          var cls = 'vqv-guide-beat-dot' + (d === current ? ' is-active' : (d < current ? ' is-done' : ''));
          html += '<span class="' + cls + '"></span>';
        }
        dotsEl.innerHTML = html;
      }

      function loadChapter(idx, resetProgress) {
        chIdx = ((idx % chapters.length) + chapters.length) % chapters.length;
        var ch = chapters[chIdx];
        if (resetProgress !== false) elapsedMs = 0;
        beatIdx = -1;

        stageEl.setAttribute('data-scene', ch.sceneType || 'form');
        stageCtrl.sceneEl.innerHTML = renderHomeScene(ch.sceneType || 'form');

        badgeEl.textContent = ch.badge || ('Bước ' + (chIdx + 1) + '/' + chapters.length);
        titleEl.textContent = ch.title || '';
        captionEl.textContent = ch.caption || '';
        tryBtn.textContent = ch.tryLabel || 'Thử ngay ↗';

        var pills = pillsWrap.querySelectorAll('.vqv-guide-pill');
        for (var p = 0; p < pills.length; p++) {
          var active = p === chIdx;
          pills[p].classList.toggle('is-active', active);
          pills[p].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
        scrollPillHorizontally(chIdx);

        // Apply initial beat immediately after DOM paint and relayout on next frame
        var beats = Array.isArray(ch.beats) && ch.beats.length ? ch.beats : [{ at: 0, x: 50, y: 50, click: false, target: 'b1', hint: '' }];
        applyBeatIndex(0, beats, true);
        stageCtrl.setProgress(0);
        if (statusTag && runtime) {
          statusTag.textContent = runtime.isReduced()
            ? 'Giảm chuyển động'
            : (runtime.isPaused() ? 'Đã tạm dừng' : ('Chương ' + (chIdx + 1) + '/' + chapters.length));
        }
        window.requestAnimationFrame(function () {
          if (stageCtrl) stageCtrl.relayout();
        });
      }

      function applyBeatIndex(nextBeatIdx, beats, fireClick) {
        if (nextBeatIdx === beatIdx) return;
        beatIdx = nextBeatIdx;
        var beat = beats[beatIdx] || beats[0];
        syncBeatDots(beats.length, beatIdx);
        hintLiveEl.textContent = beat.hint || '';
        stageCtrl.applyBeat(beat, beatIdx, fireClick);
      }

      function onTick(dt) {
        var ch = chapters[chIdx];
        var dur = Number(ch.durationMs) || 6000;
        elapsedMs += dt;
        if (elapsedMs >= dur) {
          loadChapter(chIdx + 1, true);
          return;
        }
        var ratio = elapsedMs / dur;
        stageCtrl.setProgress(ratio);

        var beats = Array.isArray(ch.beats) && ch.beats.length ? ch.beats : [];
        if (beats.length) {
          var targetBeat = 0;
          for (var b = 0; b < beats.length; b++) {
            if (ratio >= (Number(beats[b].at) || 0)) targetBeat = b;
          }
          if (targetBeat !== beatIdx) {
            applyBeatIndex(targetBeat, beats, true);
          }
        }
      }

      function onRuntimeState(st) {
        if (!pauseBtn) return;
        var paused = st.userPaused || st.reduced;
        pauseBtn.innerHTML = paused
          ? '<span class="vqv-pause-ico">▶</span><span class="vqv-guide-ctrl-lbl"> Tiếp tục</span>'
          : '<span class="vqv-pause-ico">⏸</span><span class="vqv-guide-ctrl-lbl"> Tạm dừng</span>';
        if (statusTag) {
          statusTag.textContent = st.reduced
            ? 'Giảm chuyển động'
            : (st.userPaused ? 'Đã tạm dừng' : ('Chương ' + (chIdx + 1) + '/' + chapters.length));
        }
      }

      if (runtime) runtime.destroy();
      runtime = createPlaybackRuntime(root, onTick, onRuntimeState);
      runtime.watchResize(stageEl, function () { if (stageCtrl) stageCtrl.relayout(); });

      // Wire controls
      root.querySelector('[data-act="prev"]').addEventListener('click', function () {
        loadChapter(chIdx - 1, true);
        runtime.sync();
      });
      root.querySelector('[data-act="next"]').addEventListener('click', function () {
        loadChapter(chIdx + 1, true);
        runtime.sync();
      });
      pauseBtn.addEventListener('click', function () {
        runtime.setPaused(!runtime.isPaused());
      });
      root.querySelector('[data-act="replay"]').addEventListener('click', function () {
        runtime.setPaused(false);
        loadChapter(0, true);
      });
      root.querySelector('[data-act="collapse"]').addEventListener('click', function () {
        safeStorageSet(storageKey, 'closed');
        renderCollapsed();
      });
      tryBtn.addEventListener('click', function () {
        var ch = chapters[chIdx];
        if (ch && ch.tryTarget) focusLiveTarget(ch.tryTarget);
      });
      pillsWrap.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.vqv-guide-pill') : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-ch'), 10);
        if (!isNaN(idx)) {
          loadChapter(idx, true);
          runtime.sync();
        }
      });

      loadChapter(chIdx, true);
      runtime.setExpanded(true);
    }

    if (initialExpanded) {
      renderExpanded();
    } else {
      renderCollapsed();
    }

    containerEl._vqvGuideCleanup = function () {
      if (stageCtrl) stageCtrl.destroy();
      if (runtime) runtime.destroy();
    };

    return {
      expand: function () { safeStorageSet(storageKey, 'open'); renderExpanded(); },
      collapse: function () { safeStorageSet(storageKey, 'closed'); renderCollapsed(); },
      destroy: containerEl._vqvGuideCleanup
    };
  }

  /* -------------------- 2. SUBPAGE MINI-GUIDE PLAYER: mountSection -------------------- */

  function mountSection(containerEl, slug, opts) {
    if (!containerEl || !slug) return null;
    var sections = window.VQV_GUIDE_DATA && window.VQV_GUIDE_DATA.sections;
    var sec = sections && sections[slug];
    if (!sec || !Array.isArray(sec.steps) || !sec.steps.length) return null;

    cleanupContainer(containerEl);

    var storageKey = 'vqv_guide_sec_' + slug;
    var initialExpanded = (opts && typeof opts.expanded === 'boolean')
      ? opts.expanded
      : safeStorageGet(storageKey) === 'open';

    var steps = sec.steps;
    var stepIdx = 0;
    var stepElapsed = 0;
    var stageCtrl = null;
    var runtime = null;

    var root = document.createElement('section');
    root.className = 'vqv-guide vqv-guide--section';
    root.setAttribute('aria-label', sec.title || sec.barTitle || 'Video Hướng dẫn xem nhanh cách dùng mục này');
    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    function renderCollapsed() {
      if (stageCtrl) { stageCtrl.destroy(); stageCtrl = null; }
      if (runtime) runtime.setExpanded(false);
      root.innerHTML =
        '<div class="vqv-guide-bar" role="button" tabindex="0" aria-expanded="false">' +
        '<div class="vqv-guide-bar-left">' +
        '<span class="vqv-guide-bar-icon" aria-hidden="true">💡</span>' +
        '<span class="vqv-guide-bar-title">' + escHtml(sec.barTitle || sec.title) + '</span>' +
        '</div>' +
        '<button type="button" class="vqv-guide-bar-btn">▶ Mở để xem video ▾</button>' +
        '</div>';

      var bar = root.querySelector('.vqv-guide-bar');
      function expandNow() {
        safeStorageSet(storageKey, 'open');
        renderExpanded();
      }
      bar.addEventListener('click', expandNow);
      bar.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          expandNow();
        }
      });
    }

    function renderExpanded() {
      var rowsHtml = '';
      for (var i = 0; i < steps.length; i++) {
        rowsHtml +=
          '<button type="button" class="vqv-guide-step-row" data-step-row="' + i + '" aria-pressed="false">' +
          '<span class="vqv-guide-step-num">' + (i + 1) + '</span>' +
          '<span class="vqv-guide-step-text">' + escHtml(steps[i].label || '') + '</span>' +
          '</button>';
      }

      root.innerHTML =
        '<div class="vqv-guide-card">' +
        '<div class="vqv-guide-hd">' +
        '<div class="vqv-guide-hd-title">' +
        '<span class="vqv-guide-hd-badge" aria-hidden="true">💡</span>' +
        '<span class="vqv-guide-hd-title-text">' + escHtml(sec.title || sec.barTitle) + '</span>' +
        '</div>' +
        '<div class="vqv-guide-hd-actions">' +
        '<button type="button" class="vqv-guide-ctrl" data-act="pause" aria-label="Tạm dừng hoặc tiếp tục">' +
        '<span>⏸</span><span class="vqv-guide-ctrl-lbl"> Tạm dừng</span>' +
        '</button>' +
        '<button type="button" class="vqv-guide-ctrl" data-act="replay" title="Xem lại từ bước 1" aria-label="Xem lại">' +
        '<span>↻</span><span class="vqv-guide-ctrl-lbl"> Xem lại</span>' +
        '</button>' +
        '<button type="button" class="vqv-guide-ctrl vqv-guide-ctrl-collapse" data-act="collapse" aria-expanded="true">' +
        '<span class="vqv-guide-ctrl-lbl">Thu gọn </span>▴' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="vqv-guide-sec-body">' +
        '<div class="vqv-stage" data-scene="' + escHtml(sec.sceneType || '') + '" data-beat="" data-step-idx="0">' +
        '<div class="vqv-stage-scene">' + renderSectionScene(sec.sceneType, sec.mockLabels) + '</div>' +
        '<div class="vqv-stage-overlay">' +
        '<div class="vqv-ripple"></div>' +
        '<div class="vqv-cursor">' + CURSOR_SVG + '</div>' +
        '<div class="vqv-hint-pill"></div>' +
        '</div>' +
        '<div class="vqv-stage-progress-track"><div class="vqv-stage-progress-fill"></div></div>' +
        '</div>' +
        '<div class="vqv-guide-steps-list" role="list">' + rowsHtml + '</div>' +
        '</div>' +
        '</div>';

      var stageEl = root.querySelector('.vqv-stage');
      var listEl = root.querySelector('.vqv-guide-steps-list');
      var pauseBtn = root.querySelector('[data-act="pause"]');

      stageCtrl = createStageController(stageEl);

      function activateStep(idx, fireClick) {
        stepIdx = ((idx % steps.length) + steps.length) % steps.length;
        stepElapsed = 0;

        var rows = listEl.querySelectorAll('.vqv-guide-step-row');
        for (var r = 0; r < rows.length; r++) {
          var isOn = r === stepIdx;
          rows[r].classList.toggle('is-active', isOn);
          rows[r].setAttribute('aria-pressed', isOn ? 'true' : 'false');
        }

        var st = steps[stepIdx];
        stageCtrl.applyBeat({
          x: st.x,
          y: st.y,
          target: st.target || ('s' + (stepIdx + 1)),
          hint: st.hint || '',
          click: true
        }, stepIdx, fireClick);

        stageCtrl.setProgress(stepIdx / steps.length);
      }

      function onTick(dt) {
        stepElapsed += dt;
        var totalMs = steps.length * SECTION_STEP_MS;
        if (stepElapsed >= SECTION_STEP_MS) {
          activateStep(stepIdx + 1, true);
          return;
        }
        stageCtrl.setProgress((stepIdx * SECTION_STEP_MS + stepElapsed) / totalMs);
      }

      function onRuntimeState(st) {
        if (!pauseBtn) return;
        var paused = st.userPaused || st.reduced;
        pauseBtn.innerHTML = paused
          ? '<span>▶</span><span class="vqv-guide-ctrl-lbl"> Tiếp tục</span>'
          : '<span>⏸</span><span class="vqv-guide-ctrl-lbl"> Tạm dừng</span>';
      }

      if (runtime) runtime.destroy();
      runtime = createPlaybackRuntime(root, onTick, onRuntimeState);
      runtime.watchResize(stageEl, function () { if (stageCtrl) stageCtrl.relayout(); });

      pauseBtn.addEventListener('click', function () {
        runtime.setPaused(!runtime.isPaused());
      });
      root.querySelector('[data-act="replay"]').addEventListener('click', function () {
        runtime.setPaused(false);
        activateStep(0, true);
      });
      root.querySelector('[data-act="collapse"]').addEventListener('click', function () {
        safeStorageSet(storageKey, 'closed');
        renderCollapsed();
      });
      listEl.addEventListener('click', function (e) {
        var row = e.target && e.target.closest ? e.target.closest('.vqv-guide-step-row') : null;
        if (!row) return;
        var idx = parseInt(row.getAttribute('data-step-row'), 10);
        if (!isNaN(idx)) {
          activateStep(idx, true);
        }
      });

      activateStep(0, true);
      window.requestAnimationFrame(function () {
        if (stageCtrl) stageCtrl.relayout();
      });
      runtime.setExpanded(true);
    }

    if (initialExpanded) {
      renderExpanded();
    } else {
      renderCollapsed();
    }

    containerEl._vqvGuideCleanup = function () {
      if (stageCtrl) stageCtrl.destroy();
      if (runtime) runtime.destroy();
    };

    return {
      expand: function () { safeStorageSet(storageKey, 'open'); renderExpanded(); },
      collapse: function () { safeStorageSet(storageKey, 'closed'); renderCollapsed(); },
      destroy: containerEl._vqvGuideCleanup
    };
  }

  window.VQV_GUIDE_PLAYER = {
    version: PLAYER_VERSION,
    mountHome: mountHome,
    mountSection: mountSection
  };
})();
