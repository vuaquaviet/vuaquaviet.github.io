/**
 * TỬ VI ĐỜI SỐNG - SHARED MODULE (vqv_shared.js)
 * Milestone 1: Design System & Universal Nav/Copy Engine
 * - Universal Dual Navigation Menu (#vqv-nav-top, #vqv-nav-bottom)
 * - Dual Copy Buttons (#btn-copy-reading-top, #btn-copy-reading-bottom)
 * - Clean Plain-Text Extraction & Clipboard API with Fallback
 * - Feedback Toast Notification ("Đã sao chép nội dung bài luận!")
 * - Cross-Page Profile State Persistence (vqv_tuvi_profile in localStorage)
 */

(function () {
  'use strict';

  // 0. CROSS-ORIGIN API BRIDGE & PROTECTED MEDIA RESOLVER
  // Enables https://vuaquaviet.github.io & https://vuaquaviet.netlify.app (plus local E2E via __VQV_CROSS_API_BASE)
  // to call https://vuaquaviet.com/api/* seamlessly using Authorization: Bearer <token>,
  // while leaving same-origin (vuaquaviet.com / localhost / 127.0.0.1) 100% untouched on HttpOnly cookies.
  const VQV_BEARER_STORAGE_KEY = 'vqv_auth_bearer';
  const VQV_DEFAULT_CROSS_API_BASE = 'https://vuaquaviet.com';
  const mediaBlobUrlCache = new Map();
  const mediaInflightMap = new Map();
  let mediaCacheEpoch = 0;

  function isCrossOriginHost() {
    if (typeof window === 'undefined') return false;
    if (typeof window.__VQV_CROSS_API_BASE === 'string' && window.__VQV_CROSS_API_BASE.trim()) {
      return true;
    }
    const host =
      window.location && window.location.hostname
        ? String(window.location.hostname).toLowerCase()
        : '';
    return host === 'vuaquaviet.github.io' || host === 'vuaquaviet.netlify.app';
  }

  function getCrossApiBase() {
    if (!isCrossOriginHost()) return '';
    const custom =
      typeof window !== 'undefined' && typeof window.__VQV_CROSS_API_BASE === 'string'
        ? window.__VQV_CROSS_API_BASE.trim().replace(/\/+$/, '')
        : '';
    return custom || VQV_DEFAULT_CROSS_API_BASE;
  }

  function readBearerToken() {
    try {
      return (typeof localStorage !== 'undefined' && localStorage.getItem(VQV_BEARER_STORAGE_KEY)) || '';
    } catch (e) {
      return '';
    }
  }

  function saveBearerToken(token) {
    if (!token || typeof token !== 'string') return;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(VQV_BEARER_STORAGE_KEY, token);
      }
    } catch (e) {}
  }

  function clearBearerToken() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(VQV_BEARER_STORAGE_KEY);
      }
    } catch (e) {}
  }

  function extractApiPathAndQuery(rawInput) {
    let rawUrl = '';
    if (typeof rawInput === 'string') {
      rawUrl = rawInput;
    } else if (rawInput && typeof rawInput === 'object' && typeof rawInput.url === 'string') {
      rawUrl = rawInput.url;
    }
    if (!rawUrl) return null;
    if (rawUrl.indexOf('/api/') === 0 || rawUrl === '/api') {
      return rawUrl;
    }
    if (/^https?:\/\//i.test(rawUrl) && typeof URL === 'function') {
      try {
        const parsed = new URL(rawUrl);
        const curOrigin =
          typeof window !== 'undefined' && window.location && window.location.origin
            ? window.location.origin
            : '';
        const apiBase = getCrossApiBase();
        if (
          (curOrigin && parsed.origin === curOrigin) ||
          (apiBase && parsed.origin === apiBase)
        ) {
          if (parsed.pathname.indexOf('/api/') === 0 || parsed.pathname === '/api') {
            return parsed.pathname + parsed.search;
          }
        }
      } catch (e) {}
    }
    return null;
  }

  function toApiUrl(rawUrl) {
    const pq = extractApiPathAndQuery(rawUrl);
    if (!pq || !isCrossOriginHost()) return rawUrl;
    return getCrossApiBase() + pq;
  }

  function revokeAllMediaUrls() {
    mediaCacheEpoch += 1;
    mediaInflightMap.clear();
    mediaBlobUrlCache.forEach(function (objUrl) {
      try {
        if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
          URL.revokeObjectURL(objUrl);
        }
      } catch (e) {}
    });
    mediaBlobUrlCache.clear();
  }

  function resolveMediaUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return Promise.resolve('');
    const pq = extractApiPathAndQuery(rawUrl);
    if (!isCrossOriginHost() || !pq) return Promise.resolve(rawUrl);

    if (mediaBlobUrlCache.has(pq)) {
      return Promise.resolve(mediaBlobUrlCache.get(pq));
    }
    if (mediaInflightMap.has(pq)) {
      return mediaInflightMap.get(pq);
    }

    const startEpoch = mediaCacheEpoch;
    const p = window
      .fetch(pq, { method: 'GET', cache: 'no-store' })
      .then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.blob();
      })
      .then(function (blob) {
        const objUrl = URL.createObjectURL(blob);
        if (startEpoch !== mediaCacheEpoch) {
          try { URL.revokeObjectURL(objUrl); } catch (e) {}
          return '';
        }
        mediaBlobUrlCache.set(pq, objUrl);
        return objUrl;
      })
      .finally(function () {
        mediaInflightMap.delete(pq);
      });

    mediaInflightMap.set(pq, p);
    return p;
  }

  if (typeof window !== 'undefined' && typeof window.fetch === 'function' && !window.fetch._vqvCrossBridgeWrapped) {
    const origFetch = window.fetch;
    const bridgedFetch = async function (input, init) {
      if (!isCrossOriginHost()) {
        return origFetch.apply(this, arguments);
      }
      const pq = extractApiPathAndQuery(input);
      if (!pq) {
        return origFetch.apply(this, arguments);
      }

      const targetUrl = getCrossApiBase() + pq;
      const apiPath = pq.split('?')[0];
      const isReqObj = typeof Request === 'function' && input instanceof Request;
      const baseHeaders = (init && init.headers) || (isReqObj ? input.headers : undefined) || {};
      const headers = new Headers(baseHeaders);
      const bearer = readBearerToken();
      if (bearer && !headers.has('Authorization')) {
        headers.set('Authorization', 'Bearer ' + bearer);
      }

      const nextInit = Object.assign(
        {},
        isReqObj
          ? {
              method: input.method,
              signal: input.signal,
            }
          : {},
        init || {},
        {
          credentials: 'omit',
          headers: headers,
        }
      );

      const resp = await origFetch.call(window, targetUrl, nextInit);

      if (apiPath === '/api/auth/logout' || resp.status === 401) {
        clearBearerToken();
        revokeAllMediaUrls();
        return resp;
      }

      if (apiPath === '/api/auth/verify' || apiPath === '/api/auth/session') {
        try {
          const snap = await resp.clone().json();
          if (apiPath === '/api/auth/verify' && snap && snap.ok && typeof snap.authToken === 'string' && snap.authToken) {
            saveBearerToken(snap.authToken);
          } else if (apiPath === '/api/auth/session' && snap && snap.authenticated === false) {
            clearBearerToken();
            revokeAllMediaUrls();
          }
        } catch (e) {}
      }

      return resp;
    };
    bridgedFetch._vqvCrossBridgeWrapped = true;
    window.fetch = bridgedFetch;
  }

  if (typeof window !== 'undefined') {
    window.VQV_API = {
      isCrossOrigin: isCrossOriginHost,
      getApiBase: getCrossApiBase,
      toApiUrl: toApiUrl,
      resolveMediaUrl: resolveMediaUrl,
      revokeAllMediaUrls: revokeAllMediaUrls,
      readBearerToken: readBearerToken,
      saveBearerToken: saveBearerToken,
      clearBearerToken: clearBearerToken,
    };
  }

  // 1. REGISTRY OF THE ASTROLOGICAL SCHOOLS / READING MODULES (R5: includes xem-48-su-viec)
  const SCHOOLS = [
    { key: 'nam-phai-moi', title: 'Nam Phái Mới', file: 'tu-vi-nam-phai', panelId: 'tv-namphai-moi-panel', order: 0 },
    { key: 'tong-luan', title: 'Tổng Luận', file: 'tong-luan', panelId: 'tv-luanvan', order: 1 },
    { key: 'kham-thien', title: 'Khâm Thiên Tứ Hóa', file: 'tu-vi-kham-thien-tu-hoa', panelId: 'tv-khamthien-panel', order: 2 },
    { key: 'ung-dung', title: 'Tử Vi Ứng Dụng', file: 'tu-vi-ung-dung', panelId: 'tv-tvud-panel', order: 3 },
    { key: 'luong-phai', title: 'Phi Tinh Lương Phái', file: 'tu-vi-phi-tinh-luong-phai', panelId: 'tv-luong-panel', order: 4 },
    { key: 'nam-phai', title: 'Tử Vi Nam Phái', file: 'tu-vi-nam-phai', panelId: 'tkt-lg', order: 5 },
    { key: 'cu-tu', title: 'Nam Bắc Phái Kết Hợp', file: 'tu-vi-mien-phi', panelId: 'tv-luan', order: 6 },
    { key: 'hien-dai', title: 'Tử Vi Hiện Đại', file: 'tu-vi-hien-dai', panelId: 'tv-tvhd-panel', order: 7 },
    { key: 'phu-tu-vi', title: 'Phú Tử Vi', file: 'phu-tu-vi', panelId: 'tv-phu', order: 8 },
    { key: 'tien-doan', title: 'Tiên Đoán Đến Từng Giờ', file: 'tien-doan-chi-tiet', panelId: 'tdct-wrap', order: 9 },
    { key: 'xem-48-su-viec', title: 'Xem 48 Sự Việc', file: 'xem-48-su-viec', panelId: 'm48-wrap', order: 10 }
  ];

  // Helper to determine target URL (supports both static clean URLs and local file:/// / .html preview)
  function getSchoolHref(school) {
    const isHtml = window.location.protocol === 'file:' || window.location.pathname.endsWith('.html');
    return isHtml ? (school.file + '.html') : ('/' + school.file);
  }

  // Detect current school based on current URL
  function detectCurrentSchool() {
    const path = window.location.pathname.toLowerCase();
    for (let i = 0; i < SCHOOLS.length; i++) {
      if (path.indexOf(SCHOOLS[i].file.toLowerCase()) !== -1) {
        return SCHOOLS[i];
      }
    }
    return SCHOOLS[0]; // Default to Tổng Luận
  }

  let activeSchool = detectCurrentSchool();
  function isTongLuanContext() {
    const p = (window.location && window.location.pathname ? window.location.pathname.toLowerCase() : '');
    return p.indexOf('tong-luan') !== -1 ||
           p === '/' ||
           p.endsWith('/index.html') ||
           p.endsWith('index.html') ||
           p === '' ||
           !!(document.getElementById('acc-root') || document.getElementById('tv-luanvan'));
  }
  let isTongLuanPage = isTongLuanContext();

  // 1B. PA5 SUBPAGE HEADER & THEME UNIFICATION
  const PA5_LOGO_URL = 'https://media.loveitopcdn.com/2128/163425-logo-tu-vi.png';
  // Thanh điều hướng chính dùng chung (Desktop + Mobile drawer); thay Lập Lá Số bằng Tra Lá Số Sai Giờ, giữ Lưu Trữ sau Học Tử Vi Miễn Phí
  const PA5_CONCISE_LINKS = [
    { path: '/', label: 'Trang Chủ', matchExact: true },
    { path: '/gioi-thieu', label: 'Giới Thiệu' },
    { path: '/kiem-tra-la-so', label: 'Tra Lá Số Sai Giờ' },
    { path: '/xem-que', label: 'Xem Quẻ' },
    { path: '/xem-ngay-tot', label: 'Lịch Ngày Tốt' },
    { path: '/tu-dien-tu-vi', label: 'Từ Điển Tử Vi', matchPrefix: true },
    { path: '/hoc-tu-vi', label: 'Học Tử Vi Miễn Phí', matchPrefix: true },
    { path: '/tong-luan', label: 'Lưu Trữ' }
  ];
  // Danh sách mục con bên trong dropdown Menu Đầy Đủ (18 mục: Tử Vi Hiện Đại ngay sau Tử Vi Cụ Từ; Tiên Đoán Đến Từng Giờ ngay sau Blog/Bài Viết Hay; Độ Số 12 Cung ngay sau Độ Số Tài Chính (BĐS))
  const PA5_LEGACY_17_LINKS = [
    { path: '/tu-vi-phi-tinh-luong-phai', label: 'Phi Tinh Lương Phái' },
    { path: '/tu-vi-kham-thien-tu-hoa', label: 'Khâm Thiên Tứ Hóa' },
    { path: '/tu-vi-ung-dung', label: 'Tử Vi Ứng Dụng' },
    { path: '/tu-vi-nam-phai', label: 'Tử Vi Nam Phái' },
    { path: '/tu-vi-mien-phi', label: 'Tử Vi Cụ Từ' },
    { path: '/tu-vi-hien-dai', label: 'Tử Vi Hiện Đại' },
    { path: '/xem-48-su-viec', label: '48 Sự Việc' },
    { path: '/huu-duyen', label: 'Hữu Duyên Giao Lưu' },
    { path: '/phu-tu-vi', label: 'Phú Tử Vi' },
    { path: '/lap-la-so-tu-vi', label: 'Lập Lá Số Tử Vi' },
    { path: '/blog', label: 'Blog/Bài Viết Hay', matchPrefix: true },
    { path: '/tien-doan-chi-tiet', label: 'Tiên Đoán Đến Từng Giờ' },
    { path: '/bi-kip-tu-vi', label: 'Nội Công Nam Bắc Phái' },
    { path: '/kien-thuc-mat-truyen', label: 'Nội Công Tử Vi' },
    { path: '/noi-truyen', label: 'Nội Truyền' },
    { path: '/do-so-la-so', label: 'Độ Số Của Lá Số' },
    { path: '/do-so-tai-chinh', label: 'Độ Số Tài Chính (BĐS)' },
    { path: '/do-so-12-cung', label: 'Độ Số 12 Cung' }
  ];

  // Danh sách mặc định các mục Menu có đặt mật khẩu (sẽ được đồng bộ động qua /api/public/menu-acl khi online)
  const PA5_DEFAULT_PASS_LOCKED_PATHS = [
    '/bi-kip-tu-vi',
    '/kien-thuc-mat-truyen',
    '/noi-truyen',
    '/do-so-la-so',
    '/do-so-tai-chinh',
    '/do-so-12-cung'
  ];
  let pa5LockedPathsSet = new Set(PA5_DEFAULT_PASS_LOCKED_PATHS);
  let pa5PartialPathsSet = new Set();

  // Link Nhóm Hữu Duyên mặc định & cơ chế đồng bộ 4 vị trí trên DOM (ưu tiên server /api/public/menu-acl)
  const DEFAULT_GROUP_LINK_URL = 'https://zalo.me/g/cmjdtd074';
  const GROUP_LINK_STORAGE_KEY = 'vqv_group_link_url';

  function sanitizeGroupLinkUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.length > 500) return '';
    if (/[\s<>"'`]/.test(trimmed)) return '';
    if (!/^https?:\/\/.+/i.test(trimmed)) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
      return trimmed;
    } catch (e) {
      return '';
    }
  }

  function readCachedGroupLinkUrl() {
    try {
      if (typeof localStorage === 'undefined') return '';
      return sanitizeGroupLinkUrl(localStorage.getItem(GROUP_LINK_STORAGE_KEY) || '');
    } catch (e) {
      return '';
    }
  }

  let activeGroupLinkUrl = readCachedGroupLinkUrl() || DEFAULT_GROUP_LINK_URL;

  function getGroupLink() {
    return activeGroupLinkUrl || DEFAULT_GROUP_LINK_URL;
  }

  // Gắn CSS chuẩn cho mọi link Nhóm Hữu Duyên toàn web: xanh Blue, bôi đậm, in nghiêng, gạch chân
  function ensureGroupLinkStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('vqv-group-link-style')) return;
    const style = document.createElement('style');
    style.id = 'vqv-group-link-style';
    style.textContent =
      'html body a[data-vqv-group-link="1"][data-vqv-group-link="1"],' +
      'html body.vqv-pa5-subpage .tv-seo a[data-vqv-group-link="1"],' +
      'html body #footer .tv-fb a[data-vqv-group-link="1"],' +
      'html body .tv-foot4 .tv-fb a[data-vqv-group-link="1"],' +
      'html body .vqv-cta-btns a[data-vqv-group-link="1"],' +
      'html body a[href*="zalo.me/g/cmjdtd074"]{' +
      'color:#1D4ED8 !important;font-weight:700 !important;font-style:italic !important;text-decoration:underline !important;text-underline-offset:3px;' +
      '}' +
      'html body a[data-vqv-group-link="1"][data-vqv-group-link="1"]:hover,' +
      'html body.vqv-pa5-subpage .tv-seo a[data-vqv-group-link="1"]:hover,' +
      'html body #footer .tv-fb a[data-vqv-group-link="1"]:hover,' +
      'html body .tv-foot4 .tv-fb a[data-vqv-group-link="1"]:hover,' +
      'html body .vqv-cta-btns a[data-vqv-group-link="1"]:hover,' +
      'html body a[href*="zalo.me/g/cmjdtd074"]:hover{' +
      'color:#1E40AF !important;' +
      '}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) body a[data-vqv-group-link="1"][data-vqv-group-link="1"]:not(.vqv-cta-secondary),' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) body.vqv-pa5-subpage .tv-seo a[data-vqv-group-link="1"],' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) body #footer .tv-fb a[data-vqv-group-link="1"],' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) body .tv-foot4 .tv-fb a[data-vqv-group-link="1"],' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) body a[href*="zalo.me/g/cmjdtd074"]:not(.vqv-cta-secondary),' +
      'body:is(.dark,[data-theme="dark"],.dark-mode) a[data-vqv-group-link="1"][data-vqv-group-link="1"]:not(.vqv-cta-secondary),' +
      'body:is(.dark,[data-theme="dark"],.dark-mode).vqv-pa5-subpage .tv-seo a[data-vqv-group-link="1"],' +
      'body:is(.dark,[data-theme="dark"],.dark-mode) #footer .tv-fb a[data-vqv-group-link="1"],' +
      'body:is(.dark,[data-theme="dark"],.dark-mode) .tv-foot4 .tv-fb a[data-vqv-group-link="1"],' +
      'body:is(.dark,[data-theme="dark"],.dark-mode) a[href*="zalo.me/g/cmjdtd074"]:not(.vqv-cta-secondary){' +
      'color:#60A5FA !important;' +
      '}';
    document.head.appendChild(style);
  }

  // Đồng bộ đồng thời cả 4 vị trí Link Nhóm Hữu Duyên trên DOM (mục 4 /gioi-thieu, nút CTA /gioi-thieu, /huu-duyen, và #footer)
  function applyGroupLink(url, opts) {
    const options = opts && typeof opts === 'object' ? opts : {};
    let nextUrl = '';
    if (typeof url === 'string' && url.trim()) {
      const sanitized = sanitizeGroupLinkUrl(url);
      if (sanitized) {
        nextUrl = sanitized;
      } else {
        // Chống XSS: từ chối URL không hợp lệ, giữ nguyên URL an toàn hiện có
        nextUrl = activeGroupLinkUrl || DEFAULT_GROUP_LINK_URL;
      }
    } else if (options.useDefault) {
      nextUrl = DEFAULT_GROUP_LINK_URL;
    } else {
      nextUrl = activeGroupLinkUrl || DEFAULT_GROUP_LINK_URL;
    }

    activeGroupLinkUrl = nextUrl;

    if (options.persistCache !== false && typeof url === 'string' && sanitizeGroupLinkUrl(url)) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(GROUP_LINK_STORAGE_KEY, activeGroupLinkUrl);
        }
      } catch (e) {}
    }

    if (typeof document === 'undefined') return activeGroupLinkUrl;
    ensureGroupLinkStyles();

    // Cột Chuyên Mục ở chân trang (#footer .tv-flist) giữ liên kết nội bộ /huu-duyen với nhãn "Hữu Duyên Giao Lưu" màu xanh lá như các mục lân cận
    document
      .querySelectorAll('#footer .tv-flist a[href*="huu-duyen"], #footer .tv-flist a[data-vqv-group-link], #footer .tv-flist a[href*="zalo.me/g/"]')
      .forEach((a) => {
        if (!a) return;
        a.setAttribute('href', '/huu-duyen');
        a.removeAttribute('data-vqv-group-link');
        a.removeAttribute('target');
        a.removeAttribute('rel');
        a.textContent = 'Hữu Duyên Giao Lưu';
      });

    // Vị trí 1, 2, 4 (/huu-duyen) & #footer .tv-fb: mọi <a data-vqv-group-link> hoặc link Zalo nhóm (trừ .tv-flist)
    document.querySelectorAll('a[data-vqv-group-link], a[href*="zalo.me/g/"]').forEach((a) => {
      if (!a || (a.closest && a.closest('#footer .tv-flist, .tv-foot4 .tv-flist'))) return;
      a.setAttribute('data-vqv-group-link', '1');
      a.setAttribute('href', activeGroupLinkUrl);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    });

    // Vị trí 3: trong #footer .tv-fb thẻ <p> chứa "Liên Hệ:"
    document.querySelectorAll('#footer .tv-fb p').forEach((p) => {
      if (!p) return;
      const txt = p.textContent || '';
      if (txt.indexOf('Liên Hệ:') === -1 && txt.indexOf('Liên hệ:') === -1) return;
      let linkEl = p.querySelector('a[data-vqv-group-link], a[href*="huu-duyen"], a[href*="zalo.me/g/"]');
      if (!linkEl) {
        const iconEl = p.querySelector('i');
        const iconClone = iconEl ? iconEl.cloneNode(true) : null;
        p.textContent = '';
        if (iconClone) {
          p.appendChild(iconClone);
          p.appendChild(document.createTextNode(' '));
        }
        const b = document.createElement('b');
        b.textContent = 'Liên Hệ:';
        p.appendChild(b);
        p.appendChild(document.createTextNode(' '));
        linkEl = document.createElement('a');
        p.appendChild(linkEl);
      }
      linkEl.setAttribute('href', activeGroupLinkUrl);
      linkEl.setAttribute('target', '_blank');
      linkEl.setAttribute('rel', 'noopener noreferrer');
      linkEl.setAttribute('data-vqv-group-link', '1');
      linkEl.textContent = 'Hữu Duyên Tham Gia Nhóm Zalo';
    });

    return activeGroupLinkUrl;
  }

  // Normalize URL pathname so both clean URLs (/gioi-thieu) and static .html (/gioi-thieu.html) match cleanly
  function normalizeNavPath(rawPath) {
    let p = (rawPath || '/').toLowerCase().split('?')[0].split('#')[0];
    p = p.replace(/^(?:\.\.\/)+/, '/');
    p = p.replace(/\/index\.html$/, '').replace(/\.html$/, '');
    if (!p || p === '/index') return '/';
    if (p.charAt(0) !== '/') p = '/' + p;
    return p.replace(/\/+$/, '') || '/';
  }

  // Đánh dấu CSS `.pa5-menu-pass-locked` lên mọi mục menu (thanh trên & Menu Đầy Đủ) đang khóa 0% hoặc mở một phần (<100%)
  function markPassLockedMenuLinks() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('#pa5-nav-links a[href], #pa5-fullmenu-dropdown a[href], .vqv-nav-item[href]').forEach((a) => {
      const rawHref = a.getAttribute('href') || '';
      if (!rawHref || rawHref.charAt(0) === '#' || /^https?:\/\//i.test(rawHref)) return;
      const norm = normalizeNavPath(rawHref);
      const isFullLocked = pa5LockedPathsSet.has(norm);
      const isPartialLocked = pa5PartialPathsSet.has(norm);
      a.classList.toggle('pa5-menu-pass-locked', isFullLocked || isPartialLocked);
      a.classList.toggle('pa5-menu-pass-partial', isPartialLocked && !isFullLocked);
    });
  }

  // Đồng bộ danh sách menu đặt pass (cả 0% và 1-99%) từ Worker ACL (non-sensitive public route)
  function syncPassLockedMenuPaths() {
    markPassLockedMenuLinks();
    if (typeof window === 'undefined' || !window.location || window.location.protocol === 'file:' || typeof fetch !== 'function') {
      return;
    }
    if (window.__VQV_MENU_ACL_PROMISE__) return;
    window.__VQV_MENU_ACL_PROMISE__ = fetch('/api/public/menu-acl', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store'
    })
      .then((resp) => (resp && resp.ok ? resp.json() : null))
      .then((data) => {
        if (!data) return;
        const nextFull = Array.isArray(data.lockedPaths)
          ? data.lockedPaths.map(normalizeNavPath)
          : [];
        const nextPartial = Array.isArray(data.partialPaths)
          ? data.partialPaths.map(normalizeNavPath)
          : [];
        if (Array.isArray(data.lockedPaths) || Array.isArray(data.partialPaths)) {
          pa5LockedPathsSet = new Set(nextFull);
          pa5PartialPathsSet = new Set(nextPartial);
          markPassLockedMenuLinks();
        }
        // Luôn ưu tiên groupLinkUrl từ server (nguồn chuẩn) khi /api/public/menu-acl phản hồi
        if (Object.prototype.hasOwnProperty.call(data, 'groupLinkUrl')) {
          const serverGroupUrl = sanitizeGroupLinkUrl(data.groupLinkUrl) || DEFAULT_GROUP_LINK_URL;
          applyGroupLink(serverGroupUrl, { persistCache: true });
        }
      })
      .catch(() => {});
  }

  // Resolve href cleanly for both clean-URL production and static .html / file:// preview
  function resolveSubpageHref(cleanPath) {
    const loc = window.location || {};
    const path = (loc.pathname || '').toLowerCase();
    const isHtmlPreview = loc.protocol === 'file:' || path.endsWith('.html');
    if (!isHtmlPreview) return cleanPath;

    let prefix = '/';
    if (loc.protocol === 'file:') {
      const idx = path.lastIndexOf('/vuaquaviet/');
      if (idx !== -1) {
        const sub = path.slice(idx + '/vuaquaviet/'.length);
        const depth = Math.max(0, sub.split('/').length - 1);
        prefix = depth > 0 ? '../'.repeat(depth) : '';
      } else {
        prefix = '';
      }
    }
    if (cleanPath === '/') return prefix + 'index.html';
    return prefix + cleanPath.replace(/^\//, '') + '.html';
  }

  function isNavPathActive(item, currentNormPath) {
    const targetNorm = normalizeNavPath(item.path);
    if (item.matchExact || targetNorm === '/') {
      return currentNormPath === targetNorm;
    }
    if (currentNormPath === targetNorm) return true;
    if (item.matchPrefix && currentNormPath.indexOf(targetNorm + '/') === 0) return true;
    return false;
  }

  // Kích hoạt đồng bộ cơ chế hover-bridge (độ trễ đóng 200ms), click/tap mobile và bàn phím cho Menu Đầy Đủ trên mọi trang
  function wirePa5FullMenuInteractive() {
    const fullBtn = document.getElementById('pa5-fullmenu-btn');
    const fullDropdown = document.getElementById('pa5-fullmenu-dropdown');
    const fullItem = fullBtn ? fullBtn.closest('.pa5-fullmenu-item') : null;
    const mobBtn = document.getElementById('pa5-mobile-menu-btn');
    const navLinks = document.getElementById('pa5-nav-links');

    if (!fullBtn || !fullDropdown) return;
    if (fullBtn._pa5_wired && fullBtn._pa5_hover_wired && (!mobBtn || mobBtn._pa5_wired)) {
      return;
    }

    const HOVER_CLOSE_DELAY_MS = 200;
    let hoverCloseTimer = null;
    let lastTouchTs = 0;
    let clickPinned = false;

    const cancelHoverClose = function () {
      if (hoverCloseTimer) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
    };

    const isDesktopHoverAllowed = function () {
      if (Date.now() - lastTouchTs < 600) return false;
      if (window.innerWidth <= 1120) return false;
      if (window.matchMedia) {
        try {
          if (window.matchMedia('(hover: none)').matches && !window.matchMedia('(pointer: fine)').matches) {
            return false;
          }
        } catch (e) {}
      }
      return true;
    };

    const openFullMenu = function (fromClick) {
      cancelHoverClose();
      if (fromClick) clickPinned = true;
      if (fullItem) {
        fullItem.classList.add('is-open');
        if (!fromClick) fullItem.classList.add('is-hover-open');
      }
      fullDropdown.classList.add('is-open');
      fullBtn.setAttribute('aria-expanded', 'true');
    };

    const closeFullMenu = function (shouldBlur) {
      cancelHoverClose();
      clickPinned = false;
      if (fullItem) {
        fullItem.classList.remove('is-open', 'is-hover-open');
      }
      fullDropdown.classList.remove('is-open');
      fullBtn.setAttribute('aria-expanded', 'false');
      if (shouldBlur && fullItem && document.activeElement && fullItem.contains(document.activeElement)) {
        try {
          if (typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
          }
        } catch (e) {}
      }
    };

    const scheduleHoverClose = function () {
      if (!isDesktopHoverAllowed()) return;
      cancelHoverClose();
      hoverCloseTimer = setTimeout(function () {
        const stillHovering =
          (fullItem && fullItem.matches && fullItem.matches(':hover')) ||
          (fullBtn.matches && fullBtn.matches(':hover')) ||
          (fullDropdown.matches && fullDropdown.matches(':hover'));
        if (stillHovering) return;
        if (!clickPinned) {
          closeFullMenu(false);
        }
      }, HOVER_CLOSE_DELAY_MS);
    };

    // Bảo đảm dropdown luôn ở trạng thái đóng mặc định khi khởi tạo lần đầu
    if (!fullBtn._pa5_init_closed) {
      fullBtn._pa5_init_closed = true;
      closeFullMenu(false);
    }

    // Lưu hàm đóng chung để mobile drawer / nút ngoài có thể gọi đồng bộ
    fullBtn._pa5_closeFullMenu = closeFullMenu;

    // Gắn cơ chế hover mượt có cầu nối & trễ đóng 200ms trên wrapper, nút và dropdown panel
    if (!fullBtn._pa5_hover_wired) {
      fullBtn._pa5_hover_wired = true;

      const onTouchMark = function () {
        lastTouchTs = Date.now();
      };
      if (fullItem) fullItem.addEventListener('touchstart', onTouchMark, { passive: true });
      fullBtn.addEventListener('touchstart', onTouchMark, { passive: true });

      const onHoverEnter = function () {
        if (!isDesktopHoverAllowed()) return;
        openFullMenu(false);
      };
      const onHoverLeave = function () {
        scheduleHoverClose();
      };

      if (fullItem) {
        fullItem.addEventListener('mouseenter', onHoverEnter);
        fullItem.addEventListener('mouseleave', onHoverLeave);
        fullItem.addEventListener('focusout', function (e) {
          if (!fullItem.contains(e.relatedTarget) && !clickPinned) {
            scheduleHoverClose();
          }
        });
      }
      fullBtn.addEventListener('mouseenter', onHoverEnter);
      fullBtn.addEventListener('mouseleave', onHoverLeave);
      fullDropdown.addEventListener('mouseenter', onHoverEnter);
      fullDropdown.addEventListener('mouseleave', onHoverLeave);

      // Ủy quyền click trên container để luôn đóng dropdown kể cả khi danh sách link được hydrate lại
      fullDropdown.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a')) {
          closeFullMenu(true);
        }
      });
    }

    // Gắn cơ chế click/tap (ưu tiên cảm ứng/mobile & ghim mở trên desktop nếu bấm trực tiếp)
    if (!fullBtn._pa5_wired) {
      fullBtn._pa5_wired = true;
      fullBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (isDesktopHoverAllowed()) {
          if (fullDropdown.classList.contains('is-open') && clickPinned) {
            closeFullMenu(true);
          } else {
            openFullMenu(true);
          }
        } else {
          const nextOpen = !fullDropdown.classList.contains('is-open');
          if (nextOpen) {
            openFullMenu(true);
          } else {
            closeFullMenu(true);
          }
        }
      });
    }

    if (mobBtn && navLinks && !mobBtn._pa5_wired) {
      mobBtn._pa5_wired = true;
      mobBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const opened = navLinks.classList.toggle('is-mobile-open');
        mobBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
        if (!opened) closeFullMenu(false);
      });
    }

    if (!document._pa5_subnav_outside_wired) {
      document._pa5_subnav_outside_wired = true;
      document.addEventListener('click', function (e) {
        const curBtn = document.getElementById('pa5-fullmenu-btn');
        const curDrop = document.getElementById('pa5-fullmenu-dropdown');
        const curItem = curBtn ? curBtn.closest('.pa5-fullmenu-item') : null;
        const curNav = document.getElementById('pa5-nav-links');
        const curMob = document.getElementById('pa5-mobile-menu-btn');
        if (curItem && curDrop && curDrop.classList.contains('is-open') && !curItem.contains(e.target)) {
          if (curBtn && typeof curBtn._pa5_closeFullMenu === 'function') curBtn._pa5_closeFullMenu(true);
        }
        if (curNav && curMob && curNav.classList.contains('is-mobile-open') && !curNav.contains(e.target) && !curMob.contains(e.target)) {
          curNav.classList.remove('is-mobile-open');
          curMob.setAttribute('aria-expanded', 'false');
          if (curBtn && typeof curBtn._pa5_closeFullMenu === 'function') curBtn._pa5_closeFullMenu(true);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          const curBtn = document.getElementById('pa5-fullmenu-btn');
          const curNav = document.getElementById('pa5-nav-links');
          const curMob = document.getElementById('pa5-mobile-menu-btn');
          if (curBtn && typeof curBtn._pa5_closeFullMenu === 'function') curBtn._pa5_closeFullMenu(true);
          if (curNav && curMob && curNav.classList.contains('is-mobile-open')) {
            curNav.classList.remove('is-mobile-open');
            curMob.setAttribute('aria-expanded', 'false');
          }
        }
      });
    }
  }

  // Bảo đảm #pa5-fullmenu-dropdown luôn có đủ 18 mục từ PA5_LEGACY_17_LINKS (kể cả khi HTML tĩnh bị thiếu)
  function ensurePa5FullMenuDropdown() {
    const fullDropdown = document.getElementById('pa5-fullmenu-dropdown');
    if (!fullDropdown) return;
    const currentNorm = normalizeNavPath(window.location ? window.location.pathname : '/');
    const existingAnchors = Array.from(fullDropdown.querySelectorAll('a'));
    const existingNorms = existingAnchors.map(a => normalizeNavPath(a.getAttribute('href') || ''));
    const expectedNorms = PA5_LEGACY_17_LINKS.map(item => normalizeNavPath(item.path));
    const needsSync =
      existingNorms.length !== expectedNorms.length ||
      expectedNorms.some((norm, idx) => existingNorms[idx] !== norm);

    let hasDropdownActive = false;
    if (needsSync) {
      fullDropdown.innerHTML = PA5_LEGACY_17_LINKS.map(item => {
        const active = isNavPathActive(item, currentNorm);
        if (active) hasDropdownActive = true;
        const cls = active ? ' class="active"' : '';
        return `<a href="${resolveSubpageHref(item.path)}"${cls}>${item.label}</a>`;
      }).join('');
    } else {
      existingAnchors.forEach((a, idx) => {
        const item = PA5_LEGACY_17_LINKS[idx];
        const active = item ? isNavPathActive(item, currentNorm) : false;
        if (active) hasDropdownActive = true;
        a.classList.toggle('active', active);
      });
    }

    const fullBtn = document.getElementById('pa5-fullmenu-btn');
    if (fullBtn) {
      const hasConciseActive = PA5_CONCISE_LINKS.some(item => isNavPathActive(item, currentNorm));
      fullBtn.classList.toggle('is-active-child', !hasConciseActive && hasDropdownActive);
    }
    markPassLockedMenuLinks();
  }

  // Đồng bộ biến CSS --vqv-fixed-nav-h theo đúng chiều cao thực tế của .pa5-nav-wrap cố định
  // để nội dung đầu trang không bị che khuất trên Desktop / iPad / Mobile.
  let fixedNavResizeObserver = null;
  let observedFixedNavEl = null;
  let fixedNavListenersWired = false;

  function findFixedNavWrap() {
    if (typeof document === 'undefined') return null;
    return (
      document.querySelector('.pa5-hero-band .pa5-nav-wrap') ||
      document.querySelector('.pa5-sub-header .pa5-nav-wrap') ||
      document.querySelector('#pa5-subpage-header .pa5-nav-wrap') ||
      document.querySelector('.pa5-nav-wrap')
    );
  }

  function wireFixedNavSpacerListeners() {
    if (fixedNavListenersWired || typeof window === 'undefined') return;
    fixedNavListenersWired = true;
    window.addEventListener('resize', syncFixedNavSpacer, { passive: true });
    window.addEventListener('load', syncFixedNavSpacer);
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(syncFixedNavSpacer).catch(function () {});
    }
  }

  function syncFixedNavSpacer() {
    wireFixedNavSpacerListeners();
    const navWrap = findFixedNavWrap();
    if (!navWrap || !navWrap.getBoundingClientRect) return 0;

    if (typeof ResizeObserver === 'function' && observedFixedNavEl !== navWrap) {
      if (!fixedNavResizeObserver) {
        fixedNavResizeObserver = new ResizeObserver(function () {
          syncFixedNavSpacer();
        });
      } else if (observedFixedNavEl) {
        try {
          fixedNavResizeObserver.unobserve(observedFixedNavEl);
        } catch (e) {}
      }
      fixedNavResizeObserver.observe(navWrap);
      observedFixedNavEl = navWrap;
    }

    const h = Math.ceil(navWrap.getBoundingClientRect().height);
    if (h > 0 && document.documentElement && document.documentElement.style) {
      const nextVal = h + 'px';
      if (document.documentElement.style.getPropertyValue('--vqv-fixed-nav-h') !== nextVal) {
        document.documentElement.style.setProperty('--vqv-fixed-nav-h', nextVal);
      }
    }
    return h;
  }

  // Upgrade legacy subpage header/menu into unified Emerald + Gold PA5 navigation bar
  function upgradeSubpageChrome() {
    if (!document.body || document.body.classList.contains('vqv-pa5-home')) {
      ensurePa5FullMenuDropdown();
      wirePa5FullMenuInteractive();
      syncFixedNavSpacer();
      return;
    }

    document.body.classList.add('vqv-pa5-subpage');
    if (document.getElementById('pa5-subpage-header')) {
      ensurePa5FullMenuDropdown();
      wirePa5FullMenuInteractive();
      syncFixedNavSpacer();
      return;
    }

    const legacyHeader = document.querySelector('.header-wrapper') || document.getElementById('header-wrapper');
    const legacyMenu = document.querySelector('.menu-full') || document.getElementById('menu-nav');
    if (!legacyHeader && !legacyMenu) {
      wirePa5FullMenuInteractive();
      syncFixedNavSpacer();
      return;
    }

    const currentNorm = normalizeNavPath(window.location ? window.location.pathname : '/');
    let hasConciseActive = false;

    const conciseHtml = PA5_CONCISE_LINKS.map(item => {
      const active = isNavPathActive(item, currentNorm);
      if (active) hasConciseActive = true;
      const cls = active ? ' class="active"' : '';
      return `<li><a href="${resolveSubpageHref(item.path)}"${cls}>${item.label}</a></li>`;
    }).join('');

    let hasDropdownActive = false;
    const dropdownHtml = PA5_LEGACY_17_LINKS.map(item => {
      const active = isNavPathActive(item, currentNorm);
      if (active) hasDropdownActive = true;
      const cls = active ? ' class="active"' : '';
      return `<a href="${resolveSubpageHref(item.path)}"${cls}>${item.label}</a>`;
    }).join('');

    const triggerCls = (!hasConciseActive && hasDropdownActive)
      ? 'pa5-fullmenu-trigger is-active-child'
      : 'pa5-fullmenu-trigger';

    const headerEl = document.createElement('header');
    headerEl.id = 'pa5-subpage-header';
    headerEl.className = 'pa5-sub-header';
    headerEl.innerHTML = `
      <div class="pa5-nav-wrap">
        <div class="pa5-nav-inner">
          <a href="${resolveSubpageHref('/')}" class="pa5-brand">
            <span class="pa5-brand-logo-wrap"><img class="pa5-brand-logo" src="${PA5_LOGO_URL}" alt="Tử Vi Đời Sống"></span>
            <span class="pa5-brand-text"><span class="pa5-brand-top">Tử Vi</span><span class="pa5-brand-sub">Đời Sống</span></span>
          </a>
          <ul class="pa5-nav-links" id="pa5-nav-links">
            ${conciseHtml}
            <li class="pa5-fullmenu-item">
              <button type="button" class="${triggerCls}" id="pa5-fullmenu-btn" aria-expanded="false">Menu Đầy Đủ ▾</button>
              <div class="pa5-fullmenu-dropdown" id="pa5-fullmenu-dropdown">${dropdownHtml}</div>
            </li>
          </ul>
          <div class="pa5-nav-actions">
            <button type="button" class="pa5-mobile-menu-btn" id="pa5-mobile-menu-btn" aria-label="Mở menu điều hướng" aria-expanded="false">☰</button>
          </div>
        </div>
      </div>
    `;

    const anchorNode = legacyHeader || legacyMenu;
    if (anchorNode && anchorNode.parentNode) {
      anchorNode.parentNode.insertBefore(headerEl, anchorNode);
    } else {
      document.body.insertBefore(headerEl, document.body.firstChild);
    }

    // Gắn tương tác hover-bridge + click/mobile cho thanh điều hướng vừa dựng và đồng bộ khoảng đệm fixed nav
    wirePa5FullMenuInteractive();
    markPassLockedMenuLinks();
    syncFixedNavSpacer();
    upgradeSubpageChartUI();
    ensureFooterDoSoLink();
    applyGroupLink(activeGroupLinkUrl, { persistCache: false });
  }

  // R6: Đồng bộ link "Độ Số Của Lá Số", "Độ Số Tài Chính (BĐS)" & "Độ Số 12 Cung" ở cuối danh sách footer (.tv-flist ul) toàn trang
  function ensureFooterDoSoLink() {
    try {
      const lists = document.querySelectorAll('.tv-flist ul');
      lists.forEach(ul => {
        if (!ul) return;
        let dosoLink = ul.querySelector('a[href*="do-so-la-so"]');
        if (!dosoLink) {
          const li = document.createElement('li');
          dosoLink = document.createElement('a');
          dosoLink.href = resolveSubpageHref('/do-so-la-so');
          dosoLink.textContent = 'Độ Số Của Lá Số';
          li.appendChild(dosoLink);
          ul.appendChild(li);
        }
        // Kiểm tra độc lập cho Độ Số Tài Chính (BĐS), chèn ngay sau /do-so-la-so
        let tcLink = ul.querySelector('a[href*="do-so-tai-chinh"]');
        if (!tcLink) {
          const tcLi = document.createElement('li');
          tcLink = document.createElement('a');
          tcLink.href = resolveSubpageHref('/do-so-tai-chinh');
          tcLink.textContent = 'Độ Số Tài Chính (BĐS)';
          tcLi.appendChild(tcLink);
          const dosoLi = dosoLink && dosoLink.closest ? dosoLink.closest('li') : null;
          if (dosoLi && dosoLi.parentNode === ul) {
            ul.insertBefore(tcLi, dosoLi.nextSibling);
          } else {
            ul.appendChild(tcLi);
          }
        }
        // Kiểm tra độc lập cho Độ Số 12 Cung, chèn ngay sau /do-so-tai-chinh (giữ /do-so-la-so -> /do-so-tai-chinh kề nhau)
        if (!ul.querySelector('a[href*="do-so-12-cung"]')) {
          const d12Li = document.createElement('li');
          const d12A = document.createElement('a');
          d12A.href = resolveSubpageHref('/do-so-12-cung');
          d12A.textContent = 'Độ Số 12 Cung';
          d12Li.appendChild(d12A);
          const tcLi = tcLink && tcLink.closest ? tcLink.closest('li') : null;
          if (tcLi && tcLi.parentNode === ul) {
            ul.insertBefore(d12Li, tcLi.nextSibling);
          } else {
            const dosoLi = dosoLink && dosoLink.closest ? dosoLink.closest('li') : null;
            if (dosoLi && dosoLi.parentNode === ul) {
              ul.insertBefore(d12Li, dosoLi.nextSibling);
            } else {
              ul.appendChild(d12Li);
            }
          }
        }
      });
    } catch (e) {}
  }

  // Upgrade #tv-form and #pa5-board-controls on all subpages containing #tv-app
  // Moves real DOM nodes (zero cloning) so existing inline listeners & IDs stay 100% intact
  function upgradeSubpageChartUI() {
    if (!document.body || document.body.classList.contains('vqv-pa5-home')) return;

    const app = document.getElementById('tv-app');
    const form = document.getElementById('tv-form');
    if (!app || !form || form._pa5_sub_upgraded) return;
    form._pa5_sub_upgraded = true;

    const solarRow = document.getElementById('tv-solar-row');
    const lunarRow = document.getElementById('tv-lunar-row');

    function setSubpageCalendarMode(cal) {
      const isLunar = (cal === 'lunar');
      form.classList.toggle('pa5-cal-lunar', isLunar);
      form.classList.toggle('pa5-cal-solar', !isLunar);
      if (solarRow) solarRow.classList.toggle('active-cal', !isLunar);
      if (lunarRow) lunarRow.classList.toggle('active-cal', isLunar);
      form.querySelectorAll('.pa5-cal-pill').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-cal') === (isLunar ? 'lunar' : 'solar'));
      });
    }

    if (!window.VQV_PA5) {
      window.VQV_PA5 = { setCalendarMode: setSubpageCalendarMode };
    } else if (typeof window.VQV_PA5.setCalendarMode !== 'function') {
      window.VQV_PA5.setCalendarMode = setSubpageCalendarMode;
    }

    // 1. Inject Loại lịch [Dương | Âm] switch right after Giới tính
    const genderLabel = form.querySelector('.lbl-gender');
    if (genderLabel && !form.querySelector('.pa5-cal-switch-wrap')) {
      const calWrap = document.createElement('div');
      calWrap.className = 'pa5-cal-switch-wrap';
      calWrap.innerHTML = `
        <span>Loại lịch</span>
        <div class="pa5-cal-switch" role="group" aria-label="Chọn Dương lịch hoặc Âm lịch">
          <button type="button" class="pa5-cal-pill is-active" data-cal="solar">Dương</button>
          <button type="button" class="pa5-cal-pill" data-cal="lunar">Âm</button>
        </div>
      `;
      if (genderLabel.nextSibling) {
        genderLabel.parentNode.insertBefore(calWrap, genderLabel.nextSibling);
      } else {
        genderLabel.parentNode.appendChild(calWrap);
      }
      calWrap.querySelectorAll('.pa5-cal-pill').forEach(btn => {
        btn.addEventListener('click', function () {
          setSubpageCalendarMode(this.getAttribute('data-cal'));
        });
      });
    }

    const initIsLunar = !!(lunarRow && lunarRow.classList.contains('active-cal'));
    setSubpageCalendarMode(initIsLunar ? 'lunar' : 'solar');

    // 2. Rename primary submit button to "Xem Lá Số Ngay"
    const submitBtn = form.querySelector('button[type="submit"].tv-btn-primary') || form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Xem Lá Số Ngay';
    }

    // 3. Move chart action buttons, toggles, and Kiểu chips into 2-row #pa5-board-controls above #tv-viewport
    const viewport = document.getElementById('tv-viewport');
    if (viewport && viewport.parentNode && !document.getElementById('pa5-board-controls')) {
      const saveBtn = document.getElementById('tv-btn-save-img');
      const copyBtn = document.getElementById('tv-btn-copy-code');
      const togglesGroup = form.querySelector('.tv-toggles-group');
      const modesBar = form.querySelector('.tv-modes-bar');
      const copyBox = document.getElementById('tv-copy-container');

      const boardControls = document.createElement('div');
      boardControls.className = 'pa5-board-controls';
      boardControls.id = 'pa5-board-controls';

      const actionRow = document.createElement('div');
      actionRow.className = 'tv-row';
      actionRow.id = 'pa5-board-actions-row';

      const quickRunBtn = document.createElement('button');
      quickRunBtn.type = 'button';
      quickRunBtn.className = 'tv-btn tv-btn-primary';
      quickRunBtn.id = 'pa5-quick-run-btn';
      quickRunBtn.textContent = 'Lập Lá Số';
      quickRunBtn.addEventListener('click', function () {
        if (typeof form.requestSubmit === 'function') {
          form.requestSubmit(submitBtn || undefined);
        } else if (submitBtn && typeof submitBtn.click === 'function') {
          submitBtn.click();
        } else {
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      });

      actionRow.appendChild(quickRunBtn);
      if (saveBtn) actionRow.appendChild(saveBtn);
      if (copyBtn) actionRow.appendChild(copyBtn);
      if (togglesGroup) actionRow.appendChild(togglesGroup);

      boardControls.appendChild(actionRow);
      if (modesBar) boardControls.appendChild(modesBar);

      viewport.parentNode.insertBefore(boardControls, viewport);
      if (copyBox) {
        viewport.parentNode.insertBefore(copyBox, viewport);
      }
    }

    // Năm xem và Tứ Hóa luôn hiển thị sẵn bên cạnh ngày giờ sinh theo yêu cầu toàn web
    const existingExtraBar = document.querySelector('.pa5-sub-extra-bar');
    if (existingExtraBar) existingExtraBar.remove();

    // Đồng bộ lại tỷ lệ lá số & SVG overlay sau khi chuyển #pa5-board-controls vào #vqv-split-chart
    if (document.getElementById('vqv-split-stage') && typeof window !== 'undefined') {
      const dispatchSyncResize = function () {
        try {
          window.dispatchEvent(new Event('resize'));
        } catch (e) {}
      };
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(dispatchSyncResize);
      } else {
        setTimeout(dispatchSyncResize, 0);
      }
    }
  }

  // 2. TOAST NOTIFICATION ENGINE
  function getOrCreateToast() {
    let toast = document.getElementById('vqv-toast');
    if (!toast && document.body) {
      toast = document.createElement('div');
      toast.id = 'vqv-toast';
      document.body.appendChild(toast);
    }
    return toast;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = getOrCreateToast();
    if (!toast) return;
    toast.innerHTML = `<span style="font-size:16px;">✓</span> <span>${message}</span>`;
    toast.classList.remove('show');
    void toast.offsetWidth; // Force reflow so animation re-triggers
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  function getAllAccItems() {
    return document.querySelectorAll('#pa5-tl-reading .acc-item, #acc-root .acc-item');
  }

  function getOpenAccItem() {
    return document.querySelector('#pa5-tl-reading .acc-item:not(.acc-closed), #acc-root .acc-item:not(.acc-closed)');
  }

  // 3. CLEAN PLAIN-TEXT EXTRACTION
  function getActiveReadingElement() {
    if (isTongLuanPage) {
      // In tong-luan.html, inspect if a specific panel inside #pa5-tl-reading or #acc-root is open
      const root = document.getElementById('acc-root');
      if (root || document.getElementById('pa5-tl-reading')) {
        // Check currently active school's panel
        const targetPanel = document.getElementById(activeSchool.panelId);
        if (targetPanel && !targetPanel.classList.contains('acc-closed')) {
          return targetPanel;
        }
        // Otherwise find first visible acc-item
        const openItem = getOpenAccItem();
        if (openItem) return openItem;
      }
      return document.getElementById('tv-luanvan') || document.getElementById('pa5-tl-reading') || document.getElementById('acc-root') || document.getElementById('tv-app');
    }

    // On specific school page, return its primary panel
    const specificPanel = document.getElementById(activeSchool.panelId);
    if (specificPanel) return specificPanel;

    // Fallbacks
    return document.getElementById('tkt-lg') ||
           document.getElementById('tdct-wrap') ||
           document.getElementById('tv-luan') ||
           document.getElementById('tv-khamthien-panel') ||
           document.getElementById('tv-tvud-panel') ||
           document.getElementById('tv-luong-panel') ||
           document.getElementById('tv-tvhd-panel') ||
           document.getElementById('tv-phu') ||
           document.getElementById('tv-app');
  }

  function extractCleanText(panelEl) {
    if (!panelEl) return '';
    const clone = panelEl.cloneNode(true);

    // Elements to strip out completely (chrome, navigation, copy buttons, tabs, controls)
    const excludeSelectors = [
      '#vqv-nav-top', '#vqv-nav-bottom',
      '#vqv-readmode-bar', '.vqv-readmode-bar',
      '.vqv-reading-header', '.vqv-reading-footer',
      '.vqv-luan-footer-menu', '.vqv-footer-label', '.vqv-footer-tabs',
      '#btn-copy-reading-top', '#btn-copy-reading-bottom', '.vqv-copy-btn',
      '.kt-tabs', '.tvud-tabs', '.lp-tabs', '.tvhd-tabs', '.tl-tabs', '.ev48-tabs', '.npm-tabs', '.tabs', '#tkt-lg .tabs',
      '.acc-h', '.no-copy', '#vqv-restricted-topbar', '#vqv-home-guide-root', '#vqv-sec-guide-root', '.vqv-guide-root', '.vqv-seo-accordion', '.tv-seo', 'script', 'style', 'noscript', 'button', 'input', 'select'
    ];

    excludeSelectors.forEach(sel => {
      clone.querySelectorAll(sel).forEach(el => el.remove());
    });

    let raw = clone.innerText || clone.textContent || '';
    
    // Normalize newlines and spaces
    let clean = raw
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\t/g, ' ')
      .replace(/[ \u00a0]+/g, ' ')
      .replace(/\n\s*\n\s*\n+/g, '\n\n')
      .trim();

    return clean;
  }

  function isNoCopyUiPage() {
    return !!(typeof document !== 'undefined' && document.body && document.body.dataset && document.body.dataset.noCopyUi === '1');
  }

  // 4. CLIPBOARD COPY ENGINE WITH FALLBACK
  function copyTextToClipboard(text, onSuccess, onError) {
    if (isNoCopyUiPage()) {
      if (onError) onError(new Error('Chức năng sao chép bị vô hiệu hóa trên trang bảo vệ.'));
      return;
    }
    if (!text || !text.trim()) {
      if (onError) onError(new Error('Nội dung bài luận đang tải hoặc trống.'));
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
        fallbackCopyText(text, onSuccess, onError);
      });
    } else {
      fallbackCopyText(text, onSuccess, onError);
    }
  }

  function fallbackCopyText(text, onSuccess, onError) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, 99999);
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (success) {
        if (onSuccess) onSuccess();
      } else {
        if (onError) onError(new Error('Lỗi copy bằng execCommand'));
      }
    } catch (err) {
      if (onError) onError(err);
    }
  }

  let copyButtonTimer = null;
  function handleCopyAction(buttonEl) {
    if (isNoCopyUiPage()) return;
    const readingEl = getActiveReadingElement();
    // Bảo đảm panel lazy-render đã dựng xong nội dung trước khi trích xuất text sao chép
    if (readingEl && readingEl.id && typeof window.__VQV_ensurePanelRendered === 'function') {
      window.__VQV_ensurePanelRendered(readingEl.id);
    }
    const cleanContent = extractCleanText(readingEl);
    
    copyTextToClipboard(
      cleanContent,
      () => {
        showToast('Đã sao chép nội dung bài luận!');
        const buttons = document.querySelectorAll('#btn-copy-reading-top, #btn-copy-reading-bottom, .vqv-copy-btn');
        buttons.forEach(btn => {
          btn.classList.add('copied');
          btn.innerHTML = '<span class="vqv-copy-icon">✓</span> Đã sao chép!';
        });

        // Clear prior button timer to prevent premature revert on rapid clicks
        clearTimeout(copyButtonTimer);
        copyButtonTimer = setTimeout(() => {
          buttons.forEach(btn => {
            btn.classList.remove('copied');
            btn.innerHTML = '<span class="vqv-copy-icon">📋</span> Sao chép bài luận';
          });
        }, 2200);
      },
      (err) => {
        showToast('Không thể tự động sao chép. Vui lòng thử lại!');
        console.error('VQV Copy Error:', err);
      }
    );
  }

  // Deterministic SPEC index mapping for tong-luan.html & index.html accordion buttons
  const SPEC_INDEX_MAP = {
    'tv-namphai-moi-panel': { index: 0, keyword: 'Nam Phái Mới' },
    'tv-dict-search-box': { index: 0, keyword: 'Từ Điển' },
    'tv-luanvan': { index: 1, keyword: 'Tổng Quát' },
    'xnh-wrap': { index: 2, keyword: 'Đại Vận', altKeywords: ['Xem Nhanh', 'Tiểu Vận', 'Đại & Tiểu Vận'] },
    'tdct-wrap': { index: 3, keyword: 'Tiên Đoán' },
    'm48-wrap': { index: 4, keyword: '48 Việc', altKeywords: ['48 Sự Việc'] },
    'tv-phu': { index: 5, keyword: 'Phú Tử Vi' },
    'tv-luong-panel': { index: 6, keyword: 'Lương Phái' },
    'tkt-lg': { index: 7, keyword: 'Nam Phái' },
    'tv-tvhd-panel': { index: 8, keyword: 'Hiện Đại' },
    'tv-tvud-panel': { index: 9, keyword: 'Ứng Dụng' },
    'tv-khamthien-panel': { index: 10, keyword: 'Khâm Thiên' },
    'tv-luan': { index: 11, keyword: 'Cụ Từ' }
  };

  // Kiểm tra nút hoặc thẻ accordion khớp panelId (hỗ trợ danh sách data-acc-ids phân tách dấu phẩy và fallback từ khóa/index)
  function findAccordionButtonForPanel(panelId) {
    const accRoot = document.getElementById('acc-root');
    if (!accRoot) return null;

    // 1. Khớp danh sách [data-acc-ids] (ưu tiên .acc-h trước, hỗ trợ nhiều ID cách nhau dấu phẩy)
    const hasAccId = (el) => {
      const raw = el.getAttribute('data-acc-ids') || '';
      return raw.split(',').map(s => s.trim()).filter(Boolean).includes(panelId);
    };
    const exactAccBtn = Array.from(accRoot.querySelectorAll('.acc-h[data-acc-ids]')).find(hasAccId);
    if (exactAccBtn) return exactAccBtn;
    const anyTaggedBtn = Array.from(accRoot.querySelectorAll('[data-acc-ids]')).find(hasAccId);
    if (anyTaggedBtn) return anyTaggedBtn;

    const accButtons = Array.from(accRoot.querySelectorAll('.acc-h'));
    const mapInfo = SPEC_INDEX_MAP[panelId];
    const matchesKeyword = (btn, info) => {
      if (!btn || !info) return false;
      const txt = btn.textContent || '';
      if (info.keyword && txt.includes(info.keyword)) return true;
      if (Array.isArray(info.altKeywords)) {
        return info.altKeywords.some(kw => kw && txt.includes(kw));
      }
      return false;
    };

    // 2. Direct SPEC index lookup (khi vị trí index khớp từ khóa)
    if (mapInfo && accButtons[mapInfo.index] && matchesKeyword(accButtons[mapInfo.index], mapInfo)) {
      return accButtons[mapInfo.index];
    }

    // 3. Semantic text content lookup (hỗ trợ cả keyword chính và altKeywords khi layout khác index)
    if (mapInfo) {
      const found = accButtons.find(b => matchesKeyword(b, mapInfo));
      if (found) return found;
    }

    // 4. Fallback previous element sibling lookup
    const panel = document.getElementById(panelId);
    if (panel && panel.previousElementSibling && panel.previousElementSibling.classList.contains('acc-h')) {
      return panel.previousElementSibling;
    }

    return null;
  }

  let isProgrammaticSwitch = false;
  let scrollDebounceTimer = null;

  function getStickyHeaderOffset() {
    let offset = 10;
    const navWrap = findFixedNavWrap();
    const candidates = [
      navWrap,
      document.querySelector('.pa5-hero-band .pa5-nav-wrap'),
      document.querySelector('#pa5-subpage-header .pa5-nav-wrap'),
      document.querySelector('.pa5-sub-header .pa5-nav-wrap'),
      document.querySelector('.pa5-nav-wrap'),
      document.getElementById('pa5-subpage-header')
    ];
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el || !el.getBoundingClientRect) continue;
      const cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
      const pos = cs ? cs.position : '';
      if (pos === 'fixed' || pos === 'sticky') {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom > 0 && r.top <= 10) {
          offset = Math.max(offset, Math.ceil(r.height) + 10);
        }
      }
    }
    return offset;
  }

  // R5: Cuộn mượt thẳng vào đầu khung đọc / tiêu đề panel (bù sticky header trên Desktop & Mobile)
  function scrollToPanelContent(panelEl) {
    if (!panelEl) return;
    clearTimeout(scrollDebounceTimer);
    const runScroll = () => {
      const panelId = panelEl.id || '';
      if (panelId && typeof window.__VQV_ensurePanelRendered === 'function') {
        try { window.__VQV_ensurePanelRendered(panelId); } catch (e) {}
      }
      // Bảo đảm nội dung con (#tv-phu, #m48-wrap) đã mở trước khi đo tọa độ sau Pro Mode / accordion
      if (panelId === 'tv-phu') {
        const tpToggle = document.getElementById('tp-toggle');
        if (tpToggle && !panelEl.querySelector('.tp-body.open')) {
          try { tpToggle.click(); } catch (e) {}
        }
      } else if (panelId === 'm48-wrap') {
        const m48MenuH = document.getElementById('m48-menu-h');
        if (m48MenuH && !m48MenuH.classList.contains('open')) {
          try { m48MenuH.click(); } catch (e) {}
        }
      }

      const resolveContentTarget = () => {
        // Trên trang chủ (#acc-root .pa5-acc-reading), neo vào #vqv-readmode-bar (hoặc đầu khung đọc) để giữ nguyên nút 2 chế độ đọc, tên phái và các tab chuyên đề
        const readingFrame = (panelEl.classList && panelEl.classList.contains('pa5-acc-reading'))
          ? panelEl
          : (panelEl.closest ? panelEl.closest('.pa5-acc-reading') : null);
        if (readingFrame && !readingFrame.hidden) {
          const readModeBar = readingFrame.querySelector('#vqv-readmode-bar');
          if (readModeBar && !readModeBar.hidden && readModeBar.getBoundingClientRect && readModeBar.getBoundingClientRect().height > 8) {
            return readModeBar;
          }
          if (panelEl.getBoundingClientRect && panelEl.getBoundingClientRect().height > 8) {
            return panelEl;
          }
          if (readingFrame.getBoundingClientRect && readingFrame.getBoundingClientRect().height > 8) {
            return readingFrame;
          }
        }

        // Không nhảy thẳng vào #kt-content, #lp-content, .lp-sec, .tvud-body hay .tvhd-body để tránh cuộn lố qua hàng tab
        const contentCandidates = [
          panelEl.querySelector('#vqv-readmode-bar'),
          panelEl.querySelector('.tp-body.open'),
          panelEl.querySelector('.acc-body'),
          panelEl.querySelector('.tl-panel'),
          panelEl.querySelector('#m48-menu-b.open'),
          panelEl.querySelector('.npm-wrap'),
          panelEl.querySelector('.kt-head'),
          panelEl.querySelector('.lp-header'),
          panelEl.querySelector('.tvud-head'),
          panelEl.querySelector('.tvhd-head'),
          panelEl.querySelector('#tv-luan-list, .lg-head'),
          panelEl.querySelector('.tdct-body, .tdct-panel'),
          panelEl.querySelector('.xnh-body, .xnh-panel')
        ];
        for (let i = 0; i < contentCandidates.length; i++) {
          const c = contentCandidates[i];
          if (c && c.getBoundingClientRect && c.getBoundingClientRect().height > 8) {
            return c;
          }
        }
        return panelEl;
      };

      const computeDestY = () => {
        const target = resolveContentTarget();
        const rect = target.getBoundingClientRect();
        const curY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const stickyH = getStickyHeaderOffset();
        return {
          curY,
          destY: Math.max(0, Math.round(rect.top + curY - stickyH))
        };
      };

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            // Bảo đảm panel lazy-render đã dựng xong DOM trước khi đo tọa độ cuối
            if (panelId && typeof window.__VQV_ensurePanelRendered === 'function') {
              try { window.__VQV_ensurePanelRendered(panelId); } catch (e) {}
            }
            const first = computeDestY();
            const dist = Math.abs(first.destY - first.curY);

            // Nếu khoảng cách cuộn quá xa (> 3500px), nhảy tiệm cận rồi smooth glide đoạn cuối để ổn định nhanh dưới sticky header
            if (dist > 3500) {
              const approachY = first.destY > first.curY ? Math.max(0, first.destY - 480) : first.destY + 480;
              window.scrollTo(0, approachY);
              requestAnimationFrame(() => {
                const finalPos = computeDestY();
                try {
                  window.scrollTo({ top: finalPos.destY, behavior: 'smooth' });
                } catch (e) {
                  window.scrollTo(0, finalPos.destY);
                }
              });
            } else {
              try {
                window.scrollTo({ top: first.destY, behavior: 'smooth' });
              } catch (e) {
                window.scrollTo(0, first.destY);
              }
            }
          }, 80);
        });
      });
    };
    scrollDebounceTimer = setTimeout(runScroll, 16);
  }

  function smoothScrollToReadingHeader(preferredEl) {
    if (preferredEl) {
      scrollToPanelContent(preferredEl);
      return;
    }
    const fallback = document.getElementById('pa5-tl-reading') || document.querySelector('.vqv-reading-header');
    if (fallback) scrollToPanelContent(fallback);
  }

  // 5. SCHOOL SWITCHING & ACCORDION AUTO-COLLAPSE (For tong-luan.html & across pages)
  function switchSchool(targetSchoolKey) {
    const target = SCHOOLS.find(s => s.key === targetSchoolKey);
    if (!target) return;

    // Save active chart state only when user actually modified #tv-form on this page
    if (hasTvChartForm() && userModifiedForm && !isRestoring) {
      saveActiveChart();
      userModifiedForm = false;
    }

    if (isTongLuanPage) {
      const targetPanel = document.getElementById(target.panelId);
      const accRoot = document.getElementById('acc-root');

      // If target panel exists in the current page, switch in-place without reload
      if (targetPanel && accRoot) {
        // R5: Trên Trang Chủ, mở chế độ Pro trước khi cuộn (truyền shouldScroll=false để không ghi đè scrollToPanelContent)
        if (window.VQV_PA5 && typeof window.VQV_PA5.setProMode === 'function') {
          window.VQV_PA5.setProMode(true, false);
        }
        activeSchool = target;
        updateActiveSchoolVisuals();

        const targetBtn = findAccordionButtonForPanel(target.panelId);

        // DEFENSIVE GUARD 1: Prevent toggle collapse if already open
        const isAlreadyOpen = targetBtn && targetBtn.classList.contains('open') &&
                              !targetPanel.classList.contains('acc-closed');

        if (isAlreadyOpen) {
          if (target.panelId === 'tv-phu') {
            const tpToggle = document.getElementById('tp-toggle');
            if (tpToggle && !targetPanel.querySelector('.tp-body.open')) tpToggle.click();
          } else if (target.panelId === 'm48-wrap') {
            const m48MenuH = document.getElementById('m48-menu-h');
            if (m48MenuH && !m48MenuH.classList.contains('open')) m48MenuH.click();
          }
          scrollToPanelContent(targetPanel);
          return;
        }

        // DEFENSIVE GUARD 2: Synchronize tong-luan.html closure 'open' variable
        isProgrammaticSwitch = true;
        try {
          if (targetBtn) {
            if (!targetBtn.classList.contains('open')) {
              targetBtn.click(); // Synchronizes closure 'open' variable and calls apply()
            }
          } else {
            targetPanel.classList.remove('acc-closed');
          }
          if (target.panelId === 'tv-phu') {
            const tpToggle = document.getElementById('tp-toggle');
            if (tpToggle && !targetPanel.querySelector('.tp-body.open')) {
              tpToggle.click();
            }
          } else if (target.panelId === 'm48-wrap') {
            const m48MenuH = document.getElementById('m48-menu-h');
            if (m48MenuH && !m48MenuH.classList.contains('open')) {
              m48MenuH.click();
            }
          }
        } finally {
          isProgrammaticSwitch = false;
        }
        // Đồng bộ lại nhãn trường phái sau khi .acc-h.open vừa chuyển trạng thái
        updateActiveSchoolVisuals();

        // DEFENSIVE GUARD 3: Ensure single-active invariant (across #acc-root and #pa5-tl-reading)
        getAllAccItems().forEach(el => {
          if (el.id === target.panelId) {
            el.classList.remove('acc-closed');
          } else {
            el.classList.add('acc-closed');
          }
        });

        // DEFENSIVE GUARD 4: Update URL hash cleanly
        if (window.history && window.history.replaceState) {
          try {
            window.history.replaceState(null, '', '#' + target.key);
          } catch (e) {}
        }

        // Bảo đảm panel lazy-render trên trang chủ đã có DOM trước khi chèn tên chủ lá số
        if (typeof window.__VQV_ensurePanelRendered === 'function') {
          window.__VQV_ensurePanelRendered(target.panelId);
        }

        // Apply dynamic viewer name to the newly opened panel (truyền TV_R để giữ ngữ cảnh lá số hiện tại)
        applyViewerName(targetPanel, typeof window !== 'undefined' ? window.TV_R : undefined);
        scrollToPanelContent(targetPanel);
        return;
      }
    }

    // On single-school pages (e.g. tu-vi-nam-phai.html or tien-doan-chi-tiet.html),
    // scroll smoothly in-page when target is Tien Doan (#tdct-wrap) or the page's own panel
    const inPageTarget = document.getElementById(target.panelId);
    if (!isTongLuanPage && inPageTarget && (target.key === 'tien-doan' || target.key === detectCurrentSchool().key)) {
      activeSchool = target;
      updateActiveSchoolVisuals();
      try {
        inPageTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) {
        inPageTarget.scrollIntoView(true);
      }
      return;
    }

    // Otherwise navigate to the school's dedicated page (cu-tu, phu-tu-vi, tien-doan-chi-tiet, or cross-page)
    window.location.href = getSchoolHref(target);
  }

  function updateActiveSchoolVisuals() {
    // Update active class on all nav items in both menus
    document.querySelectorAll('.vqv-nav-item').forEach(item => {
      const key = item.getAttribute('data-school');
      if (key === activeSchool.key) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Giữ đúng nhãn nút đang active trên menu hoặc card #acc-root đang mở (khi #vqv-nav-top bị ẩn trên trang chủ)
    const activeTopItem = document.querySelector('#vqv-nav-top .vqv-nav-item.active');
    const openAccHead = document.querySelector('#acc-root .acc-h.open');
    const openAccIds = openAccHead
      ? (openAccHead.getAttribute('data-acc-ids') || '').split(',').map(s => s.trim()).filter(Boolean)
      : [];
    const openAccTitleEl = (openAccHead && openAccIds.includes(activeSchool.panelId))
      ? openAccHead.querySelector('.pa5-acc-title')
      : null;
    const activeBottomItem = document.querySelector('#vqv-nav-bottom .vqv-nav-item.active');
    const activeNavItem = activeTopItem || openAccTitleEl || activeBottomItem;
    const displayTitle = ((activeSchool.key === 'cu-tu' || activeSchool.key === 'nam-phai-moi' || isTongLuanPage) && activeNavItem && activeNavItem.textContent.trim())
      ? activeNavItem.textContent.trim()
      : activeSchool.title;

    // Update current school title in header
    document.querySelectorAll('.vqv-current-school').forEach(el => {
      el.textContent = displayTitle;
    });
  }

  // 6. BUILD UNIVERSAL DUAL NAVIGATION MENUS & DUAL COPY BUTTONS
  function createNavItemsHtml() {
    return SCHOOLS.filter(s => s.key !== 'nam-phai-moi').map(s => {
      const isActive = s.key === activeSchool.key ? ' active' : '';
      const href = getSchoolHref(s);
      return `<a href="${href}" class="vqv-nav-item${isActive}" data-school="${s.key}" title="Xem luận giải theo ${s.title}">${s.title}</a>`;
    }).join('');
  }

  function hasReadingPanels() {
    return !!(
      document.getElementById('tv-app') ||
      document.getElementById('acc-root') ||
      document.getElementById('tv-namphai-moi-panel') ||
      document.getElementById('tv-luanvan') ||
      document.getElementById('tv-luong-panel') ||
      document.getElementById('tv-khamthien-panel') ||
      document.getElementById('tv-tvud-panel') ||
      document.getElementById('tv-tvhd-panel') ||
      document.getElementById('tv-luan') ||
      document.getElementById('tv-phu') ||
      document.getElementById('m48-wrap') ||
      document.getElementById('tv-ev48') ||
      document.getElementById('tdct-wrap') ||
      document.getElementById('tkt-lg')
    );
  }

  const SUPPRESSED_SCHOOL_MENU_ROUTES = [
    '/tu-vi-phi-tinh-luong-phai',
    '/tu-vi-kham-thien-tu-hoa',
    '/tu-vi-ung-dung',
    '/tu-vi-hien-dai',
    '/tu-vi-nam-phai',
    '/tu-vi-mien-phi',
    '/xem-48-su-viec',
    '/phu-tu-vi',
    '/lap-la-so-tu-vi',
    '/do-so-la-so',
    '/do-so-12-cung',
    '/do-so-tai-chinh',
    '/tien-doan-chi-tiet',
    '/tu-dien-tu-vi'
  ];

  // Match clean-URL and local file:// normalized paths accurately without false positives
  function matchesNormRoute(normPath, route) {
    if (!normPath || !route) return false;
    return normPath === route || normPath.endsWith(route);
  }

  // Trang chủ ẩn thanh chọn trường phái trên (#vqv-nav-top) nhưng vẫn giữ .vqv-reading-header & #vqv-nav-bottom
  function isNoTopSchoolNavPage() {
    return !!(typeof document !== 'undefined' && document.body && (
      (document.body.dataset && document.body.dataset.noTopSchoolNav === '1') ||
      document.body.classList.contains('vqv-pa5-home')
    ));
  }

  function renderUniversalUI() {
    const noCopyUi = isNoCopyUiPage();
    if (noCopyUi) {
      document.querySelectorAll('#btn-copy-reading-top, #btn-copy-reading-bottom, .vqv-copy-btn').forEach(el => el.remove());
    }
    if (!hasReadingPanels()) {
      // Khong chen menu truong phai doc bai tren cac trang khong co la so/bai luan (nhu Gioi Thieu, Hoc Tu Vi...)
      document.querySelectorAll('.vqv-reading-header, .vqv-reading-footer, #vqv-nav-top, #vqv-nav-bottom').forEach(el => el.remove());
      return;
    }
    const currentNormPath = normalizeNavPath(window.location ? window.location.pathname : '/');
    const rawPathname = (window.location && window.location.pathname ? window.location.pathname.toLowerCase() : '');
    const noTopSchoolMenu = !!(document.body && document.body.dataset && document.body.dataset.noTopSchoolMenu === '1');
    const isTienDoanRoute = matchesNormRoute(currentNormPath, '/tien-doan-chi-tiet') || rawPathname.indexOf('tien-doan-chi-tiet') !== -1;
    const isTuDienRoute = matchesNormRoute(currentNormPath, '/tu-dien-tu-vi') || rawPathname.indexOf('tu-dien-tu-vi') !== -1;
    const isSuppressedRoute = SUPPRESSED_SCHOOL_MENU_ROUTES.some(route => matchesNormRoute(currentNormPath, route));

    // Chặn toàn bộ hộp menu trường phái thừa (Box A & Box B) trên các trang gắn cờ noTopSchoolMenu hoặc thuộc danh sách route tắt menu
    if (noTopSchoolMenu || isSuppressedRoute || isTienDoanRoute || isTuDienRoute) {
      document.querySelectorAll('.vqv-reading-header, .vqv-reading-footer, #vqv-nav-top, #vqv-nav-bottom').forEach(el => el.remove());
      if (isTuDienRoute) {
        const dictSlot = document.getElementById('pa5-dict-school-slot');
        if (dictSlot) dictSlot.style.display = 'none';
      }
      return;
    }

    const isTongLuanRoute = matchesNormRoute(currentNormPath, '/tong-luan');
    const noTopSchoolNav = isNoTopSchoolNavPage();
    const app = document.getElementById('tv-app');
    const dictSchoolSlot = document.getElementById('pa5-dict-school-slot');
    const dictTopSlot = document.getElementById('pa5-dict-top-slot');

    // 1. Build or Hydrate Top Header
    let topNav = document.getElementById('vqv-nav-top');
    let existingReadingHeader = document.querySelector('.vqv-reading-header');
    let topHeader = topNav
      ? (topNav.closest ? topNav.closest('.vqv-reading-header') : topNav.parentNode)
      : existingReadingHeader;

    if (noTopSchoolNav) {
      // Trang chủ: gỡ #vqv-nav-top nếu còn sót, giữ nguyên .vqv-reading-header (#pa5-compact-actions) và không chèn lại #vqv-nav-top
      document.querySelectorAll('#vqv-nav-top').forEach(el => el.remove());
      topNav = null;
      if (!topHeader) {
        const topCopyBtnHtml = noCopyUi ? '' : `
          <button type="button" id="btn-copy-reading-top" class="vqv-copy-btn" title="Sao chép toàn bộ bài luận của trường phái này">
            <span class="vqv-copy-icon">📋</span> Sao chép bài luận
          </button>`;
        topHeader = document.createElement('div');
        topHeader.className = 'vqv-reading-header';
        topHeader.innerHTML = `
          <div class="vqv-header-row">
            <div class="vqv-section-title">
              <span class="vqv-badge">TRƯỜNG PHÁI TỬ VI</span>
              <span class="vqv-current-school">${activeSchool.title}</span>
            </div>
            ${topCopyBtnHtml}
          </div>
        `;
      }
      const accRoot = document.getElementById('acc-root');
      if (topHeader && dictSchoolSlot) {
        if (topHeader.parentNode !== dictSchoolSlot) {
          dictSchoolSlot.appendChild(topHeader);
        }
      } else if (topHeader && dictTopSlot) {
        if (topHeader.parentNode !== dictTopSlot) {
          dictTopSlot.appendChild(topHeader);
        }
      } else if (topHeader && accRoot && accRoot.parentNode) {
        if (topHeader.nextSibling !== accRoot) {
          accRoot.parentNode.insertBefore(topHeader, accRoot);
        }
      } else if (topHeader && !topHeader.parentNode) {
        if (app && app.nextSibling) app.parentNode.insertBefore(topHeader, app.nextSibling);
        else if (app && app.parentNode) app.parentNode.appendChild(topHeader);
        else if (document.body) document.body.appendChild(topHeader);
      }
    } else if (!topNav) {
      const topCopyBtnHtml = noCopyUi ? '' : `
          <button type="button" id="btn-copy-reading-top" class="vqv-copy-btn" title="Sao chép toàn bộ bài luận của trường phái này">
            <span class="vqv-copy-icon">📋</span> Sao chép bài luận
          </button>`;
      topHeader = document.createElement('div');
      topHeader.className = 'vqv-reading-header';
      topHeader.innerHTML = `
        <div class="vqv-header-row">
          <div class="vqv-section-title">
            <span class="vqv-badge">TRƯỜNG PHÁI TỬ VI</span>
            <span class="vqv-current-school">${activeSchool.title}</span>
          </div>
          ${topCopyBtnHtml}
        </div>
        <nav id="vqv-nav-top" class="vqv-nav-bar vqv-school-tabs" aria-label="Menu trường phái trên">
          ${createNavItemsHtml()}
        </nav>
      `;

      // Respect dedicated top slots on tu-dien-tu-vi and tong-luan split-screen
      const accRoot = document.getElementById('acc-root');
      if (dictSchoolSlot) {
        dictSchoolSlot.appendChild(topHeader);
      } else if (dictTopSlot) {
        dictTopSlot.appendChild(topHeader);
      } else if (accRoot && accRoot.parentNode) {
        accRoot.parentNode.insertBefore(topHeader, accRoot);
      } else if (app && app.nextSibling) {
        app.parentNode.insertBefore(topHeader, app.nextSibling);
      } else if (app && app.parentNode) {
        app.parentNode.appendChild(topHeader);
      } else if (document.body) {
        document.body.appendChild(topHeader);
      }
      topNav = document.getElementById('vqv-nav-top');
    } else {
      if (topNav.children && topNav.children.length === 0) {
        topNav.innerHTML = createNavItemsHtml();
      }
      // Keep topHeader in dedicated slot if present; otherwise place right before #acc-root
      const accRoot = document.getElementById('acc-root');
      if (topHeader && dictSchoolSlot) {
        if (topHeader.parentNode !== dictSchoolSlot) {
          dictSchoolSlot.appendChild(topHeader);
        }
      } else if (topHeader && dictTopSlot) {
        if (topHeader.parentNode !== dictTopSlot) {
          dictTopSlot.appendChild(topHeader);
        }
      } else if (topHeader && accRoot && accRoot.parentNode && topHeader.nextSibling !== accRoot) {
        accRoot.parentNode.insertBefore(topHeader, accRoot);
      }
    }

    // 2. Build or Hydrate Bottom Footer (không chèn Box B trên /tong-luan; giữ nguyên Pro Mode trên index.html)
    let bottomNav = document.getElementById('vqv-nav-bottom');
    if (isTongLuanRoute) {
      document.querySelectorAll('.vqv-reading-footer, #vqv-nav-bottom').forEach(el => el.remove());
      bottomNav = null;
    } else if (!bottomNav) {
      const bottomCopyBtnHtml = noCopyUi ? '' : `
          <button type="button" id="btn-copy-reading-bottom" class="vqv-copy-btn" title="Sao chép toàn bộ bài luận của trường phái này">
            <span class="vqv-copy-icon">📋</span> Sao chép bài luận
          </button>`;
      const footerHintText = noCopyUi
        ? 'Chọn trường phái khác để đối chiếu:'
        : 'Đọc xong bài luận này, bạn có thể sao chép hoặc chọn phái khác để đối chiếu:';
      const bottomFooter = document.createElement('div');
      bottomFooter.className = 'vqv-reading-footer';
      bottomFooter.innerHTML = `
        <div class="vqv-footer-row">
          <div class="vqv-footer-hint">${footerHintText}</div>
          ${bottomCopyBtnHtml}
        </div>
        <nav id="vqv-nav-bottom" class="vqv-nav-bar vqv-school-tabs" aria-label="Menu trường phái dưới">
          ${createNavItemsHtml()}
        </nav>
      `;

      // Insert bottomFooter at the bottom of reading content (never before #tv-sapo if #tv-sapo was moved above #tv-app)
      const seoEl = document.querySelector('.tv-seo');
      const seoAnchor = (seoEl && seoEl.closest && seoEl.closest('.vqv-seo-accordion')) || seoEl;
      const sapo = document.getElementById('tv-sapo') || document.querySelector('.tv-sapo');
      const mainAnchor = document.getElementById('pa5-tl-reading') || document.getElementById('tv-app') || document.getElementById('pa5-dict-top-wrap');
      const sapoIsAfterContent = !!(sapo && (!mainAnchor || (mainAnchor.compareDocumentPosition(sapo) & 4)));
      if (sapoIsAfterContent && sapo.parentNode) {
        sapo.parentNode.insertBefore(bottomFooter, sapo);
      } else if (seoAnchor && seoAnchor.parentNode) {
        seoAnchor.parentNode.insertBefore(bottomFooter, seoAnchor);
      } else {
        const mainWrap = document.querySelector('.post-body') || document.querySelector('.main-wrapper') || document.body;
        mainWrap.appendChild(bottomFooter);
      }
      bottomNav = document.getElementById('vqv-nav-bottom');
    } else {
      if (bottomNav.children && bottomNav.children.length === 0) {
        bottomNav.innerHTML = createNavItemsHtml();
      }
    }

    // 3. Wire Copy Buttons (Idempotent: guarded by _vqv_wired; skipped on protected noCopyUi pages)
    if (!noCopyUi) {
      document.querySelectorAll('#btn-copy-reading-top, #btn-copy-reading-bottom, .vqv-copy-btn').forEach(btn => {
        if (!btn._vqv_wired) {
          btn._vqv_wired = true;
          btn.addEventListener('click', () => handleCopyAction(btn));
        }
      });
    }

    // 4. Wire Navigation Items for In-Page School Switching (Idempotent: guarded by _vqv_wired)
    document.querySelectorAll('.vqv-nav-item').forEach(item => {
      if (!item._vqv_wired) {
        item._vqv_wired = true;
        item.addEventListener('click', function (e) {
          const targetSchoolKey = this.getAttribute('data-school');
          const target = SCHOOLS.find(s => s.key === targetSchoolKey);
          const hasPanelInPage = !!(target && document.getElementById(target.panelId));

          if (isTongLuanPage && hasPanelInPage) {
            e.preventDefault();
            switchSchool(targetSchoolKey);
          } else if (hasPanelInPage && (target.key === 'tien-doan' || target.key === detectCurrentSchool().key)) {
            e.preventDefault();
            switchSchool(targetSchoolKey);
          } else if (hasTvChartForm() && userModifiedForm && !isRestoring) {
            saveActiveChart();
            userModifiedForm = false;
          }
        });
      }
    });

    // 5. Hook into existing accordion in tong-luan.html & homepage (#acc-root) to synchronize active tab
    if (isTongLuanPage) {
      const accRoot = document.getElementById('acc-root');
      if (accRoot && !accRoot._vqv_wired) {
        accRoot._vqv_wired = true;
        const syncAccSelection = () => {
          const openItem = getOpenAccItem();
          let matchedSchool = openItem ? SCHOOLS.find(s => s.panelId === openItem.id) : null;
          if (!matchedSchool) {
            const openHead = accRoot.querySelector('.acc-h.open[data-acc-ids]');
            if (openHead) {
              const ids = (openHead.getAttribute('data-acc-ids') || '').split(',').map(s => s.trim()).filter(Boolean);
              matchedSchool = SCHOOLS.find(s => ids.includes(s.panelId)) || null;
            }
          }
          if (matchedSchool) {
            const changed = matchedSchool.key !== activeSchool.key;
            activeSchool = matchedSchool;
            updateActiveSchoolVisuals();
            if (changed && window.history && window.history.replaceState) {
              try {
                window.history.replaceState(null, '', '#' + matchedSchool.key);
              } catch (e) {}
            }
          }
        };
        accRoot.addEventListener('click', function (e) {
          const hBtn = e.target && e.target.closest ? e.target.closest('.acc-h') : null;
          if (!hBtn || isProgrammaticSwitch) return; // Ignore programmatic clicks to avoid races
          setTimeout(syncAccSelection, 0);
          setTimeout(syncAccSelection, 60);
        });
      }
    }

    // 6. Synchronize Visual Active State
    updateActiveSchoolVisuals();
  }

  // 7. UNIFIED CROSS-SITE PROFILE & ACTIVE CHART PERSISTENCE ENGINE
  const CHART_CACHE_KEY = 'vqv_active_chart';
  const PROFILE_KEY = 'vqv_tuvi_profile';
  const LEGACY_CHART_CACHE_KEY = 'vqv_chart_cache';
  const DOSO_QUICK_HANDOFF_KEY = 'vqv_doso_quick_handoff';

  let isRestoring = false;
  let userModifiedForm = false;
  let restoreAttempts = 0;
  let restoreRetryTimer = null;
  let lastRestoredSig = '';

  // Embedded Ho Ngoc Duc astronomical Solar <-> Lunar converter (UTC+7 Vietnam)
  function vqvJdn(d, m, y) {
    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  function vqvJdn2Date(jd) {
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

  function vqvNewMoon(k) {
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
      ? (0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3)
      : (-0.000278 + 0.000265 * T + 0.000262 * T2);
    return J + C - dt;
  }

  function vqvSunLong(j) {
    const T = (j - 2451545) / 36525, T2 = T * T, dr = Math.PI / 180;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    const DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) +
      (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.029 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return Math.floor(L / Math.PI * 6);
  }

  const VQV_TZ = 7;
  function vqvNmd(k) { return Math.floor(vqvNewMoon(k) + 0.5 + VQV_TZ / 24); }
  function vqvSl(j) { return vqvSunLong(j - 0.5 - VQV_TZ / 24); }

  function vqvLm11(y) {
    const k = Math.floor((vqvJdn(31, 12, y) - 2415021) / 29.530588853);
    let n = vqvNmd(k);
    if (vqvSl(n) >= 9) n = vqvNmd(k - 1);
    return n;
  }

  function vqvLeapOff(a) {
    const k = Math.floor((a - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1, arc = vqvSl(vqvNmd(k + i));
    do {
      last = arc;
      i++;
      arc = vqvSl(vqvNmd(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function vqvSolar2Lunar(dd, mm, yy) {
    const dn = vqvJdn(dd, mm, yy);
    const k = Math.floor((dn - 2415021.076998695) / 29.530588853);
    let ms = vqvNmd(k + 1);
    if (ms > dn) ms = vqvNmd(k);
    let a = vqvLm11(yy), b = a, ly;
    if (a >= ms) { ly = yy; a = vqvLm11(yy - 1); }
    else { ly = yy + 1; b = vqvLm11(yy + 1); }
    const ld = dn - ms + 1;
    const diff = Math.floor((ms - a) / 29);
    let lmo = diff + 11, leap = 0;
    if (b - a > 365) {
      const lo = vqvLeapOff(a);
      if (diff >= lo) {
        lmo = diff + 10;
        if (diff === lo) leap = 1;
      }
    }
    if (lmo > 12) lmo -= 12;
    if (lmo >= 11 && diff < 4) ly -= 1;
    return { d: ld, m: lmo, y: ly, leap: leap };
  }

  function vqvLunar2Solar(ld, lm, ly, leap) {
    let a11, b11;
    if (lm < 11) { a11 = vqvLm11(ly - 1); b11 = vqvLm11(ly); }
    else { a11 = vqvLm11(ly); b11 = vqvLm11(ly + 1); }
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lm - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const lo = vqvLeapOff(a11);
      const lM = lo - 2 < 0 ? lo + 10 : lo - 2;
      if (leap && lm !== lM) return { d: 1, m: 1, y: ly };
      if (leap || off >= lo) off += 1;
    }
    const ms = vqvNmd(k + off);
    return vqvJdn2Date(ms + ld - 1);
  }

  // Convert 24h hour (0..23) to #tv-ltime / #nt-ltime / #doso-ltime option value ('0','1','3',...,'23')
  function hourToLunarVal(h) {
    const hh = Number.isFinite(Number(h)) ? Math.max(0, Math.min(23, Math.trunc(Number(h)))) : 0;
    if (hh === 0) return '0';
    if (hh === 23) return '23';
    return String(Math.floor((hh + 1) / 2) * 2 - 1);
  }

  function toFiniteInt(v) {
    if (v === null || v === undefined || v === '' || typeof v === 'boolean') return null;
    const n = typeof v === 'number' ? Math.trunc(v) : parseInt(String(v).trim(), 10);
    return Number.isFinite(n) ? n : null;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function isValidSolarYMD(d, m, y) {
    return Number.isFinite(d) && Number.isFinite(m) && Number.isFinite(y) &&
      d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1800 && y <= 2200;
  }

  function isValidLunarYMD(ld, lm, ly) {
    return Number.isFinite(ld) && Number.isFinite(lm) && Number.isFinite(ly) &&
      ld >= 1 && ld <= 30 && lm >= 1 && lm <= 12 && ly >= 1800 && ly <= 2200;
  }

  function solarToLunarWithHour(d, m, y, timeH) {
    if (timeH === 23) {
      const nextDt = new Date(y, m - 1, d + 1);
      return vqvSolar2Lunar(nextDt.getDate(), nextDt.getMonth() + 1, nextDt.getFullYear());
    }
    return vqvSolar2Lunar(d, m, y);
  }

  function lunarToSolarWithHour(ld, lm, ly, leap, hourOrLtime) {
    let S = vqvLunar2Solar(ld, lm, ly, leap ? 1 : 0);
    if (hourOrLtime === 23) {
      const prevDt = new Date(S.y, S.m - 1, S.d - 1);
      S = { d: prevDt.getDate(), m: prevDt.getMonth() + 1, y: prevDt.getFullYear() };
    }
    return S;
  }

  // Only returns true on pages that actually render the #tv-form birth chart controls
  function hasTvChartForm() {
    if (typeof document === 'undefined') return false;
    const form = document.getElementById('tv-form');
    const dEl = document.getElementById('tv-d') || document.getElementById('tv-ld');
    return !!(form && dEl);
  }

  function parseHourMinuteFromRecord(src) {
    if (!src || typeof src !== 'object') return { timeH: 23, timeM: 35 };
    const sObj = (src.solar && typeof src.solar === 'object') ? src.solar : null;
    const lObj = (src.lunar && typeof src.lunar === 'object') ? src.lunar : null;

    let h = toFiniteInt(sObj ? sObj.timeH : null);
    if (h === null) h = toFiniteInt(src.timeH);
    if (h === null) h = toFiniteInt(src.hour);

    let m = toFiniteInt(sObj ? sObj.timeM : null);
    if (m === null) m = toFiniteInt(src.timeM);
    if (m === null) m = toFiniteInt(src.min);

    const rawTimeStr = (sObj && sObj.time) || src.time || src.timeStr || src.birthHour || src.timeString || '';
    if ((h === null || m === null) && typeof rawTimeStr === 'string' && rawTimeStr.indexOf(':') !== -1) {
      const parts = rawTimeStr.trim().split(':');
      if (h === null) h = toFiniteInt(parts[0]);
      if (m === null) m = toFiniteInt(parts[1]);
    }

    // Legacy Chi / lunar hour fallback if only ltime or single integer birthHour was provided
    if (h === null) {
      const singleBh = toFiniteInt(rawTimeStr);
      if (singleBh !== null && singleBh >= 0 && singleBh <= 23) h = singleBh;
    }
    if (h === null) {
      const lt = toFiniteInt(lObj && lObj.ltime !== undefined ? lObj.ltime : src.ltime);
      if (lt !== null && lt >= 0 && lt <= 23) h = lt;
    }

    if (h === null) h = 23;
    if (m === null) m = (h === 23 && !rawTimeStr) ? 35 : 0;

    return {
      timeH: Math.max(0, Math.min(23, h)),
      timeM: Math.max(0, Math.min(59, m))
    };
  }

  function normalizeGenderFemale(g) {
    if (g === 0 || g === '0' || g === false) return true;
    if (typeof g === 'string') {
      const low = g.trim().toLowerCase();
      if (low === 'nu' || low === 'nữ' || low === 'female') return true;
    }
    return false;
  }

  // Normalize any stored chart record (from vqv_active_chart, vqv_chart_cache, vqv_tuvi_profile, or handoff)
  function normalizeStoredChartRecord(src, priority) {
    if (!src || typeof src !== 'object') return null;
    const sObj = (src.solar && typeof src.solar === 'object') ? src.solar : null;
    const lObj = (src.lunar && typeof src.lunar === 'object') ? src.lunar : null;

    const isLunar = (src.calMode === 'lunar' || src.cal === 'lunar' || src.isLunar === true);
    const calMode = isLunar ? 'lunar' : 'solar';

    let solD = toFiniteInt(sObj && sObj.d !== undefined ? sObj.d : (src.d !== undefined ? src.d : src.birthDay));
    let solM = toFiniteInt(sObj && sObj.m !== undefined ? sObj.m : (src.m !== undefined ? src.m : src.birthMonth));
    let solY = toFiniteInt(sObj && sObj.y !== undefined ? sObj.y : (src.y !== undefined ? src.y : src.birthYear));

    // Also support ISO solarDate "YYYY-MM-DD" if birthDay/birthMonth/birthYear missing
    if ((!isValidSolarYMD(solD, solM, solY)) && typeof src.solarDate === 'string') {
      const iso = src.solarDate.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      if (iso) {
        solY = toFiniteInt(iso[1]);
        solM = toFiniteInt(iso[2]);
        solD = toFiniteInt(iso[3]);
      }
    }

    let lunD = toFiniteInt(lObj && lObj.d !== undefined ? lObj.d : (src.ld !== undefined ? src.ld : src.lunarDay));
    let lunM = toFiniteInt(lObj && lObj.m !== undefined ? lObj.m : (src.lm !== undefined ? src.lm : src.lunarMonth));
    let lunY = toFiniteInt(lObj && lObj.y !== undefined ? lObj.y : (src.ly !== undefined ? src.ly : src.lunarYear));
    let lunLeap = Boolean(
      (lObj && lObj.leap !== undefined) ? lObj.leap :
      (src.leap !== undefined ? src.leap : src.lunarLeap)
    );

    const hasValidSolar = isValidSolarYMD(solD, solM, solY);
    const hasValidLunar = isValidLunarYMD(lunD, lunM, lunY);
    // Reject corrupted records that have neither valid solar nor valid lunar coordinates (e.g. legacy birthDay: null)
    if (!hasValidSolar && !hasValidLunar) return null;

    const hm = parseHourMinuteFromRecord(src);
    let timeH = hm.timeH;
    let timeM = hm.timeM;

    const rawLtime = toFiniteInt((lObj && lObj.ltime !== undefined) ? lObj.ltime : src.ltime);
    let ltimeNum = rawLtime !== null
      ? parseInt(hourToLunarVal(rawLtime), 10)
      : parseInt(hourToLunarVal(timeH), 10);

    // Ensure both Solar & Lunar coordinates are complete and astronomically consistent
    if (calMode === 'lunar' && hasValidLunar) {
      const S = lunarToSolarWithHour(lunD, lunM, lunY, lunLeap, rawLtime !== null ? ltimeNum : timeH);
      if (S && S.d) {
        solD = S.d; solM = S.m; solY = S.y;
      }
      if (rawLtime !== null && Number(hourToLunarVal(timeH)) !== ltimeNum) {
        timeH = ltimeNum;
        timeM = (ltimeNum === 0 || ltimeNum === 23) ? 30 : 0;
      }
    } else if (hasValidSolar) {
      const L = solarToLunarWithHour(solD, solM, solY, timeH);
      if (L && L.d) {
        lunD = L.d; lunM = L.m; lunY = L.y; lunLeap = !!L.leap;
      }
      ltimeNum = parseInt(hourToLunarVal(timeH), 10);
    } else if (hasValidLunar) {
      const S = lunarToSolarWithHour(lunD, lunM, lunY, lunLeap, rawLtime !== null ? ltimeNum : timeH);
      solD = S.d; solM = S.m; solY = S.y;
    }

    const timeStr = pad2(timeH) + ':' + pad2(timeM);
    const isFemale = normalizeGenderFemale(src.gender);
    const genderNum = isFemale ? 0 : 1;
    const rawName = typeof src.name === 'string' ? src.name.trim() : '';
    const cleanName = isPlaceholderSubjectName(rawName) ? 'Bạn' : rawName;

    const vy = toFiniteInt(src.viewYear);
    const viewYear = (vy !== null && vy >= 1800 && vy <= 2200) ? vy : 2026;
    // Canonical default bang = 'luong'; honor explicit 'pho'
    const rawBang = src.bangTH !== undefined ? src.bangTH : src.bang;
    const bangTH = rawBang === 'pho' ? 'pho' : 'luong';
    const kvlVal = Boolean(src.kvlMode !== undefined ? src.kvlMode : src.kvl);
    const tsRaw = Number(src.updatedAt);
    const updatedAt = Number.isFinite(tsRaw) && tsRaw > 0 ? tsRaw : 0;

    const isSampleCoords =
      isPlaceholderSubjectName(cleanName) &&
      solD === 5 && solM === 8 && solY === 1968 &&
      timeH === 23 && (timeM === 35 || (calMode === 'lunar' && timeM === 30)) &&
      genderNum === 1 &&
      viewYear === 2026;
    const resolvedIsUserSubmitted = (src.isUserSubmitted !== undefined)
      ? Boolean(src.isUserSubmitted)
      : !isSampleCoords;

    return {
      name: cleanName,
      gender: genderNum,
      viewYear: viewYear,
      bangTH: bangTH,
      bang: bangTH,
      ntBang: src.ntBang || undefined,
      calMode: calMode,
      solar: {
        d: solD,
        m: solM,
        y: solY,
        time: timeStr,
        timeH: timeH,
        timeM: timeM
      },
      lunar: {
        d: lunD,
        m: lunM,
        y: lunY,
        leap: !!lunLeap,
        ltime: ltimeNum
      },
      d: solD,
      m: solM,
      y: solY,
      hour: timeH,
      min: timeM,
      time: timeStr,
      timeH: timeH,
      timeM: timeM,
      ld: lunD,
      lm: lunM,
      ly: lunY,
      leap: !!lunLeap,
      ltime: ltimeNum,
      kvl: kvlVal,
      kvlMode: kvlVal,
      isDeceased: src.isDeceased === true,
      showLuu: Boolean(src.showLuu),
      userToggledShowLuu: Boolean(src.userToggledShowLuu),
      isUserSubmitted: resolvedIsUserSubmitted,
      updatedAt: updatedAt,
      _priority: priority || 0
    };
  }

  function safeParseStorageJson(storage, key) {
    try {
      if (!storage) return null;
      const raw = storage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  // Pick the newest valid birth chart across vqv_active_chart, vqv_chart_cache, vqv_tuvi_profile, and sessionStorage handoff
  function getUnifiedProfile() {
    const candidates = [];
    const ls = (typeof localStorage !== 'undefined') ? localStorage : null;
    const ss = (typeof sessionStorage !== 'undefined') ? sessionStorage : null;

    const handoffRec = normalizeStoredChartRecord(safeParseStorageJson(ss, DOSO_QUICK_HANDOFF_KEY), 4);
    if (handoffRec && handoffRec.updatedAt > 0) candidates.push(handoffRec);

    const activeRec = normalizeStoredChartRecord(safeParseStorageJson(ls, CHART_CACHE_KEY), 3);
    if (activeRec) candidates.push(activeRec);

    const cacheRec = normalizeStoredChartRecord(safeParseStorageJson(ls, LEGACY_CHART_CACHE_KEY), 2);
    if (cacheRec) candidates.push(cacheRec);

    const profRec = normalizeStoredChartRecord(safeParseStorageJson(ls, PROFILE_KEY), 1);
    if (profRec) candidates.push(profRec);

    let best = null;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (!best || c.updatedAt > best.updatedAt || (c.updatedAt === best.updatedAt && c._priority > best._priority)) {
        best = c;
      }
    }

    // Apply explicit URL query parameters (?name=...&gender=...) if present
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const urlName = params.get('name') || params.get('hoten');
        const urlGender = params.get('gender') || params.get('gioitinh');
        if (urlName && urlName.trim()) {
          const base = best || normalizeStoredChartRecord({
            d: 5, m: 8, y: 1968, timeH: 23, timeM: 35, gender: 1, viewYear: 2026, calMode: 'solar'
          }, 0);
          base.name = isPlaceholderSubjectName(urlName) ? 'Bạn' : urlName.trim();
          if (urlGender && urlGender.trim()) {
            base.gender = normalizeGenderFemale(urlGender) ? 0 : 1;
          }
          base.isUserSubmitted = true;
          best = base;
        }
      }
    } catch (e) {}

    if (!best) return null;
    const out = Object.assign({}, best);
    delete out._priority;
    return out;
  }

  function getActiveChart() {
    return getUnifiedProfile();
  }

  // Write synchronized birth chart state with identical updatedAt to ALL shared storage keys
  function saveUnifiedProfile(inputData, opts) {
    try {
      const ls = (typeof localStorage !== 'undefined') ? localStorage : null;
      const ss = (typeof sessionStorage !== 'undefined') ? sessionStorage : null;
      const prevActiveRaw = safeParseStorageJson(ls, CHART_CACHE_KEY);
      const prevActive = normalizeStoredChartRecord(prevActiveRaw, 3);
      const prevProfRaw = safeParseStorageJson(ls, PROFILE_KEY) || {};

      const mergedSrc = Object.assign({}, prevActive || {}, inputData || {});
      // Prevent stale nested solar/lunar objects from overriding flat inputData coordinates
      if (inputData && typeof inputData === 'object') {
        if (!inputData.solar && (inputData.d !== undefined || inputData.birthDay !== undefined || inputData.hour !== undefined || inputData.timeH !== undefined || inputData.time !== undefined || inputData.birthHour !== undefined)) {
          delete mergedSrc.solar;
        }
        if (!inputData.lunar && (inputData.ld !== undefined || inputData.lunarDay !== undefined || inputData.leap !== undefined || inputData.lunarLeap !== undefined || inputData.ltime !== undefined)) {
          delete mergedSrc.lunar;
        }
      }

      const norm = normalizeStoredChartRecord(mergedSrc, 3);
      if (!norm) return null;

      // Preserve ntBang / bangTH / kvlMode from previous vqv_active_chart unless explicitly updated
      const ntBang = (inputData && inputData.ntBang !== undefined)
        ? inputData.ntBang
        : (prevActiveRaw && prevActiveRaw.ntBang !== undefined ? prevActiveRaw.ntBang : undefined);
      const rawInBang = (inputData && inputData.bangTH !== undefined)
        ? inputData.bangTH
        : (inputData ? inputData.bang : undefined);
      const bangTH = rawInBang !== undefined
        ? (rawInBang === 'pho' ? 'pho' : 'luong')
        : (prevActive ? prevActive.bangTH : norm.bangTH);
      const kvlVal = (inputData && (inputData.kvlMode !== undefined || inputData.kvl !== undefined))
        ? Boolean(inputData.kvlMode !== undefined ? inputData.kvlMode : inputData.kvl)
        : (prevActive ? prevActive.kvlMode : norm.kvlMode);

      // Preserve isDeceased ONLY if birth coordinates (d/m/y/timeH/timeM/gender) did NOT change
      const sameBirthCoords = !!(
        prevActive &&
        prevActive.d === norm.d &&
        prevActive.m === norm.m &&
        prevActive.y === norm.y &&
        prevActive.timeH === norm.timeH &&
        prevActive.timeM === norm.timeM &&
        prevActive.gender === norm.gender
      );
      let finalIsDeceased = false;
      if (inputData && typeof inputData.isDeceased === 'boolean') {
        finalIsDeceased = inputData.isDeceased;
      } else if (sameBirthCoords && prevActiveRaw && prevActiveRaw.isDeceased === true) {
        finalIsDeceased = true;
      }

      let isUserToggledShowLuu = false;
      try {
        isUserToggledShowLuu = (ss && ss.getItem('vqv_user_toggled_show_luu') === 'true') ||
          Boolean(prevActiveRaw && prevActiveRaw.userToggledShowLuu);
      } catch (e) {}
      const showLuuVal = (inputData && inputData.showLuu !== undefined)
        ? Boolean(inputData.showLuu)
        : Boolean(prevActiveRaw && prevActiveRaw.showLuu);

      const nowTs = (inputData && Number.isFinite(Number(inputData.updatedAt)) && Number(inputData.updatedAt) > 0)
        ? Number(inputData.updatedAt)
        : Date.now();

      const normIsSample =
        isPlaceholderSubjectName(norm.name) &&
        norm.d === 5 && norm.m === 8 && norm.y === 1968 &&
        norm.timeH === 23 && (norm.timeM === 35 || (norm.calMode === 'lunar' && norm.timeM === 30)) &&
        norm.gender === 1 &&
        norm.viewYear === 2026;
      const resolvedSubmitted = (inputData && inputData.isUserSubmitted !== undefined)
        ? Boolean(inputData.isUserSubmitted)
        : (!normIsSample || Boolean(prevActive && prevActive.isUserSubmitted));

      const activeChartData = {
        name: norm.name,
        gender: norm.gender,
        viewYear: norm.viewYear,
        bangTH: bangTH,
        bang: bangTH,
        calMode: norm.calMode,
        solar: {
          d: norm.d,
          m: norm.m,
          y: norm.y,
          time: norm.time,
          timeH: norm.timeH,
          timeM: norm.timeM
        },
        lunar: {
          d: norm.ld,
          m: norm.lm,
          y: norm.ly,
          leap: !!norm.leap,
          ltime: norm.ltime
        },
        d: norm.d,
        m: norm.m,
        y: norm.y,
        hour: norm.timeH,
        min: norm.timeM,
        time: norm.time,
        timeH: norm.timeH,
        timeM: norm.timeM,
        ld: norm.ld,
        lm: norm.lm,
        ly: norm.ly,
        leap: !!norm.leap,
        ltime: norm.ltime,
        kvl: kvlVal,
        kvlMode: kvlVal,
        isDeceased: finalIsDeceased,
        showLuu: showLuuVal,
        userToggledShowLuu: isUserToggledShowLuu,
        isUserSubmitted: resolvedSubmitted,
        updatedAt: nowTs
      };
      if (ntBang !== undefined) {
        activeChartData.ntBang = ntBang;
      }

      const chartResult = (typeof window !== 'undefined') ? (window.TV_R || window.R || null) : null;
      const resultMatchesCoords = !!(
        chartResult && chartResult.solar &&
        Number(chartResult.solar.d) === norm.d &&
        Number(chartResult.solar.m) === norm.m &&
        Number(chartResult.solar.y) === norm.y
      );

      const profileData = {
        name: norm.name,
        gender: norm.gender === 0 ? 'nu' : 'nam',
        calMode: norm.calMode,
        birthDay: norm.d,
        birthMonth: norm.m,
        birthYear: norm.y,
        birthHour: norm.time,
        timeH: norm.timeH,
        timeM: norm.timeM,
        hourIndex: Math.floor(((norm.timeH + 1) % 24) / 2),
        solarDate: norm.y + '-' + pad2(norm.m) + '-' + pad2(norm.d),
        timeString: norm.time,
        lunarDay: norm.ld,
        lunarMonth: norm.lm,
        lunarYear: norm.ly,
        lunarLeap: !!norm.leap,
        ltime: norm.ltime,
        viewYear: norm.viewYear,
        bangTH: bangTH,
        kvlMode: kvlVal,
        isDeceased: finalIsDeceased,
        isUserSubmitted: resolvedSubmitted,
        cuc: (inputData && inputData.cuc) || (resultMatchesCoords ? (chartResult.cuc || chartResult.cucTen) : (sameBirthCoords ? prevProfRaw.cuc : undefined)) || 3,
        cucTen: (inputData && inputData.cucTen) || (resultMatchesCoords ? (chartResult.cucTen || String(chartResult.cuc)) : (sameBirthCoords ? prevProfRaw.cucTen : undefined)) || 'Mộc tam cục',
        menh: (inputData && inputData.menh) || (resultMatchesCoords ? (chartResult.menhChi || chartResult.napAmMenh) : (sameBirthCoords ? prevProfRaw.menh : undefined)) || 'Dần',
        menhChi: (inputData && inputData.menhChi) || (resultMatchesCoords ? chartResult.menhChi : (sameBirthCoords ? prevProfRaw.menhChi : undefined)) || 'Dần',
        than: (inputData && inputData.than) || (resultMatchesCoords ? (chartResult.thanCung || chartResult.thanChi) : (sameBirthCoords ? prevProfRaw.than : undefined)) || 'Ngọ',
        thanCung: (inputData && inputData.thanCung) || (resultMatchesCoords ? chartResult.thanCung : (sameBirthCoords ? prevProfRaw.thanCung : undefined)) || 'Ngọ',
        updatedAt: nowTs
      };

      const legacyCacheData = {
        name: norm.name,
        gender: norm.gender === 0 ? '0' : '1',
        cal: norm.calMode,
        calMode: norm.calMode,
        d: norm.d,
        m: norm.m,
        y: norm.y,
        hour: norm.timeH,
        min: norm.timeM,
        time: norm.time,
        timeH: norm.timeH,
        timeM: norm.timeM,
        ld: norm.ld,
        lm: norm.lm,
        ly: norm.ly,
        leap: norm.leap ? 1 : 0,
        ltime: norm.ltime,
        viewYear: norm.viewYear,
        bangTH: bangTH,
        kvlMode: kvlVal,
        isDeceased: finalIsDeceased,
        isUserSubmitted: resolvedSubmitted,
        updatedAt: nowTs
      };

      if (ls) {
        ls.setItem(CHART_CACHE_KEY, JSON.stringify(activeChartData));
        ls.setItem(PROFILE_KEY, JSON.stringify(profileData));
        ls.setItem(LEGACY_CHART_CACHE_KEY, JSON.stringify(legacyCacheData));
      }
      if (ss && ((opts && opts.writeHandoff) || ss.getItem(DOSO_QUICK_HANDOFF_KEY))) {
        try {
          ss.setItem(DOSO_QUICK_HANDOFF_KEY, JSON.stringify(activeChartData));
        } catch (e) {}
      }

      if (!(opts && opts.skipApplyName)) {
        applyViewerName();
      }

      return activeChartData;
    } catch (e) {
      return null;
    }
  }

  // ============================================================================
  // 7B. SHARED SAMPLE-HINT CONTROLLER & GLOBAL PLACEHOLDER / SELECT STYLING
  // ============================================================================
  function ensureSampleHintStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('vqv-sample-hint-style')) return;
    const style = document.createElement('style');
    style.id = 'vqv-sample-hint-style';
    style.textContent =
      /* Light mode soft muted grey-white placeholders */
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint)::placeholder{' +
      'color:#9CA3AF !important;-webkit-text-fill-color:#9CA3AF !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-webkit-input-placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint)::-webkit-input-placeholder{' +
      'color:#9CA3AF !important;-webkit-text-fill-color:#9CA3AF !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-moz-placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint)::-moz-placeholder{' +
      'color:#9CA3AF !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      /* Dark mode #tv-form inputs/selects + soft muted grey-white placeholders */
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body #tv-app #tv-form :is(input[type="text"],input[type="number"],select),' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) #tv-app #tv-form :is(input[type="text"],input[type="number"],select){' +
      'background:#0F172A !important;color:#F8FAFC !important;-webkit-text-fill-color:#F8FAFC !important;border-color:#475569 !important;color-scheme:dark;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body #tv-app #tv-form :is(input[type="text"],input[type="number"],select):focus,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) #tv-app #tv-form :is(input[type="text"],input[type="number"],select):focus{' +
      'background:#0F172A !important;color:#F8FAFC !important;-webkit-text-fill-color:#F8FAFC !important;border-color:#34D399 !important;box-shadow:0 0 0 3px rgba(52,211,153,0.18) !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body #tv-app #tv-form select option,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) #tv-app #tv-form select option{' +
      'background:#0F172A !important;color:#F8FAFC !important;-webkit-text-fill-color:#F8FAFC !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint)::placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint)::placeholder{' +
      'color:rgba(226,232,240,0.45) !important;-webkit-text-fill-color:rgba(226,232,240,0.45) !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-webkit-input-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-webkit-input-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint)::-webkit-input-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint)::-webkit-input-placeholder{' +
      'color:rgba(226,232,240,0.45) !important;-webkit-text-fill-color:rgba(226,232,240,0.45) !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-moz-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"])::-moz-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint)::-moz-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint)::-moz-placeholder{' +
      'color:rgba(226,232,240,0.45) !important;opacity:1 !important;font-weight:400 !important;' +
      '}' +
      /* Disappear on focus */
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint):focus::placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint):focus::placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint):focus::placeholder{' +
      'color:transparent !important;-webkit-text-fill-color:transparent !important;opacity:0 !important;' +
      '}' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-webkit-input-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-webkit-input-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-webkit-input-placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint):focus::-webkit-input-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint):focus::-webkit-input-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint):focus::-webkit-input-placeholder{' +
      'color:transparent !important;-webkit-text-fill-color:transparent !important;opacity:0 !important;' +
      '}' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-moz-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-moz-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:focus::-moz-placeholder,' +
      'html body input:is([data-vqv-sample],.vqv-sample-hint):focus::-moz-placeholder,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input:is([data-vqv-sample],.vqv-sample-hint):focus::-moz-placeholder,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input:is([data-vqv-sample],.vqv-sample-hint):focus::-moz-placeholder{' +
      'color:transparent !important;opacity:0 !important;' +
      '}' +
      /* Crisp solid ink for entered/restored values */
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"]):not(:placeholder-shown),' +
      'html body input[data-vqv-sample]:not(:placeholder-shown){' +
      'color:#111827 !important;-webkit-text-fill-color:#111827 !important;font-weight:600 !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"]):not(:placeholder-shown),' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"]):not(:placeholder-shown),' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body input[data-vqv-sample]:not(:placeholder-shown),' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) input[data-vqv-sample]:not(:placeholder-shown){' +
      'color:#F8FAFC !important;-webkit-text-fill-color:#F8FAFC !important;font-weight:600 !important;' +
      '}' +
      /* Untouched default selects */
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt),' +
      'html body select:is(.tv-dflt,.vqv-sample-dflt){' +
      'color:#9CA3AF !important;-webkit-text-fill-color:#9CA3AF !important;font-weight:400 !important;' +
      '}' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option,' +
      'html body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option:checked,' +
      'html body select:is(.tv-dflt,.vqv-sample-dflt) option,' +
      'html body select:is(.tv-dflt,.vqv-sample-dflt) option:checked{' +
      'color:#111827 !important;-webkit-text-fill-color:#111827 !important;background:#FFFFFF !important;font-weight:500 !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt),' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt),' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body select:is(.tv-dflt,.vqv-sample-dflt),' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) select:is(.tv-dflt,.vqv-sample-dflt){' +
      'color:rgba(226,232,240,0.48) !important;-webkit-text-fill-color:rgba(226,232,240,0.48) !important;font-weight:400 !important;' +
      '}' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option:checked,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) :is(#tv-app #tv-form,#doso-app #doso-form,#nt-app #nt-form,#ktls-form,.tv-ctrl) select:is(.tv-dflt,.vqv-sample-dflt) option:checked,' +
      ':is(html.dark,html.vqv-dark,[data-theme="dark"],.dark-mode) body select:is(.tv-dflt,.vqv-sample-dflt) option,' +
      'html body:is(.dark,.vqv-dark,[data-theme="dark"],.dark-mode) select:is(.tv-dflt,.vqv-sample-dflt) option:checked{' +
      'color:#F8FAFC !important;-webkit-text-fill-color:#F8FAFC !important;background:#0F172A !important;font-weight:500 !important;' +
      '}';
    document.head.appendChild(style);
  }

  function resolveSampleFieldEl(ref, rootEl) {
    if (!ref) return null;
    if (typeof ref === 'object' && ref.nodeType === 1) return ref;
    if (typeof ref !== 'string' || typeof document === 'undefined') return null;
    const key = ref.trim();
    if (!key) return null;
    if (key.charAt(0) === '#' || key.charAt(0) === '.' || key.indexOf('[') !== -1 || key.indexOf(' ') !== -1) {
      return (rootEl && rootEl.querySelector ? rootEl.querySelector(key) : null) || document.querySelector(key);
    }
    return document.getElementById(key) || (rootEl && rootEl.querySelector ? rootEl.querySelector('#' + key + ',[name="' + key + '"]') : null);
  }

  function isSampleHintManagedTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'SELECT') {
      return el.classList.contains('tv-dflt') ||
        el.classList.contains('vqv-sample-dflt') ||
        el.hasAttribute('data-vqv-sample') ||
        !!(el.closest && el.closest('#tv-form, #doso-form, #nt-form, #ktls-form'));
    }
    if (tag !== 'INPUT') return false;
    const t = (el.type || 'text').toLowerCase();
    if (t === 'hidden' || t === 'checkbox' || t === 'radio' || t === 'button' || t === 'submit' || t === 'reset' || t === 'file' || t === 'password') {
      return false;
    }
    return el.hasAttribute('data-vqv-sample') ||
      el.classList.contains('vqv-sample-hint') ||
      !!(el.closest && el.closest('#tv-form, #doso-form, #nt-form, #ktls-form'));
  }

  // Safely read entered value OR sample hint (even while focused & placeholder is stashed in dataset.vqvSample)
  function readFieldOrSample(el, fallback) {
    const target = (typeof el === 'string') ? resolveSampleFieldEl(el, null) : el;
    const fbStr = (fallback !== undefined && fallback !== null) ? String(fallback) : '';
    if (!target) return fbStr;
    const val = (typeof target.value === 'string') ? target.value.trim() : '';
    if (val !== '') return val;
    const ds = (target.dataset && typeof target.dataset.vqvSample === 'string') ? target.dataset.vqvSample.trim() : '';
    if (ds !== '') return ds;
    const attrSample = (target.getAttribute && target.getAttribute('data-vqv-sample')) ? String(target.getAttribute('data-vqv-sample')).trim() : '';
    if (attrSample !== '') return attrSample;
    const ph = (typeof target.placeholder === 'string') ? target.placeholder.trim() : '';
    if (ph !== '') return ph;
    return fbStr;
  }

  function ensureGlobalSampleHintListeners() {
    if (typeof document === 'undefined' || document._vqv_sample_hint_wired) return;
    document._vqv_sample_hint_wired = true;

    document.addEventListener('focusin', function (e) {
      const el = e && e.target;
      if (!isSampleHintManagedTarget(el) || el.tagName !== 'INPUT') return;
      // Only hide placeholder when input is empty; NEVER clear user-entered or profile-restored text!
      if (el.value.trim() === '') {
        if (el.placeholder) {
          el.dataset.vqvSample = el.placeholder;
          el.setAttribute('data-vqv-sample', el.placeholder);
          el.placeholder = '';
        }
      }
    }, true);

    document.addEventListener('focusout', function (e) {
      const el = e && e.target;
      if (!isSampleHintManagedTarget(el) || el.tagName !== 'INPUT') return;
      if (el.value.trim() === '') {
        const hint = (el.dataset && el.dataset.vqvSample) || (el.getAttribute && el.getAttribute('data-vqv-sample')) || '';
        if (hint && !el.placeholder) {
          el.placeholder = hint;
        }
        el.classList.add('vqv-sample-hint');
      } else {
        el.classList.remove('vqv-sample-hint');
      }
    }, true);

    document.addEventListener('input', function (e) {
      const el = e && e.target;
      if (!isSampleHintManagedTarget(el)) return;
      if (el.tagName === 'INPUT') {
        if (el.value.trim() !== '') {
          el.classList.remove('vqv-sample-hint');
        } else if (document.activeElement !== el) {
          el.classList.add('vqv-sample-hint');
        }
      }
      if (!isRestoring && !(el.dataset && el.dataset.vqvApplyingSample === '1')) {
        const hostForm = el.closest && el.closest('#tv-form, #doso-form, #nt-form, #ktls-form');
        if (hostForm) {
          hostForm.dataset.vqvUserEdited = 'true';
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
          if (hostForm.id === 'tv-form') userModifiedForm = true;
        }
      }
    }, true);

    document.addEventListener('change', function (e) {
      const el = e && e.target;
      if (!isSampleHintManagedTarget(el)) return;
      if (!isRestoring && !(el.dataset && el.dataset.vqvApplyingSample === '1')) {
        if (el.tagName === 'SELECT') {
          el.classList.remove('tv-dflt', 'vqv-sample-dflt');
        } else if (el.tagName === 'INPUT') {
          if (el.value.trim() !== '') {
            el.classList.remove('vqv-sample-hint');
          } else if (document.activeElement !== el) {
            const hint = (el.dataset && el.dataset.vqvSample) || (el.getAttribute && el.getAttribute('data-vqv-sample')) || '';
            if (hint && !el.placeholder) el.placeholder = hint;
            el.classList.add('vqv-sample-hint');
          }
        }
        const hostForm = el.closest && el.closest('#tv-form, #doso-form, #nt-form, #ktls-form');
        if (hostForm) {
          hostForm.dataset.vqvUserEdited = 'true';
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
          if (hostForm.id === 'tv-form') userModifiedForm = true;
        }
      }
    }, true);
  }

  function isSampleChartState(formEl) {
    if (typeof document === 'undefined') return false;
    let form = null;
    if (typeof formEl === 'string') {
      form = resolveSampleFieldEl(formEl, null);
    } else if (formEl && formEl.nodeType === 1) {
      form = formEl;
    } else {
      form = document.getElementById('tv-form') ||
        document.getElementById('doso-form') ||
        document.getElementById('nt-form') ||
        document.getElementById('ktls-form');
    }
    if (!form) return false;

    if (form._vqv_sample_cfg) {
      const cfg = form._vqv_sample_cfg;
      if (form.dataset && form.dataset.vqvUserEdited === 'true') return false;
      for (let i = 0; i < cfg.inputFields.length; i++) {
        const f = cfg.inputFields[i];
        if (f.el && f.el.value && f.el.value.trim() !== '') return false;
      }
      for (let j = 0; j < cfg.selectFields.length; j++) {
        const s = cfg.selectFields[j];
        if (!s.el) continue;
        if (!s.el.classList.contains('vqv-sample-dflt') && !s.el.classList.contains('tv-dflt')) {
          return false;
        }
        if (s.sample !== undefined && s.sample !== '' && String(s.el.value) !== String(s.sample)) {
          return false;
        }
      }
      return true;
    }

    if (form.id === 'tv-form') {
      if (form.dataset && form.dataset.vqvUserEdited === 'true') return false;
      const inputIds = ['tv-name', 'tv-view-year', 'tv-namxem', 'tv-d', 'tv-day', 'tv-m', 'tv-month', 'tv-y', 'tv-year', 'tv-ld', 'tv-lm', 'tv-ly'];
      for (let i = 0; i < inputIds.length; i++) {
        const inp = document.getElementById(inputIds[i]);
        if (inp && inp.value && inp.value.trim() !== '') return false;
      }
      const genderEl = document.getElementById('tv-gender');
      if (genderEl && genderEl.value !== '' && genderEl.value !== '1') return false;
      const tH = document.getElementById('tv-time-h');
      const tM = document.getElementById('tv-time-m');
      const lTime = document.getElementById('tv-ltime');
      if (tH && ((!tH.classList.contains('tv-dflt') && !tH.classList.contains('vqv-sample-dflt')) || (tH.value !== '' && tH.value !== '23'))) return false;
      if (tM && ((!tM.classList.contains('tv-dflt') && !tM.classList.contains('vqv-sample-dflt')) || (tM.value !== '' && tM.value !== '35'))) return false;
      if (lTime && ((!lTime.classList.contains('tv-dflt') && !lTime.classList.contains('vqv-sample-dflt')) || (lTime.value !== '' && lTime.value !== '23'))) return false;
      const kvlEl = document.getElementById('tv-kvl-tvvn');
      const showLuuEl = document.getElementById('tv-show-luu');
      const leapEl = document.getElementById('tv-leap');
      if ((kvlEl && kvlEl.checked) || (showLuuEl && showLuuEl.checked) || (leapEl && leapEl.checked)) return false;
      return true;
    }

    if (form.dataset && form.dataset.vqvUserEdited === 'true') return false;
    const inputs = form.querySelectorAll('input[data-vqv-sample], input.vqv-sample-hint');
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].value && inputs[i].value.trim() !== '') return false;
    }
    const selects = form.querySelectorAll('select.tv-dflt, select.vqv-sample-dflt');
    if (selects.length === 0 && inputs.length === 0) return false;
    return true;
  }

  function initTvFormSampleHints() {
    if (typeof document === 'undefined') return;
    const form = document.getElementById('tv-form');
    if (!form) return;
    ensureSampleHintStyles();
    ensureGlobalSampleHintListeners();

    const defaults = [
      ['tv-name', 'Bạn'],
      ['tv-view-year', '2026'],
      ['tv-namxem', '2026'],
      ['tv-d', '5'],
      ['tv-day', '5'],
      ['tv-m', '8'],
      ['tv-month', '8'],
      ['tv-y', '1968'],
      ['tv-year', '1968'],
      ['tv-ld', '13'],
      ['tv-lm', '7'],
      ['tv-ly', '1968']
    ];
    for (let i = 0; i < defaults.length; i++) {
      const el = document.getElementById(defaults[i][0]);
      if (!el) continue;
      const defVal = defaults[i][1];
      if (!el.getAttribute('data-vqv-sample')) {
        el.dataset.vqvSample = el.placeholder || defVal;
        el.setAttribute('data-vqv-sample', el.dataset.vqvSample);
      }
      if (!el.placeholder && document.activeElement !== el) {
        el.placeholder = el.dataset.vqvSample || defVal;
      }
      if (el.value.trim() === '') {
        el.classList.add('vqv-sample-hint');
      } else {
        el.classList.remove('vqv-sample-hint');
      }
    }

    const selectIds = ['tv-time-h', 'tv-time-m', 'tv-ltime'];
    const isFresh = isSampleChartState(form) || (form.dataset.vqvUserEdited !== 'true' && !userModifiedForm);
    for (let j = 0; j < selectIds.length; j++) {
      const sel = document.getElementById(selectIds[j]);
      if (!sel) continue;
      if (isFresh && (sel.classList.contains('tv-dflt') || sel.id === 'tv-ltime')) {
        if ((sel.id === 'tv-time-h' && sel.value === '23') ||
            (sel.id === 'tv-time-m' && sel.value === '35') ||
            (sel.id === 'tv-ltime' && sel.value === '23')) {
          sel.classList.add('tv-dflt', 'vqv-sample-dflt');
        }
      }
    }
  }

  function attachSampleHintForm(cfg) {
    if (typeof document === 'undefined' || !cfg || typeof cfg !== 'object') return null;
    ensureSampleHintStyles();
    ensureGlobalSampleHintListeners();

    const formEl = resolveSampleFieldEl(cfg.form, null);
    if (!formEl) return null;

    if (formEl._vqv_sample_ctrl && typeof formEl._vqv_sample_ctrl.destroy === 'function') {
      formEl._vqv_sample_ctrl.destroy();
    }

    const inputFields = [];
    const selectFields = [];
    const seenEls = new Set();

    function addFieldEntry(el, sampleVal, forceIsSelect) {
      if (!el || seenEls.has(el)) return;
      seenEls.add(el);
      const isSel = forceIsSelect || el.tagName === 'SELECT';
      const sampleStr = (sampleVal !== undefined && sampleVal !== null) ? String(sampleVal) : '';
      if (isSel) {
        if (sampleStr !== '') {
          el.dataset.vqvSample = sampleStr;
          el.setAttribute('data-vqv-sample', sampleStr);
        }
        selectFields.push({ el: el, sample: sampleStr });
      } else {
        const effectiveSample = sampleStr || el.getAttribute('data-vqv-sample') || el.placeholder || '';
        if (effectiveSample !== '') {
          el.dataset.vqvSample = effectiveSample;
          el.setAttribute('data-vqv-sample', effectiveSample);
          if (!el.placeholder && document.activeElement !== el) {
            el.placeholder = effectiveSample;
          }
        }
        inputFields.push({ el: el, sample: effectiveSample });
      }
    }

    if (Array.isArray(cfg.fields)) {
      cfg.fields.forEach(function (item) {
        if (!item) return;
        const el = resolveSampleFieldEl(item.el || item.id || item.selector, formEl);
        addFieldEntry(el, item.sample !== undefined ? item.sample : item.defaultValue, Boolean(item.isSelect));
      });
    } else if (cfg.fields && typeof cfg.fields === 'object') {
      Object.keys(cfg.fields).forEach(function (key) {
        const val = cfg.fields[key];
        if (val && typeof val === 'object' && val.nodeType !== 1) {
          const el = resolveSampleFieldEl(val.el || key, formEl);
          addFieldEntry(el, val.sample !== undefined ? val.sample : val.defaultValue, Boolean(val.isSelect));
        } else {
          const el = resolveSampleFieldEl(key, formEl);
          addFieldEntry(el, val, false);
        }
      });
    }

    if (Array.isArray(cfg.selects)) {
      cfg.selects.forEach(function (selItem) {
        if (selItem && typeof selItem === 'object' && selItem.nodeType !== 1) {
          const el = resolveSampleFieldEl(selItem.el || selItem.id || selItem.selector, formEl);
          addFieldEntry(el, selItem.sample !== undefined ? selItem.sample : selItem.defaultValue, true);
        } else {
          const el = resolveSampleFieldEl(selItem, formEl);
          addFieldEntry(el, el ? (el.getAttribute('data-vqv-sample') || el.value) : '', true);
        }
      });
    }

    if (cfg.selectDefaults && typeof cfg.selectDefaults === 'object') {
      Object.keys(cfg.selectDefaults).forEach(function (key) {
        const el = resolveSampleFieldEl(key, formEl);
        addFieldEntry(el, cfg.selectDefaults[key], true);
      });
    }

    formEl._vqv_sample_cfg = {
      inputFields: inputFields,
      selectFields: selectFields,
      onUserEdit: typeof cfg.onUserEdit === 'function' ? cfg.onUserEdit : null
    };

    const isTvForm = formEl.id === 'tv-form';

    function applySampleState(isSample, valuesMap) {
      const flag = Boolean(isSample);
      inputFields.forEach(function (f) {
        const el = f.el;
        if (!el) return;
        el.dataset.vqvApplyingSample = '1';
        try {
          if (f.sample !== '') {
            el.dataset.vqvSample = f.sample;
            el.setAttribute('data-vqv-sample', f.sample);
          }
          if (flag) {
            el.value = '';
            if (f.sample !== '' && document.activeElement !== el) {
              el.placeholder = f.sample;
            }
            el.classList.add('vqv-sample-hint');
          } else {
            if (valuesMap && typeof valuesMap === 'object') {
              const overrideVal = (el.id && valuesMap[el.id] !== undefined) ? valuesMap[el.id] : undefined;
              if (overrideVal !== undefined) el.value = String(overrideVal);
            }
            if (f.sample !== '' && !el.placeholder && document.activeElement !== el) {
              el.placeholder = f.sample;
            }
            if (el.value.trim() !== '') {
              el.classList.remove('vqv-sample-hint');
            } else {
              el.classList.add('vqv-sample-hint');
            }
          }
        } finally {
          delete el.dataset.vqvApplyingSample;
        }
      });

      selectFields.forEach(function (s) {
        const el = s.el;
        if (!el) return;
        el.dataset.vqvApplyingSample = '1';
        try {
          if (flag) {
            if (s.sample !== '') {
              for (let i = 0; i < el.options.length; i++) {
                if (String(el.options[i].value) === String(s.sample)) {
                  el.value = String(s.sample);
                  break;
                }
              }
            }
            el.classList.add('vqv-sample-dflt');
            if (isTvForm || el.id.indexOf('tv-') === 0) el.classList.add('tv-dflt');
          } else {
            if (valuesMap && typeof valuesMap === 'object' && el.id && valuesMap[el.id] !== undefined) {
              el.value = String(valuesMap[el.id]);
            }
            el.classList.remove('vqv-sample-dflt', 'tv-dflt');
          }
        } finally {
          delete el.dataset.vqvApplyingSample;
        }
      });

      if (flag) {
        formEl.dataset.vqvUserEdited = 'false';
        if (isTvForm) {
          userModifiedForm = false;
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = false;
        }
      }
    }

    function syncFromValues() {
      inputFields.forEach(function (f) {
        const el = f.el;
        if (!el) return;
        if (el.value.trim() !== '') {
          el.classList.remove('vqv-sample-hint');
        } else {
          if (f.sample !== '' && !el.placeholder && document.activeElement !== el) {
            el.placeholder = f.sample;
          }
          el.classList.add('vqv-sample-hint');
        }
      });
    }

    function onFormEdit(e) {
      const target = e && e.target;
      if (!target || isRestoring || (target.dataset && target.dataset.vqvApplyingSample === '1')) return;
      if (e.type === 'change' && target.tagName === 'SELECT') {
        target.classList.remove('vqv-sample-dflt', 'tv-dflt');
      }
      formEl.dataset.vqvUserEdited = 'true';
      if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
      if (isTvForm) userModifiedForm = true;
      if (formEl._vqv_sample_cfg && formEl._vqv_sample_cfg.onUserEdit) {
        try { formEl._vqv_sample_cfg.onUserEdit(target, e); } catch (err) {}
      }
    }

    formEl.addEventListener('input', onFormEdit);
    formEl.addEventListener('change', onFormEdit);

    if (cfg.isSample !== undefined) {
      applySampleState(Boolean(cfg.isSample));
    } else {
      syncFromValues();
    }

    const ctrl = {
      applySampleState: applySampleState,
      syncFromValues: syncFromValues,
      isSampleState: function () { return isSampleChartState(formEl); },
      markUserEdited: function () {
        formEl.dataset.vqvUserEdited = 'true';
        if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
        if (isTvForm) userModifiedForm = true;
      },
      resetUserEdited: function () {
        formEl.dataset.vqvUserEdited = 'false';
        if (isTvForm) {
          userModifiedForm = false;
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = false;
        }
      },
      readField: readFieldOrSample,
      destroy: function () {
        formEl.removeEventListener('input', onFormEdit);
        formEl.removeEventListener('change', onFormEdit);
        delete formEl._vqv_sample_cfg;
        delete formEl._vqv_sample_ctrl;
      }
    };
    formEl._vqv_sample_ctrl = ctrl;
    return ctrl;
  }

  // Synchronize #tv-time <-> (#tv-time-h, #tv-time-m) and active Solar <-> Lunar inputs before reading or running #tv-form
  function syncTvFormCalendars() {
    if (!hasTvChartForm()) return;
    const form = document.getElementById('tv-form');
    const solarRow = document.getElementById('tv-solar-row');
    const lunarRow = document.getElementById('tv-lunar-row');
    const sD = document.getElementById('tv-d');
    const sM = document.getElementById('tv-m');
    const sY = document.getElementById('tv-y');
    const sTime = document.getElementById('tv-time') || document.getElementById('tv-gio');
    const tH = document.getElementById('tv-time-h');
    const tM = document.getElementById('tv-time-m');
    const lD = document.getElementById('tv-ld');
    const lM = document.getElementById('tv-lm');
    const lY = document.getElementById('tv-ly');
    const lLeap = document.getElementById('tv-leap');
    const lTime = document.getElementById('tv-ltime');

    if (tH && tM && sTime && tH.value !== '' && tM.value !== '') {
      const hh = toFiniteInt(tH.value);
      const mm = toFiniteInt(tM.value);
      if (hh !== null && mm !== null) {
        sTime.value = pad2(Math.max(0, Math.min(23, hh))) + ':' + pad2(Math.max(0, Math.min(59, mm)));
      }
    }

    const isLunar = (form && form.classList.contains('pa5-cal-lunar')) ||
                    (lunarRow && lunarRow.classList.contains('active-cal'));

    if (isLunar && lD && lM && lY) {
      const ld = toFiniteInt(readFieldOrSample(lD, 13)) || 13;
      const lm = toFiniteInt(readFieldOrSample(lM, 7)) || 7;
      const ly = toFiniteInt(readFieldOrSample(lY, 1968)) || 1968;
      const leap = lLeap ? !!lLeap.checked : false;
      const lHour = (lTime && lTime.value !== '') ? (toFiniteInt(lTime.value) ?? 23) : 23;
      if (isValidLunarYMD(ld, lm, ly)) {
        const S = lunarToSolarWithHour(ld, lm, ly, leap, lHour);
        if (sD && sM && sY) {
          if (lD.value || lM.value || lY.value) {
            sD.value = String(S.d);
            sM.value = String(S.m);
            sY.value = String(S.y);
            sD.classList.remove('vqv-sample-hint');
            sM.classList.remove('vqv-sample-hint');
            sY.classList.remove('vqv-sample-hint');
          } else {
            sD.dataset.vqvSample = String(S.d); sD.setAttribute('data-vqv-sample', String(S.d));
            sM.dataset.vqvSample = String(S.m); sM.setAttribute('data-vqv-sample', String(S.m));
            sY.dataset.vqvSample = String(S.y); sY.setAttribute('data-vqv-sample', String(S.y));
            if (document.activeElement !== sD) sD.placeholder = String(S.d);
            if (document.activeElement !== sM) sM.placeholder = String(S.m);
            if (document.activeElement !== sY) sY.placeholder = String(S.y);
          }
        }
        if (sTime) {
          const curParts = (sTime.value || '00:00').split(':');
          const curH = toFiniteInt(curParts[0]) ?? 0;
          if (hourToLunarVal(curH) !== String(lHour)) {
            const nextM = (lHour === 0 || lHour === 23) ? 30 : 0;
            sTime.value = pad2(lHour) + ':' + pad2(nextM);
            if (tH) tH.value = String(lHour);
            if (tM) tM.value = String(nextM);
          }
        }
      }
    } else if (sD && sM && sY) {
      const d = toFiniteInt(readFieldOrSample(sD, 5)) || 5;
      const m = toFiniteInt(readFieldOrSample(sM, 8)) || 8;
      const y = toFiniteInt(readFieldOrSample(sY, 1968)) || 1968;
      const tParts = ((sTime && sTime.value) || '23:35').split(':');
      const gio = toFiniteInt(tParts[0]) ?? 0;
      if (isValidSolarYMD(d, m, y)) {
        const L = solarToLunarWithHour(d, m, y, gio);
        if (L && L.d && lD && lM && lY) {
          if (sD.value || sM.value || sY.value) {
            lD.value = String(L.d);
            lM.value = String(L.m);
            lY.value = String(L.y);
            lD.classList.remove('vqv-sample-hint');
            lM.classList.remove('vqv-sample-hint');
            lY.classList.remove('vqv-sample-hint');
          } else {
            lD.dataset.vqvSample = String(L.d); lD.setAttribute('data-vqv-sample', String(L.d));
            lM.dataset.vqvSample = String(L.m); lM.setAttribute('data-vqv-sample', String(L.m));
            lY.dataset.vqvSample = String(L.y); lY.setAttribute('data-vqv-sample', String(L.y));
            if (document.activeElement !== lD) lD.placeholder = String(L.d);
            if (document.activeElement !== lM) lM.placeholder = String(L.m);
            if (document.activeElement !== lY) lY.placeholder = String(L.y);
          }
          if (lLeap) lLeap.checked = !!L.leap;
          if (lTime) lTime.value = hourToLunarVal(gio);
        }
      }
    }
  }

  function isTvFormDateReadyForSave() {
    if (!hasTvChartForm()) return false;
    const form = document.getElementById('tv-form');
    const lunarRow = document.getElementById('tv-lunar-row');
    const isLunar = (form && form.classList.contains('pa5-cal-lunar')) ||
                    (lunarRow && lunarRow.classList.contains('active-cal'));
    const dEl = document.getElementById(isLunar ? 'tv-ld' : 'tv-d');
    const mEl = document.getElementById(isLunar ? 'tv-lm' : 'tv-m');
    const yEl = document.getElementById(isLunar ? 'tv-ly' : 'tv-y');
    const dMax = isLunar ? 30 : 31;
    if (dEl && dEl.value.trim() !== '') {
      const dv = toFiniteInt(dEl.value);
      if (dv === null || dv < 1 || dv > dMax) return false;
    }
    if (mEl && mEl.value.trim() !== '') {
      const mv = toFiniteInt(mEl.value);
      if (mv === null || mv < 1 || mv > 12) return false;
    }
    if (yEl && yEl.value.trim() !== '') {
      const yv = toFiniteInt(yEl.value);
      if (yv === null || yv < 1800 || yv > 2200) return false;
    }
    const vyEl = document.getElementById('tv-view-year') || document.getElementById('tv-namxem');
    if (vyEl && vyEl.value.trim() !== '') {
      const vy = toFiniteInt(vyEl.value);
      if (vy === null || vy < 1800 || vy > 2200) return false;
    }
    return true;
  }

  function saveActiveChart(customData, opts) {
    try {
      // If explicit customData was passed on a page without #tv-form, save it directly
      if (customData && typeof customData === 'object' && !hasTvChartForm()) {
        return saveUnifiedProfile(customData, opts);
      }
      // Guard: never fabricate or re-stamp #tv-form values on pages that do NOT have #tv-form!
      if (!hasTvChartForm()) {
        return getUnifiedProfile();
      }
      if (!customData && !isTvFormDateReadyForSave()) {
        return getUnifiedProfile();
      }

      syncTvFormCalendars();

      const form = document.getElementById('tv-form');
      const nameEl = document.getElementById('tv-name');
      const genderEl = document.getElementById('tv-gender');
      const viewYearEl = document.getElementById('tv-view-year') || document.getElementById('tv-namxem');
      const bangThEl = document.getElementById('tv-bang-th');
      const dEl = document.getElementById('tv-d');
      const mEl = document.getElementById('tv-m');
      const yEl = document.getElementById('tv-y');
      const timeHEl = document.getElementById('tv-time-h');
      const timeMEl = document.getElementById('tv-time-m');
      const timeEl = document.getElementById('tv-time') || document.getElementById('tv-gio');
      const ldEl = document.getElementById('tv-ld');
      const lmEl = document.getElementById('tv-lm');
      const lyEl = document.getElementById('tv-ly');
      const leapEl = document.getElementById('tv-leap');
      const ltimeEl = document.getElementById('tv-ltime');
      const kvlEl = document.getElementById('tv-kvl-tvvn');
      const showLuuEl = document.getElementById('tv-show-luu');
      const lunarRow = document.getElementById('tv-lunar-row');

      const isLunar = (customData && customData.calMode)
        ? (customData.calMode === 'lunar')
        : ((form && form.classList.contains('pa5-cal-lunar')) || !!(lunarRow && lunarRow.classList.contains('active-cal')));
      const calMode = isLunar ? 'lunar' : 'solar';

      // Safe 00:00 midnight parsing (never use || on hour 0)
      let timeH = (timeHEl && timeHEl.value !== '') ? toFiniteInt(timeHEl.value) : null;
      let timeM = (timeMEl && timeMEl.value !== '') ? toFiniteInt(timeMEl.value) : null;
      const rawTimeVal = (timeEl && timeEl.value) ? timeEl.value.trim() : '23:35';
      if (timeH === null || timeM === null) {
        const parts = rawTimeVal.split(':');
        if (timeH === null) timeH = toFiniteInt(parts[0]);
        if (timeM === null) timeM = toFiniteInt(parts[1]);
      }
      if (timeH === null) timeH = 23;
      if (timeM === null) timeM = 0;
      timeH = Math.max(0, Math.min(23, timeH));
      timeM = Math.max(0, Math.min(59, timeM));

      // Authoritative name from DOM input: if #tv-name is cleared/empty, reset to 'Bạn' instead of resurrecting stale existing.name!
      let rawName = 'Bạn';
      if (customData && customData.name !== undefined) {
        rawName = customData.name;
      } else if (nameEl) {
        rawName = nameEl.value.trim() || 'Bạn';
      }
      if (isPlaceholderSubjectName(rawName)) {
        rawName = 'Bạn';
      }

      let rawGender = 1;
      if (customData && customData.gender !== undefined) {
        rawGender = normalizeGenderFemale(customData.gender) ? 0 : 1;
      } else if (genderEl && genderEl.value !== '') {
        rawGender = normalizeGenderFemale(genderEl.value) ? 0 : 1;
      }

      const viewYear = (viewYearEl && readFieldOrSample(viewYearEl, 2026))
        ? (toFiniteInt(readFieldOrSample(viewYearEl, 2026)) || 2026)
        : 2026;
      const bangTH = (bangThEl && bangThEl.value === 'pho') ? 'pho' : 'luong';

      const dVal = dEl ? (toFiniteInt(readFieldOrSample(dEl, 5)) || 5) : 5;
      const mVal = mEl ? (toFiniteInt(readFieldOrSample(mEl, 8)) || 8) : 8;
      const yVal = yEl ? (toFiniteInt(readFieldOrSample(yEl, 1968)) || 1968) : 1968;

      const ldVal = ldEl ? (toFiniteInt(readFieldOrSample(ldEl, 13)) || 13) : 13;
      const lmVal = lmEl ? (toFiniteInt(readFieldOrSample(lmEl, 7)) || 7) : 7;
      const lyVal = lyEl ? (toFiniteInt(readFieldOrSample(lyEl, 1968)) || 1968) : 1968;
      const leapVal = leapEl ? !!leapEl.checked : false;
      const ltimeVal = (ltimeEl && ltimeEl.value !== '')
        ? (toFiniteInt(ltimeEl.value) ?? parseInt(hourToLunarVal(timeH), 10))
        : parseInt(hourToLunarVal(timeH), 10);

      // ONLY mark isUserSubmitted: true when user actually modified form or non-sample values exist
      const isSampleNow = isSampleChartState(form);
      const userEditedFlag = Boolean(
        userModifiedForm ||
        (typeof window !== 'undefined' && window.__VQV_USER_EDITED_FORM) ||
        (form && form.dataset && form.dataset.vqvUserEdited === 'true')
      );
      let resolvedUserSubmitted = userEditedFlag || !isSampleNow;
      if (customData && typeof customData === 'object') {
        if (customData.isUserSubmitted !== undefined) {
          resolvedUserSubmitted = Boolean(customData.isUserSubmitted);
        } else if (
          (customData.name !== undefined && !isPlaceholderSubjectName(customData.name)) ||
          (customData.d !== undefined && toFiniteInt(customData.d) !== 5) ||
          (customData.m !== undefined && toFiniteInt(customData.m) !== 8) ||
          (customData.y !== undefined && toFiniteInt(customData.y) !== 1968) ||
          (customData.gender !== undefined && (normalizeGenderFemale(customData.gender) ? 0 : 1) !== 1) ||
          (customData.viewYear !== undefined && toFiniteInt(customData.viewYear) !== 2026)
        ) {
          resolvedUserSubmitted = true;
        }
      }

      const payload = {
        name: rawName,
        gender: rawGender,
        viewYear: viewYear,
        bangTH: bangTH,
        calMode: calMode,
        d: dVal,
        m: mVal,
        y: yVal,
        timeH: timeH,
        timeM: timeM,
        time: pad2(timeH) + ':' + pad2(timeM),
        ld: ldVal,
        lm: lmVal,
        ly: lyVal,
        leap: leapVal,
        ltime: ltimeVal,
        kvlMode: kvlEl ? !!kvlEl.checked : false,
        showLuu: showLuuEl ? !!showLuuEl.checked : false,
        isUserSubmitted: resolvedUserSubmitted
      };

      if (customData && typeof customData === 'object') {
        Object.assign(payload, customData);
      }

      return saveUnifiedProfile(payload, Object.assign({ skipApplyName: true }, opts || {}));
    } catch (e) {
      return null;
    }
  }

  function triggerRun() {
    let executed = false;

    syncTvFormCalendars();

    // 1. Chạy duy nhất 1 luồng lập lá số (ưu tiên window.run) để tránh bão tv:render
    if (typeof window.run === 'function') {
      try {
        window.run();
        executed = true;
      } catch (e) {
        console.warn('VQV: window.run error', e);
      }
    }

    // 2. Fallback: Dispatch submit event on #tv-form
    if (!executed) {
      const form = document.getElementById('tv-form') || document.querySelector('.tv-ctrl');
      if (form) {
        try {
          const submitEvt = new Event('submit', { bubbles: true, cancelable: true });
          form.dispatchEvent(submitEvt);
          executed = true;
        } catch (e) {}
      }
    }

    // 3. Fallback: Click primary submit button
    if (!executed) {
      const btn = document.querySelector('#tv-form button[type="submit"]') ||
                  document.getElementById('tv-btn-run') ||
                  document.querySelector('.tv-btn-primary');
      if (btn && btn.click) {
        try {
          btn.click();
          executed = true;
        } catch (e) {}
      }
    }

    // 4. Fallback: trigger tv:render if window.TV_R exists and chưa chạy run()
    if (!executed && window.TV_R) {
      try {
        document.dispatchEvent(new Event('tv:render'));
      } catch (e) {}
    }

    setTimeout(applyViewerName, 80);
    return executed;
  }

  function buildChartRestoreSig(c) {
    if (!c) return '';
    return [
      c.name || 'Bạn',
      c.gender,
      c.calMode,
      c.d, c.m, c.y,
      c.timeH, c.timeM,
      c.ld, c.lm, c.ly, c.leap ? 1 : 0, c.ltime,
      c.viewYear,
      c.bangTH,
      c.kvlMode ? 1 : 0
    ].join('|');
  }

  // Hydrate auxiliary non-#tv-form pages such as xem-ngay-tot.html (#nt-birthyear)
  function hydrateAuxPageInputs(cached) {
    if (!cached || typeof document === 'undefined') return;
    // xem-ngay-tot.html has select#nt-birthyear and NO #nt-form (noi-truyen has #nt-form)
    const ntBirthYearSel = document.getElementById('nt-birthyear');
    if (ntBirthYearSel && !document.getElementById('nt-form')) {
      const targetYear = cached.ly || cached.y;
      if (Number.isFinite(targetYear) && targetYear >= 1900 && targetYear <= 2100) {
        let hasOpt = false;
        for (let i = 0; i < ntBirthYearSel.options.length; i++) {
          if (String(ntBirthYearSel.options[i].value) === String(targetYear)) {
            hasOpt = true;
            break;
          }
        }
        if (!hasOpt) {
          const opt = document.createElement('option');
          opt.value = String(targetYear);
          opt.textContent = 'Năm ' + targetYear;
          ntBirthYearSel.appendChild(opt);
        }
        if (String(ntBirthYearSel.value) !== String(targetYear)) {
          ntBirthYearSel.value = String(targetYear);
          try {
            ntBirthYearSel.dispatchEvent(new Event('change', { bubbles: true }));
          } catch (e) {}
        }
      }
    }
  }

  function restoreActiveChart(forceRun) {
    try {
      ensureSampleHintStyles();
      ensureGlobalSampleHintListeners();
      const cached = getUnifiedProfile();
      if (!cached) {
        if (hasTvChartForm()) initTvFormSampleHints();
        return false;
      }

      if (!hasTvChartForm()) {
        hydrateAuxPageInputs(cached);
        return false;
      }

      const form = document.getElementById('tv-form');
      if (!form) {
        if (restoreAttempts < 8) {
          restoreAttempts++;
          clearTimeout(restoreRetryTimer);
          restoreRetryTimer = setTimeout(() => restoreActiveChart(forceRun), 50);
        }
        return false;
      }

      const solD = cached.d;
      const solM = cached.m;
      const solY = cached.y;
      const hVal = cached.timeH;
      const mVal = cached.timeM;
      const solTime = cached.time;

      const isDefaultChart = (!cached.isUserSubmitted) &&
        isPlaceholderSubjectName(cached.name) &&
        solD === 5 && solM === 8 && solY === 1968 &&
        hVal === 23 && (mVal === 35 || (cached.calMode === 'lunar' && mVal === 30)) &&
        cached.gender === 1 &&
        cached.viewYear === 2026;

      const targetSig = buildChartRestoreSig(cached);
      const alreadyHydrated = !forceRun && lastRestoredSig === targetSig && !!window.TV_R;

      isRestoring = true;

      // 1. Name & Gender
      const nameEl = document.getElementById('tv-name');
      if (nameEl) {
        nameEl.dataset.vqvSample = 'Bạn';
        nameEl.setAttribute('data-vqv-sample', 'Bạn');
        if (!isDefaultChart && !isPlaceholderSubjectName(cached.name)) {
          nameEl.value = cached.name.trim();
          nameEl.classList.remove('vqv-sample-hint');
        } else {
          nameEl.value = '';
          nameEl.classList.add('vqv-sample-hint');
        }
        if (document.activeElement !== nameEl) nameEl.placeholder = 'Bạn';
      }

      const genderEl = document.getElementById('tv-gender');
      if (genderEl && cached.gender !== undefined) {
        genderEl.value = cached.gender === 0 ? '0' : '1';
      }

      // 2. View Year & Tu Hoa mode
      const viewYearEl = document.getElementById('tv-view-year') || document.getElementById('tv-namxem');
      if (viewYearEl) {
        viewYearEl.dataset.vqvSample = '2026';
        viewYearEl.setAttribute('data-vqv-sample', '2026');
        if (isDefaultChart) {
          viewYearEl.value = '';
          viewYearEl.classList.add('vqv-sample-hint');
        } else if (cached.viewYear) {
          viewYearEl.value = String(cached.viewYear);
          viewYearEl.classList.remove('vqv-sample-hint');
        }
        if (document.activeElement !== viewYearEl) viewYearEl.placeholder = '2026';
      }

      const bangThEl = document.getElementById('tv-bang-th');
      if (bangThEl && (cached.bangTH || cached.bang)) {
        bangThEl.value = cached.bangTH || cached.bang;
      }

      // 3. Solar inputs (safe for 00:00 midnight hour/minute)
      const sD = document.getElementById('tv-d') || document.getElementById('tv-day');
      const sM = document.getElementById('tv-m') || document.getElementById('tv-month');
      const sY = document.getElementById('tv-y') || document.getElementById('tv-year');
      const sTime = document.getElementById('tv-time') || document.getElementById('tv-gio');
      const tH = document.getElementById('tv-time-h');
      const tM = document.getElementById('tv-time-m');

      if (sD) {
        sD.dataset.vqvSample = '5';
        sD.setAttribute('data-vqv-sample', '5');
        if (isDefaultChart) { sD.value = ''; sD.classList.add('vqv-sample-hint'); }
        else if (solD) { sD.value = String(solD); sD.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== sD) sD.placeholder = '5';
      }
      if (sM) {
        sM.dataset.vqvSample = '8';
        sM.setAttribute('data-vqv-sample', '8');
        if (isDefaultChart) { sM.value = ''; sM.classList.add('vqv-sample-hint'); }
        else if (solM) { sM.value = String(solM); sM.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== sM) sM.placeholder = '8';
      }
      if (sY) {
        sY.dataset.vqvSample = '1968';
        sY.setAttribute('data-vqv-sample', '1968');
        if (isDefaultChart) { sY.value = ''; sY.classList.add('vqv-sample-hint'); }
        else if (solY) { sY.value = String(solY); sY.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== sY) sY.placeholder = '1968';
      }
      if (sTime && solTime) { sTime.value = solTime; }

      if (tH && tM) {
        if (tH.options.length === 0) {
          for (let i = 0; i < 24; i++) tH.add(new Option(pad2(i), i));
        }
        if (tM.options.length === 0) {
          for (let i = 0; i < 60; i++) tM.add(new Option(pad2(i), i));
        }
        tH.value = String(hVal);
        tM.value = String(mVal);
        if (isDefaultChart) {
          tH.classList.add('tv-dflt', 'vqv-sample-dflt');
          tM.classList.add('tv-dflt', 'vqv-sample-dflt');
        } else {
          tH.classList.remove('tv-dflt', 'vqv-sample-dflt');
          tM.classList.remove('tv-dflt', 'vqv-sample-dflt');
        }
      }

      // 4. Lunar inputs
      const lD = document.getElementById('tv-ld');
      const lM = document.getElementById('tv-lm');
      const lY = document.getElementById('tv-ly');
      const lLeap = document.getElementById('tv-leap');
      const lTime = document.getElementById('tv-ltime');

      const lunD = cached.ld;
      const lunM = cached.lm;
      const lunY = cached.ly;
      const lunLeap = cached.leap;
      const lunTimeOpt = hourToLunarVal(cached.ltime !== undefined ? cached.ltime : hVal);

      if (lD) {
        lD.dataset.vqvSample = '13';
        lD.setAttribute('data-vqv-sample', '13');
        if (isDefaultChart) { lD.value = ''; lD.classList.add('vqv-sample-hint'); }
        else if (lunD) { lD.value = String(lunD); lD.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== lD) lD.placeholder = '13';
      }
      if (lM) {
        lM.dataset.vqvSample = '7';
        lM.setAttribute('data-vqv-sample', '7');
        if (isDefaultChart) { lM.value = ''; lM.classList.add('vqv-sample-hint'); }
        else if (lunM) { lM.value = String(lunM); lM.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== lM) lM.placeholder = '7';
      }
      if (lY) {
        lY.dataset.vqvSample = '1968';
        lY.setAttribute('data-vqv-sample', '1968');
        if (isDefaultChart) { lY.value = ''; lY.classList.add('vqv-sample-hint'); }
        else if (lunY) { lY.value = String(lunY); lY.classList.remove('vqv-sample-hint'); }
        if (document.activeElement !== lY) lY.placeholder = '1968';
      }
      if (lLeap) { lLeap.checked = !!lunLeap; }
      if (lTime) {
        lTime.value = lunTimeOpt;
        if (isDefaultChart) {
          lTime.classList.add('tv-dflt', 'vqv-sample-dflt');
        } else {
          lTime.classList.remove('tv-dflt', 'vqv-sample-dflt');
        }
      }

      // 5. Active calendar row toggle (Solar vs Lunar)
      const solarRow = document.getElementById('tv-solar-row');
      const lunarRow = document.getElementById('tv-lunar-row');
      const isLunarMode = cached.calMode === 'lunar';
      form.classList.toggle('pa5-cal-lunar', isLunarMode);
      form.classList.toggle('pa5-cal-solar', !isLunarMode);
      if (solarRow) solarRow.classList.toggle('active-cal', !isLunarMode);
      if (lunarRow) lunarRow.classList.toggle('active-cal', isLunarMode);
      document.querySelectorAll('.pa5-cal-pill').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-cal') === (isLunarMode ? 'lunar' : 'solar'));
      });
      if (window.VQV_PA5 && typeof window.VQV_PA5.setCalendarMode === 'function') {
        window.VQV_PA5.setCalendarMode(isLunarMode ? 'lunar' : 'solar');
      }

      // 6. Optional checkboxes
      const kvlEl = document.getElementById('tv-kvl-tvvn');
      if (kvlEl) kvlEl.checked = !!cached.kvlMode;

      const showLuuEl = document.getElementById('tv-show-luu');
      if (showLuuEl) {
        let userToggled = false;
        try {
          userToggled = sessionStorage.getItem('vqv_user_toggled_show_luu') === 'true' || !!cached.userToggledShowLuu;
        } catch (e) {}
        showLuuEl.checked = (userToggled && cached.showLuu !== undefined) ? !!cached.showLuu : false;
      }

      // 7. Trigger Calculation & Reading generation synchronously while isRestoring === true
      if (!alreadyHydrated && (!window.TV_R || !isDefaultChart || forceRun)) {
        triggerRun();
      }
      lastRestoredSig = targetSig;
      userModifiedForm = false;
      form.dataset.vqvUserEdited = 'false';
      if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = false;

      // Lightweight deferred check for subpage panels that initialize late
      setTimeout(() => {
        if (!userModifiedForm && (!window.TV_R || (!isDefaultChart && Number(window.TV_R.solar && window.TV_R.solar.y) !== Number(solY)))) {
          isRestoring = true;
          try { triggerRun(); } finally { isRestoring = false; }
        } else if (!isTongLuanContext()) {
          const m48Sub = document.getElementById('m48-sub');
          if (m48Sub && !m48Sub.textContent.trim() && window.TV_R) {
            try { document.dispatchEvent(new Event('tv:render')); } catch (e) {}
          }
        }
        applyViewerName();
      }, 220);

      return true;
    } catch (e) {
      return false;
    } finally {
      isRestoring = false;
    }
  }

  function getProfile() {
    const unified = getUnifiedProfile();
    const rawProf = safeParseStorageJson(typeof localStorage !== 'undefined' ? localStorage : null, PROFILE_KEY);
    if (!unified) {
      if (rawProf && typeof rawProf === 'object') {
        if (isPlaceholderSubjectName(rawProf.name)) rawProf.name = 'Bạn';
        return rawProf;
      }
      return null;
    }

    const sameCoords = !!(
      rawProf &&
      toFiniteInt(rawProf.birthDay) === unified.d &&
      toFiniteInt(rawProf.birthMonth) === unified.m &&
      toFiniteInt(rawProf.birthYear) === unified.y
    );

    return {
      name: isPlaceholderSubjectName(unified.name) ? 'Bạn' : unified.name,
      gender: unified.gender === 0 ? 'nu' : 'nam',
      calMode: unified.calMode,
      birthDay: unified.d,
      birthMonth: unified.m,
      birthYear: unified.y,
      birthHour: unified.time,
      timeH: unified.timeH,
      timeM: unified.timeM,
      hourIndex: Math.floor(((unified.timeH + 1) % 24) / 2),
      solarDate: unified.y + '-' + pad2(unified.m) + '-' + pad2(unified.d),
      timeString: unified.time,
      lunarDay: unified.ld,
      lunarMonth: unified.lm,
      lunarYear: unified.ly,
      lunarLeap: !!unified.leap,
      ltime: unified.ltime,
      viewYear: unified.viewYear,
      bangTH: unified.bangTH,
      kvlMode: unified.kvlMode,
      isDeceased: unified.isDeceased,
      cuc: (sameCoords && rawProf.cuc) ? rawProf.cuc : 3,
      cucTen: (sameCoords && rawProf.cucTen) ? rawProf.cucTen : 'Mộc tam cục',
      menh: (sameCoords && rawProf.menh) ? rawProf.menh : 'Dần',
      menhChi: (sameCoords && rawProf.menhChi) ? rawProf.menhChi : 'Dần',
      than: (sameCoords && rawProf.than) ? rawProf.than : 'Ngọ',
      thanCung: (sameCoords && rawProf.thanCung) ? rawProf.thanCung : 'Ngọ',
      updatedAt: unified.updatedAt
    };
  }

  function saveProfileState(customData, opts) {
    if (customData && typeof customData === 'object') {
      saveUnifiedProfile(customData, opts);
      return getProfile();
    }
    if (hasTvChartForm() && !isRestoring) {
      saveActiveChart(null, opts);
    }
    return getProfile();
  }

  function restoreProfileState() {
    restoreActiveChart();
    applyViewerName();
  }

  // 8. DYNAMIC NAME INJECTION & SANITIZATION ENGINE (F08)
  // Kiểm tra tên mặc định / placeholder không phải tên thật của người dùng
  function isPlaceholderSubjectName(raw) {
    if (typeof raw !== 'string') return true;
    const s = raw.trim();
    if (!s) return true;
    const low = s.toLowerCase();
    return low === 'đương số' || low === 'nguyễn văn a' || low === 'bạn' || low === 'nhật vượng';
  }

  // Trả về tên chủ lá số đã nhập hoặc 'Bạn' nếu rỗng / placeholder (hỗ trợ R hoặc fallback TV_R / profile)
  function getSubjectName(R) {
    if (typeof R === 'string') {
      return isPlaceholderSubjectName(R) ? 'Bạn' : R.trim();
    }
    const source = (R && typeof R === 'object') ? R : (typeof window !== 'undefined' ? window.TV_R : null);
    let raw = '';
    if (source && typeof source.name === 'string') {
      raw = source.name;
    } else if (!R) {
      const profile = getProfile();
      if (profile && typeof profile.name === 'string') raw = profile.name;
    }
    return isPlaceholderSubjectName(raw) ? 'Bạn' : raw.trim();
  }

  function formatNameWithHonorific(name, gender, isSentenceStart) {
    if (isPlaceholderSubjectName(name)) {
      return isSentenceStart ? 'Bạn' : 'bạn';
    }
    const cleanName = name.trim();
    const g = (typeof gender === 'string') ? gender.toLowerCase() : gender;
    const isMale = (g === 'nam' || g === 1 || g === '1');
    const isFemale = (g === 'nu' || g === 'nữ' || g === 0 || g === '0');

    if (isMale) {
      return (isSentenceStart ? 'Anh ' : 'anh ') + cleanName;
    }
    if (isFemale) {
      return (isSentenceStart ? 'Chị ' : 'chị ') + cleanName;
    }
    return (isSentenceStart ? 'Bạn ' : 'bạn ') + cleanName;
  }

  // Chèn tên chủ lá số vào các .vqv-person-name, ưu tiên đối tượng R tùy chọn nếu được truyền vào
  function applyViewerName(rootElement, R) {
    try {
      const profile = getProfile();
      let rawName = '';
      let currentGender = profile ? profile.gender : 'nam';
      if (R && typeof R === 'object') {
        rawName = (typeof R.name === 'string')
          ? R.name
          : ((profile && typeof profile.name === 'string') ? profile.name : '');
        if (R.gender !== undefined) {
          currentGender = R.gender;
        }
      } else {
        rawName = (profile && typeof profile.name === 'string') ? profile.name : '';
      }
      const currentName = !isPlaceholderSubjectName(rawName) ? rawName.trim() : '';

      let targetSpans = [];
      if (rootElement) {
        targetSpans = rootElement.querySelectorAll ? rootElement.querySelectorAll('.vqv-person-name') : [];
      } else if (isTongLuanPage && (document.getElementById('acc-root') || document.getElementById('pa5-tl-reading'))) {
        // Trên trang chủ / Tổng luận, chỉ cập nhật các vùng đang mở để tránh quét panel ẩn
        targetSpans = document.querySelectorAll('#tv-app .vqv-person-name, #acc-root .acc-item:not(.acc-closed) .vqv-person-name, #pa5-tl-reading .acc-item:not(.acc-closed) .vqv-person-name, #tv-phu .tp-body.open .vqv-person-name');
      } else {
        targetSpans = document.querySelectorAll('.vqv-person-name');
      }

      targetSpans.forEach(span => {
        const fmt = span.getAttribute('data-format') || 'honorific';
        // Ghi nhớ trạng thái viết hoa ban đầu vào span.dataset.vqvCap trước khi sửa textContent
        const cachedCap = span.dataset ? span.dataset.vqvCap : (span.getAttribute ? span.getAttribute('data-vqv-cap') : null);
        let isCapitalized;
        if (span.classList.contains('vqv-capitalize')) {
          isCapitalized = true;
          if (span.dataset) span.dataset.vqvCap = '1';
          else if (span.setAttribute) span.setAttribute('data-vqv-cap', '1');
        } else if (cachedCap === '1' || cachedCap === '0') {
          isCapitalized = cachedCap === '1';
        } else {
          const initTxt = (span.textContent || '').trim();
          isCapitalized = initTxt.startsWith('B') || initTxt.startsWith('A') || initTxt.startsWith('C');
          const capVal = isCapitalized ? '1' : '0';
          if (span.dataset) span.dataset.vqvCap = capVal;
          else if (span.setAttribute) span.setAttribute('data-vqv-cap', capVal);
        }

        if (!currentName) {
          span.textContent = isCapitalized ? 'Bạn' : 'bạn';
          return;
        }

        if (fmt === 'plain' || fmt === 'raw') {
          span.textContent = currentName;
        } else {
          span.textContent = formatNameWithHonorific(currentName, currentGender, isCapitalized);
        }
      });
    } catch (e) {
      // Graceful error recovery
    }
  }

  // 9. HASH ROUTING & HISTORY NAVIGATION
  function resolveSchoolFromHash() {
    const hash = (window.location && window.location.hash ? window.location.hash : '').replace(/^#/, '').toLowerCase().trim();
    if (!hash) return null;
    return SCHOOLS.find(s =>
      s.key.toLowerCase() === hash ||
      s.panelId.toLowerCase() === hash ||
      s.file.toLowerCase() === hash
    ) || null;
  }

  function handleInitialHashOrRouting() {
    if (isTongLuanPage) {
      const hashTarget = resolveSchoolFromHash();
      if (hashTarget && document.getElementById(hashTarget.panelId)) {
        setTimeout(() => {
          switchSchool(hashTarget.key);
        }, 80);
      }
    }
  }

  // 9B. INTERACTIVE GUIDE 3-TIER LAZY BOOTSTRAP (ZERO-BLOCKING, 0 KB WHEN COLLAPSED)
  const GUIDE_VER = '20261216_vid1';
  const GUIDE_SCRIPT_SRC = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src)
    ? String(document.currentScript.src)
    : '';
  const GUIDE_LOCKED_SLUGS = {
    'bi-kip-tu-vi': 1, 'kien-thuc-mat-truyen': 1, 'noi-truyen': 1,
    'do-so-la-so': 1, 'do-so-tai-chinh': 1, 'do-so-12-cung': 1
  };
  const GUIDE_SECTION_SLUGS = {
    'kiem-tra-la-so': 1, 'xem-que': 1, 'xem-ngay-tot': 1, 'tu-dien-tu-vi': 1,
    'hoc-tu-vi': 1, 'tong-luan': 1, 'tu-vi-phi-tinh-luong-phai': 1,
    'tu-vi-kham-thien-tu-hoa': 1, 'tu-vi-ung-dung': 1, 'tu-vi-hien-dai': 1,
    'tu-vi-nam-phai': 1, 'tu-vi-mien-phi': 1, 'xem-48-su-viec': 1,
    'tien-doan-chi-tiet': 1, 'phu-tu-vi': 1, 'lap-la-so-tu-vi': 1, 'blog': 1,
    'bi-kip-tu-vi': 1, 'kien-thuc-mat-truyen': 1, 'noi-truyen': 1,
    'do-so-la-so': 1, 'do-so-tai-chinh': 1, 'do-so-12-cung': 1
  };
  let guideAssetsPromise = null;

  // Derive asset root directly from vqv_shared.js script URL (works for clean URLs, nested */index.html & file:///)
  function resolveGuideAssetBase() {
    let src = GUIDE_SCRIPT_SRC;
    if (!src && typeof document !== 'undefined') {
      const scripts = document.getElementsByTagName('script');
      for (let i = scripts.length - 1; i >= 0; i--) {
        const s = scripts[i] && scripts[i].src ? String(scripts[i].src) : '';
        if (/vqv_shared\.js(\?|#|$)/i.test(s)) { src = s; break; }
      }
    }
    if (src) return src.replace(/vqv_shared\.js(\?.*|#.*)?$/i, '');
    return (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') ? '' : '/';
  }

  // Normalize current URL into { type: 'home' } | { type: 'section', slug } | null (skip excluded/article routes)
  function resolveGuideRoute() {
    const loc = (typeof window !== 'undefined' && window.location) ? window.location : {};
    let raw = String(loc.pathname || '/');
    try { raw = decodeURIComponent(raw); } catch (e) {}
    raw = raw.replace(/\\/g, '/').toLowerCase();
    const vqvIdx = raw.lastIndexOf('/vuaquaviet/');
    if (vqvIdx !== -1) {
      raw = '/' + raw.slice(vqvIdx + '/vuaquaviet/'.length);
    } else if (loc.protocol === 'file:') {
      // Fallback for file:/// opened outside a /vuaquaviet/ folder: inspect last 2 segments
      const parts = raw.replace(/\/index\.html$/, '').replace(/\.html$/, '').split('/').filter(Boolean);
      const last = parts[parts.length - 1] || '';
      const prev = parts[parts.length - 2] || '';
      if (prev === 'hoc-tu-vi' || prev === 'blog') return null;
      if (last === 'gioi-thieu' || last === 'huu-duyen') return null;
      if (document.body && document.body.classList.contains('vqv-pa5-home')) return { type: 'home', slug: 'home' };
      if (GUIDE_SECTION_SLUGS[last]) return { type: 'section', slug: last };
      return null;
    }

    const norm = normalizeNavPath(raw);
    if (norm === '/gioi-thieu' || norm === '/huu-duyen') return null;
    if (norm.indexOf('/hoc-tu-vi/') === 0 || norm.indexOf('/blog/') === 0) return null;
    if ((document.body && document.body.classList.contains('vqv-pa5-home')) ||
        (norm === '/' && document.getElementById('tv-app') && document.getElementById('tv-form'))) {
      return { type: 'home', slug: 'home' };
    }
    const seg = norm.replace(/^\/+/, '');
    if (seg && seg.indexOf('/') === -1 && GUIDE_SECTION_SLUGS[seg]) {
      return { type: 'section', slug: seg };
    }
    return null;
  }

  // Inject minimal inline bootstrap CSS once for collapsed bar + CLS-safe Homepage skeleton
  function ensureGuideBootCss() {
    if (document.getElementById('vqv-guide-boot-css') || !document.head) return;
    const st = document.createElement('style');
    st.id = 'vqv-guide-boot-css';
    st.textContent =
      '.vqv-guide-root{position:relative;z-index:15;width:100%;max-width:100%;box-sizing:border-box;margin:0 0 12px;font-family:inherit}' +
      '#vqv-home-guide-root{margin:0 0 14px}' +
      '.vqv-gb-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;min-height:44px;padding:7px 14px;border-radius:12px;border:1.5px solid #D9C382;background:linear-gradient(135deg,#FAF7F0 0%,#FFF8E7 100%);color:#064E3B;box-shadow:0 2px 8px rgba(4,57,39,.07);cursor:pointer;box-sizing:border-box;transition:border-color .18s,box-shadow .18s}' +
      '.vqv-gb-bar:hover{border-color:#064E3B;box-shadow:0 4px 12px rgba(4,57,39,.12)}' +
      '.vqv-gb-title{font-size:14px;font-weight:700;line-height:1.35;color:#064E3B;flex:1 1 200px;min-width:0}' +
      '.vqv-gb-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:999px;border:1px solid #B91C1C;background:#DC2626;color:#FFFFFF;font-size:13px;font-weight:700;line-height:1.2;white-space:nowrap;cursor:pointer;flex-shrink:0}' +
      '.vqv-gb-btn:hover{background:#991B1B}' +
      '.vqv-gb-skel{min-height:290px;border-radius:14px;border:1.5px solid #D4AF37;background:linear-gradient(135deg,#FAF7F0 0%,#FFF8E7 100%);padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;box-shadow:0 6px 20px rgba(4,57,39,.08)}' +
      '.vqv-gb-skel-bar{height:14px;border-radius:7px;background:rgba(6,78,59,.10);width:62%;max-width:340px}' +
      '.vqv-gb-skel-body{flex:1;margin:12px 0;border-radius:10px;background:rgba(6,78,59,.05);border:1px dashed rgba(212,175,55,.45)}' +
      '@media(max-width:768px){.vqv-gb-skel{min-height:360px}.vqv-gb-bar{padding:8px 11px;gap:8px}.vqv-gb-title{font-size:13.5px}.vqv-gb-btn{font-size:12.5px;padding:5px 10px}}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-bar,:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-skel{background:linear-gradient(135deg,#1E293B 0%,#0F172A 100%);border-color:#C99A2E;color:#F8FAFC}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-title{color:#FDE68A}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-btn{background:#DC2626;border-color:#B91C1C;color:#FFFFFF}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-btn:hover{background:#991B1B}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-skel-bar{background:rgba(248,250,252,.12)}' +
      ':is(html.dark,body.dark,[data-theme="dark"],.dark-mode) .vqv-gb-skel-body{background:rgba(248,250,252,.05);border-color:rgba(253,230,138,.3)}';
    document.head.appendChild(st);
  }

  // Insert guide container at exact safe DOM anchor per route
  function injectGuideRoot(route, root) {
    if (route.type === 'home') {
      const tvApp = document.getElementById('tv-app');
      const tvForm = document.getElementById('tv-form');
      if (tvApp && tvForm && tvForm.parentNode === tvApp) { tvApp.insertBefore(root, tvForm); return true; }
      if (tvApp) { tvApp.insertBefore(root, tvApp.firstChild); return true; }
      return false;
    }
    if (route.slug === 'tu-dien-tu-vi') {
      const sapo = document.querySelector('#tv-sapo.pa5-dict-intro') || document.getElementById('tv-sapo');
      if (sapo && sapo.parentNode) { sapo.parentNode.insertBefore(root, sapo.nextSibling); return true; }
      const topWrap = document.getElementById('pa5-dict-top-wrap');
      if (topWrap && topWrap.parentNode) { topWrap.parentNode.insertBefore(root, topWrap); return true; }
      return false;
    }
    if (route.slug === 'kiem-tra-la-so') {
      const ktls = document.getElementById('ktls-app');
      if (!ktls) return false;
      const hero = ktls.querySelector('.ktls-hero');
      if (hero && hero.parentNode === ktls) ktls.insertBefore(root, hero.nextSibling);
      else ktls.insertBefore(root, ktls.firstChild);
      return true;
    }
    if (route.slug === 'hoc-tu-vi' || route.slug === 'blog') {
      const blogMain = document.getElementById('vqv-blog');
      if (!blogMain) return false;
      const hdr = blogMain.querySelector('.tv-blog-header-simple, .tv-blog-hero');
      if (hdr && hdr.parentNode === blogMain) blogMain.insertBefore(root, hdr.nextSibling);
      else blogMain.insertBefore(root, blogMain.firstChild);
      return true;
    }
    if (GUIDE_LOCKED_SLUGS[route.slug]) {
      // Strictly inside unlocked workspace only — never above/inside #*-lock-card
      const ws = document.getElementById('bktv-workspace') || document.getElementById('ktmt-workspace') ||
                 document.getElementById('nt-workspace') || document.getElementById('doso-workspace');
      if (!ws) return false;
      ws.insertBefore(root, ws.firstChild);
      return true;
    }
    const pb = document.querySelector('.post-body.entry-content') || document.querySelector('.post-body');
    if (!pb) return false;
    const h1 = pb.querySelector('h1.post-title');
    if (h1 && h1.parentNode === pb) { pb.insertBefore(root, h1.nextSibling); return true; }
    const anchor = pb.querySelector('#pa5-tl-split, #tv-app, #xq-app, #vn-widget');
    if (anchor && anchor.parentNode === pb) { pb.insertBefore(root, anchor); return true; }
    pb.insertBefore(root, pb.firstChild);
    return true;
  }

  // Singleton lazy loader for guide CSS + Data + Player scripts
  function loadGuideAssets() {
    if (window.VQV_GUIDE_PLAYER && window.VQV_GUIDE_DATA) return Promise.resolve();
    if (guideAssetsPromise) return guideAssetsPromise;
    const base = resolveGuideAssetBase();
    const loadCss = (href) => new Promise((resolve) => {
      if (document.getElementById('vqv-guide-css')) return resolve();
      const link = document.createElement('link');
      link.id = 'vqv-guide-css';
      link.rel = 'stylesheet';
      link.href = href;
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
    const loadJs = (src, id) => new Promise((resolve, reject) => {
      if (document.getElementById(id)) return resolve();
      const s = document.createElement('script');
      s.id = id;
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = () => {
        if (s.parentNode) s.parentNode.removeChild(s);
        reject(new Error('Failed to load ' + src));
      };
      document.head.appendChild(s);
    });
    guideAssetsPromise = Promise.all([
      loadCss(base + 'css/vqv_guide.css?v=' + GUIDE_VER),
      loadJs(base + 'js/vqv_guide_data.js?v=' + GUIDE_VER, 'vqv-guide-data-js')
        .then(() => loadJs(base + 'js/vqv_guide_player.js?v=' + GUIDE_VER, 'vqv-guide-player-js'))
    ]).catch((err) => {
      guideAssetsPromise = null;
      throw err;
    });
    return guideAssetsPromise;
  }

  // Mount full interactive player once assets are loaded (fall back cleanly to collapsed bar on error)
  function mountInteractiveGuide(route, root) {
    return loadGuideAssets().then(() => {
      if (!window.VQV_GUIDE_PLAYER) throw new Error('VQV_GUIDE_PLAYER missing');
      if (route.type === 'home' && typeof window.VQV_GUIDE_PLAYER.mountHome === 'function') {
        window.VQV_GUIDE_PLAYER.mountHome(root, { expanded: true });
      } else if (route.type === 'section' && typeof window.VQV_GUIDE_PLAYER.mountSection === 'function') {
        window.VQV_GUIDE_PLAYER.mountSection(root, route.slug, { expanded: true });
      }
    }).catch(() => {
      renderCollapsedGuideBar(route, root);
    });
  }

  function renderCollapsedGuideBar(route, root) {
    const isHome = route.type === 'home';
    const title = isHome ? '🎬 Video Hướng dẫn xem nhanh cách dùng mục này (45s)' : '💡 Video Hướng dẫn xem nhanh cách dùng mục này';
    const btnLabel = '▶ Mở để xem video ▾';
    root.innerHTML =
      '<div class="vqv-gb-bar">' +
        '<span class="vqv-gb-title">' + title + '</span>' +
        '<button type="button" class="vqv-gb-btn" aria-expanded="false">' + btnLabel + '</button>' +
      '</div>';
    const bar = root.firstElementChild;
    const btn = root.querySelector('.vqv-gb-btn');
    let opening = false;
    const onOpen = () => {
      if (opening) return;
      opening = true;
      try {
        localStorage.setItem(isHome ? 'vqv_guide_home_state' : ('vqv_guide_sec_' + route.slug), 'open');
      } catch (e) {}
      if (btn) { btn.textContent = '⏳ Đang mở...'; btn.setAttribute('aria-expanded', 'true'); }
      mountInteractiveGuide(route, root);
    };
    if (bar) bar.addEventListener('click', onOpen);
  }

  function initGuideBootstrap() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.getElementById('vqv-home-guide-root') || document.getElementById('vqv-sec-guide-root')) return;
    const route = resolveGuideRoute();
    if (!route) return;

    const root = document.createElement('div');
    root.id = route.type === 'home' ? 'vqv-home-guide-root' : 'vqv-sec-guide-root';
    root.className = 'vqv-guide-root';
    root.setAttribute('data-vqv-guide', route.slug);
    if (!injectGuideRoot(route, root)) return;

    ensureGuideBootCss();

    // Determine initial expanded state from localStorage (both Home and subpages default collapsed)
    let isExpanded = false;
    try {
      const storageKey = (route.type === 'home') ? 'vqv_guide_home_state' : ('vqv_guide_sec_' + route.slug);
      isExpanded = localStorage.getItem(storageKey) === 'open';
    } catch (e) {
      isExpanded = false;
    }

    if (!isExpanded) {
      renderCollapsedGuideBar(route, root);
      return;
    }

    // Tier 2/3: Show CLS-safe skeleton on Homepage (or compact bar on subpage) and lazy-load on idle
    if (route.type === 'home') {
      root.innerHTML =
        '<div class="vqv-gb-skel" aria-busy="true">' +
          '<span class="vqv-gb-title">🎬 Video Hướng dẫn xem nhanh cách dùng mục này (45s)</span>' +
          '<div class="vqv-gb-skel-body"></div>' +
          '<div class="vqv-gb-skel-bar"></div>' +
        '</div>';
    } else {
      renderCollapsedGuideBar(route, root);
    }
    const scheduleIdle = (typeof window.requestIdleCallback === 'function')
      ? (fn) => window.requestIdleCallback(fn, { timeout: 600 })
      : (fn) => setTimeout(fn, 120);
    scheduleIdle(() => mountInteractiveGuide(route, root));
  }

  // 9C. RESTRICTED TOOL PAGE SESSION BAR, ANTI-COPY SHIELD & STATIC-HOST GATE LOCK
  const RST_AUTH_SYNC_KEY = 'vqv_auth_sync';
  const RST_SHIELD_VER = '20261214_xb1';
  let rstTickTimer = null;
  let rstPollTimer = null;
  let rstShieldPromise = null;
  let rstAuthLockPromise = null;
  let rstChecking = false;
  let rstExpiring = false;
  let rstGlobalWired = false;
  let rstState = {
    active: false,
    role: null,
    unlimited: false,
    tierId: null,
    viewMin: null,
    expiresAt: null,
    serverOffsetMs: 0,
    pageLabel: '',
    previewPercent: null,
  };

  function hasBuiltInAuthController() {
    if (typeof window !== 'undefined' && window.VQV_AUTH_LOCK) return true;
    if (typeof document === 'undefined') return true;
    const norm = normalizeNavPath(window.location ? window.location.pathname : '/');
    if (norm === '/pass') return true;
    return Boolean(
      document.querySelector(
        'script[src*="vqv_auth_lock"], script[src*="vqv_pass_admin"], #ktmt-lock-card, #doso-lock-card, #bktv-lock-card, #nt-lock-card, #pass-lock-card, #vqv-gate-lock-card'
      )
    );
  }

  function formatRstCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    if (totalSec >= 3600) {
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return (
        String(hrs).padStart(2, '0') +
        ':' +
        String(mins).padStart(2, '0') +
        ':' +
        String(secs).padStart(2, '0')
      );
    }
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function escapeRstHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function broadcastRstAuthSync(kind) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(
          RST_AUTH_SYNC_KEY,
          JSON.stringify({ kind: kind || 'logout', ts: Date.now() })
        );
      }
    } catch (e) {}
  }

  function ensureRstStyles() {
    if (document.getElementById('vqv-shared-restricted-css') || !document.head) return;
    const st = document.createElement('style');
    st.id = 'vqv-shared-restricted-css';
    st.textContent =
      '.vqv-restricted-topbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px 12px;background:#ECFDF5;border:1.5px solid #10B981;border-radius:10px;padding:9px 14px;margin:8px 0 14px;box-sizing:border-box;width:100%;font-family:inherit}' +
      '.vqv-rst-info{font-size:14px;font-weight:700;color:#064E3B;line-height:1.4}' +
      '.vqv-rst-info b{color:#043927;font-weight:800}' +
      '.vqv-rst-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}' +
      '.vqv-rst-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:#FEF3C7;border:1px solid #D97706;color:#78350F;font-size:13px;font-weight:800;line-height:1.35;font-variant-numeric:tabular-nums}' +
      '.vqv-rst-badge.is-master{border-color:#B45309}' +
      '.vqv-rst-badge.is-urgent{background:#FEE2E2;border-color:#DC2626;color:#991B1B}' +
      '.vqv-rst-lock-btn{padding:8px 13px;min-height:38px;border-radius:9px;border:1px solid #D9C382 !important;background:#FFF8E7 !important;color:#064E3B !important;font-size:13px;font-weight:700;line-height:1.3;cursor:pointer;white-space:nowrap}' +
      '.vqv-rst-lock-btn:hover{background:#FEF3C7 !important;border-color:#C9922E !important;color:#043927 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-restricted-topbar{background:#064E3B !important;border-color:#10B981 !important;color:#ECFDF5 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-restricted-topbar :is(.vqv-rst-info,.vqv-rst-info b,.vqv-rst-info strong){color:#ECFDF5 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-rst-badge{background:#451A03 !important;border-color:#F59E0B !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-rst-badge.is-urgent{background:#450A0A !important;border-color:#EF4444 !important;color:#FECACA !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-rst-lock-btn{background:#FFF8E7 !important;border-color:#D9C382 !important;color:#064E3B !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-rst-lock-btn:hover{background:#FEF3C7 !important;border-color:#C9922E !important;color:#043927 !important}';
    document.head.appendChild(st);
  }

  function loadRstShieldScript() {
    if (typeof window !== 'undefined' && window.VQV_SHIELD) return Promise.resolve(window.VQV_SHIELD);
    if (rstShieldPromise) return rstShieldPromise;
    rstShieldPromise = new Promise((resolve) => {
      const existing = document.getElementById('vqv-dynamic-shield-js');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.VQV_SHIELD || null));
        existing.addEventListener('error', () => resolve(null));
        return;
      }
      const s = document.createElement('script');
      s.id = 'vqv-dynamic-shield-js';
      s.src = resolveGuideAssetBase() + 'js/vqv_shield.js?v=' + RST_SHIELD_VER;
      s.onload = () => resolve(window.VQV_SHIELD || null);
      s.onerror = () => {
        rstShieldPromise = null;
        resolve(null);
      };
      (document.head || document.body).appendChild(s);
    });
    return rstShieldPromise;
  }

  function applyRstCopyProtection(isMaster) {
    loadRstShieldScript().then((shield) => {
      if (shield && typeof shield.setCopyAllowed === 'function') {
        try { shield.setCopyAllowed(Boolean(isMaster)); } catch (e) {}
      }
      if (!isMaster) {
        document
          .querySelectorAll('#btn-copy-reading-top, #btn-copy-reading-bottom, .vqv-copy-btn, #tv-btn-copy-code, #xq-btn-copy, #ktls-copy-btn')
          .forEach((btn) => { btn.style.display = 'none'; });
      }
    });
  }

  function stopRstTimers() {
    if (rstTickTimer) {
      clearInterval(rstTickTimer);
      rstTickTimer = null;
    }
    if (rstPollTimer) {
      clearInterval(rstPollTimer);
      rstPollTimer = null;
    }
  }

  function unmountRstTopbar() {
    stopRstTimers();
    rstState.active = false;
    const el = document.getElementById('vqv-restricted-topbar');
    if (el) el.remove();
    if (typeof window !== 'undefined' && window.VQV_SHIELD && typeof window.VQV_SHIELD.setCopyAllowed === 'function') {
      try { window.VQV_SHIELD.setCopyAllowed(true); } catch (e) {}
    }
  }

  function insertRstTopbarElement(barEl) {
    const container =
      document.getElementById('ktls-app') ||
      document.getElementById('vqv-blog') ||
      document.querySelector('.main-wrapper') ||
      document.querySelector('main');
    if (container) {
      const firstChild = container.firstElementChild;
      if (firstChild && firstChild.classList && firstChild.classList.contains('breadcrumbs')) {
        if (firstChild.nextSibling) {
          container.insertBefore(barEl, firstChild.nextSibling);
        } else {
          container.appendChild(barEl);
        }
      } else {
        container.insertBefore(barEl, container.firstChild);
      }
      return;
    }
    const hdr = document.getElementById('pa5-subpage-header') || document.querySelector('header.pa5-hero-band');
    if (hdr && hdr.parentNode) {
      hdr.parentNode.insertBefore(barEl, hdr.nextSibling);
    } else if (document.body) {
      document.body.insertBefore(barEl, document.body.firstChild);
    }
  }

  function updateRstCountdownDom() {
    const cdEl = document.getElementById('vqv-rst-countdown');
    if (!cdEl || !rstState.expiresAt) return;
    const remMs = Math.max(0, rstState.expiresAt - (Date.now() + rstState.serverOffsetMs));
    cdEl.className = 'vqv-rst-badge' + (remMs <= 60000 ? ' is-urgent' : '');
    const lbl = rstState.viewMin ? 'Phiên xem ' + rstState.viewMin + ' phút' : 'Phiên xem';
    const previewNote =
      rstState.previewPercent && rstState.previewPercent > 0 && rstState.previewPercent < 100
        ? ' (đang mở ' + rstState.previewPercent + '% cho Gói này)'
        : '';
    cdEl.textContent = '⏳ ' + lbl + ' — còn ' + formatRstCountdown(remMs) + previewNote;
  }

  async function handleRstL2Expired() {
    if (rstExpiring) return;
    rstExpiring = true;
    stopRstTimers();
    const expectedTierId = rstState.tierId;
    const expectedExp = rstState.expiresAt;
    try {
      const pagePath = (window.location && window.location.pathname) || '/';
      const resp = await fetch('/api/auth/session?page=' + encodeURIComponent(pagePath), {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      let data = {};
      try { data = await resp.json(); } catch (e) {}
      if (resp.ok && data && data.pageRestricted === false) {
        unmountRstTopbar();
        return;
      }
      if (
        resp.ok &&
        data &&
        data.authenticated === true &&
        (data.pageAllowed !== false || data.previewAllowed === true) &&
        (data.role === 'master' ||
          Boolean(data.unlimited) ||
          (typeof data.expiresAt === 'number' && typeof data.serverNow === 'number' && data.serverNow < data.expiresAt))
      ) {
        mountOrUpdateRstTopbar(data);
        return;
      }
    } catch (e) {}

    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          expectedRole: 'l2',
          expectedTierId: expectedTierId,
          expectedExp: expectedExp,
        }),
      });
    } catch (e) {}
    broadcastRstAuthSync('logout');
    window.location.reload();
  }

  function mountOrUpdateRstTopbar(data) {
    const nowLocal = Date.now();
    const sNow = typeof data.serverNow === 'number' && isFinite(data.serverNow) ? data.serverNow : nowLocal;
    const isMaster = Boolean(data.role === 'master' || data.unlimited);
    const effPct = getEffectivePreviewPct(data);
    const isPartialPreview = Boolean(!isMaster && data.pageAllowed !== true && effPct > 0 && effPct < 100);

    rstState = {
      active: true,
      role: data.role || null,
      unlimited: isMaster,
      tierId: data.tierId || null,
      viewMin: Number(data.viewMin) > 0 ? Number(data.viewMin) : null,
      expiresAt: !isMaster && typeof data.expiresAt === 'number' ? data.expiresAt : null,
      serverOffsetMs: sNow - nowLocal,
      pageLabel: data.pageLabel ? String(data.pageLabel) : 'Chuyên mục bảo vệ',
      previewPercent: isPartialPreview ? effPct : null,
    };

    ensureRstStyles();
    applyRstCopyProtection(isMaster);

    let bar = document.getElementById('vqv-restricted-topbar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'vqv-restricted-topbar';
      bar.className = 'vqv-restricted-topbar';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Trạng thái phiên mở khóa chuyên mục');
      insertRstTopbarElement(bar);
    }

    const badgeHtml = isMaster
      ? '<span class="vqv-rst-badge is-master">👑 Quyền Cao Cấp — Xem không giới hạn</span>'
      : '<span id="vqv-rst-countdown" class="vqv-rst-badge"></span>';

    const infoHtml = isPartialPreview
      ? '<div class="vqv-rst-info">🔓 <b>' + escapeRstHtml(rstState.pageLabel) + '</b> — Gói hiện tại mở <b>' + effPct + '%</b></div>'
      : '<div class="vqv-rst-info">🔐 Đã mở khóa mục <b>' + escapeRstHtml(rstState.pageLabel) + '</b></div>';

    bar.innerHTML =
      infoHtml +
      '<div class="vqv-rst-actions">' +
        badgeHtml +
        '<button type="button" id="vqv-rst-lock-btn" class="vqv-rst-lock-btn">🔒 Khóa lại</button>' +
      '</div>';

    if (!isMaster) {
      updateRstCountdownDom();
    }

    const lockBtn = document.getElementById('vqv-rst-lock-btn');
    if (lockBtn) {
      lockBtn.addEventListener('click', async function () {
        lockBtn.disabled = true;
        try {
          await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({}),
          });
        } catch (e) {}
        broadcastRstAuthSync('logout');
        window.location.reload();
      });
    }

    stopRstTimers();
    if (!isMaster && rstState.expiresAt) {
      rstTickTimer = setInterval(function () {
        if (!rstState.active) {
          stopRstTimers();
          return;
        }
        if (Date.now() + rstState.serverOffsetMs >= rstState.expiresAt) {
          handleRstL2Expired();
          return;
        }
        updateRstCountdownDom();
      }, 1000);
    }

    rstPollTimer = setInterval(function () {
      if (rstState.active) {
        checkRestrictedToolSession();
      }
    }, 30000);

    if (!rstGlobalWired) {
      rstGlobalWired = true;
      window.addEventListener('storage', function (e) {
        if (e && e.key === RST_AUTH_SYNC_KEY && rstState.active) {
          checkRestrictedToolSession();
        }
      });
      window.addEventListener('pageshow', function (e) {
        if (e && e.persisted) {
          checkRestrictedToolSession();
        }
      });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && rstState.active) {
          checkRestrictedToolSession();
        }
      });
    }
  }

  function loadRstAuthLockScript() {
    if (typeof window !== 'undefined' && window.VQV_AUTH_LOCK) return Promise.resolve(window.VQV_AUTH_LOCK);
    if (rstAuthLockPromise) return rstAuthLockPromise;
    rstAuthLockPromise = new Promise((resolve) => {
      const existing = document.getElementById('vqv-dynamic-authlock-js');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.VQV_AUTH_LOCK || null));
        existing.addEventListener('error', () => resolve(null));
        return;
      }
      const s = document.createElement('script');
      s.id = 'vqv-dynamic-authlock-js';
      s.src = resolveGuideAssetBase() + 'js/vqv_auth_lock.js?v=' + RST_SHIELD_VER;
      s.onload = () => resolve(window.VQV_AUTH_LOCK || null);
      s.onerror = () => {
        rstAuthLockPromise = null;
        resolve(null);
      };
      (document.head || document.body).appendChild(s);
    });
    return rstAuthLockPromise;
  }

  function ensureStaticGateStyles() {
    if (document.getElementById('vqv-static-gate-css') || !document.head) return;
    const st = document.createElement('style');
    st.id = 'vqv-static-gate-css';
    st.textContent =
      'body.vqv-static-gated [data-vqv-gate-hidden="1"]{display:none !important}' +
      '.vqv-static-gate-shell{max-width:1200px;margin:0 auto;padding:18px 20px 44px;box-sizing:border-box;width:100%}' +
      '.vqv-static-gate-shell *,.vqv-static-gate-shell *::before,.vqv-static-gate-shell *::after{box-sizing:border-box}' +
      '#vqv-gate-lock-card{max-width:640px;margin:22px auto 32px;background:#FFFFFF;border:2px solid #C9922E;border-radius:14px;padding:28px 26px;box-shadow:0 10px 28px rgba(4,57,39,.08);color:#0F172A}' +
      '.vqv-gate-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:#FEF3C7;color:#78350F;border:1px solid #D97706;font-size:13px;font-weight:800;margin-bottom:12px}' +
      '.vqv-gate-title{margin:0 0 10px;font-size:21px;font-weight:800;color:#064E3B;line-height:1.35}' +
      '.vqv-gate-notice{background:#FFFBEB;border-left:4px solid #B45309;padding:12px 14px;border-radius:8px;color:#451A03 !important;font-size:15px;line-height:1.65;font-weight:600;margin:0 0 18px}' +
      '.vqv-gate-pass-group{display:flex;gap:8px;align-items:stretch;margin-bottom:12px}' +
      '.vqv-gate-pass-wrap{position:relative;flex:1 1 auto;min-width:0;display:flex}' +
      '.vqv-gate-pass-input{width:100%;height:46px;padding:0 46px 0 14px;border:2px solid #94A3B8;border-radius:9px;font-size:16px;font-weight:700;color:#0F172A;background:#FFFFFF}' +
      '.vqv-gate-pass-input:focus{outline:none;border-color:#064E3B;box-shadow:0 0 0 3px rgba(6,78,59,.16)}' +
      '.vqv-gate-eye-btn{position:absolute;right:4px;top:4px;bottom:4px;width:38px;border:none !important;background:#F1F5F9 !important;color:#0F172A !important;border-radius:6px;cursor:pointer;font-size:16px;display:inline-flex;align-items:center;justify-content:center}' +
      '.vqv-gate-unlock-btn{height:46px;padding:0 20px;border:1.5px solid #C9922E !important;border-radius:9px;background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%) !important;color:#FEF3C7 !important;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap}' +
      '.vqv-gate-pass-error{margin:8px 0 0;padding:9px 12px;border-radius:8px;background:#FEF2F2;border:1px solid #EF4444;color:#991B1B !important;font-size:14px;font-weight:700;line-height:1.5}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) #vqv-gate-lock-card{background:#1E293B !important;border-color:#C9922E !important;color:#F1F5F9 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-badge{background:#451A03 !important;border-color:#F59E0B !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-title{color:#FDE68A !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-notice,:is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-notice :is(b,strong){background:#272011 !important;border-left-color:#F59E0B !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-pass-input{background:#0F172A !important;border-color:#64748B !important;color:#F8FAFC !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-eye-btn{background:#334155 !important;color:#F8FAFC !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-gate-pass-error{background:#450A0A !important;border-color:#EF4444 !important;color:#FECACA !important}' +
      '@media(max-width:560px){.vqv-gate-pass-group{flex-direction:column}.vqv-gate-unlock-btn{width:100%}}';
    document.head.appendChild(st);
  }

  /**
   * Client-side lock gate on static hosts (vuaquaviet.github.io / vuaquaviet.netlify.app)
   * when a regular tool page has been restricted via /pass and the visitor lacks access.
   */
  function mountStaticHostGateLock(data) {
    if (document.getElementById('vqv-gate-lock-card')) return;
    stopRstTimers();
    rstState.active = false;
    const topBar = document.getElementById('vqv-restricted-topbar');
    if (topBar) topBar.remove();

    ensureStaticGateStyles();
    if (document.body) {
      document.body.classList.add('vqv-static-gated');
    }

    // Hide main tool/article content while keeping Header/Menu and Footer intact
    const hideTargets = document.querySelectorAll(
      'main, .pa5-hero-copy, #tv-app, #tdct-wrap, #m48-wrap, #ktls-app, #vqv-blog, .vqv-reading-header, .vqv-reading-footer, #vqv-home-guide-root, #vqv-sec-guide-root, .vqv-seo-accordion'
    );
    hideTargets.forEach(function (el) {
      el.hidden = true;
      el.setAttribute('data-vqv-gate-hidden', '1');
    });

    document.querySelectorAll('.ct-wrapper').forEach(function (ct) {
      if (
        ct.closest('#footer, .footer-credits, .header-wrapper, .menu-full, #pa5-subpage-header')
      ) {
        return;
      }
      ct.hidden = true;
      ct.setAttribute('data-vqv-gate-hidden', '1');
    });

    const pageTitle = data && data.pageLabel ? String(data.pageLabel) : 'Chuyên Mục Này';
    const shell = document.createElement('div');
    shell.id = 'vqv-static-gate-shell';
    shell.className = 'vqv-static-gate-shell';
    shell.innerHTML =
      '<section id="vqv-gate-lock-card" aria-label="Xác thực mật khẩu mở khóa chuyên mục">' +
        '<div class="vqv-gate-badge">🔐 Chuyên mục có khóa bảo vệ</div>' +
        '<h2 class="vqv-gate-title">Nhập mật khẩu để mở khóa ' + escapeRstHtml(pageTitle) + '</h2>' +
        '<p class="vqv-gate-notice">Nội dung chuyên mục <b>' + escapeRstHtml(pageTitle) + '</b> hiện chỉ hiển thị sau khi xác thực mật khẩu được cấp quyền (mật khẩu xem theo lượt sẽ tự động khóa lại khi hết thời gian quy định).</p>' +
        '<form id="vqv-gate-lock-form" novalidate>' +
          '<div class="vqv-gate-pass-group">' +
            '<div class="vqv-gate-pass-wrap">' +
              '<input type="password" id="vqv-gate-pass-input" class="vqv-gate-pass-input" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Nhập mật khẩu mở khóa..." aria-label="Mật khẩu mở khóa">' +
              '<button type="button" id="vqv-gate-pass-toggle" class="vqv-gate-eye-btn" aria-label="Hiện hoặc ẩn mật khẩu" aria-pressed="false">👁</button>' +
            '</div>' +
            '<button type="submit" id="vqv-gate-unlock-btn" class="vqv-gate-unlock-btn">Mở khóa xem ngay</button>' +
          '</div>' +
          '<p id="vqv-gate-pass-error" class="vqv-gate-pass-error" hidden></p>' +
        '</form>' +
      '</section>' +
      '<div id="vqv-gate-workspace" hidden></div>';

    const hdr =
      document.getElementById('pa5-subpage-header') ||
      document.querySelector('header.pa5-hero-band') ||
      document.querySelector('.menu-full');
    if (hdr && hdr.parentNode) {
      hdr.parentNode.insertBefore(shell, hdr.nextSibling);
    } else if (document.body) {
      document.body.insertBefore(shell, document.body.firstChild);
    }

    Promise.all([loadRstShieldScript(), loadRstAuthLockScript()]).then(function (mods) {
      const shield = mods[0];
      const authLock = mods[1];
      if (shield && typeof shield.setCopyAllowed === 'function') {
        try { shield.setCopyAllowed(false); } catch (e) {}
      }
      if (authLock && typeof authLock.init === 'function') {
        authLock.init({
          pageKey: (data && data.pageMenuId) || 'static-gate',
          lockCardId: 'vqv-gate-lock-card',
          lockFormId: 'vqv-gate-lock-form',
          passInputId: 'vqv-gate-pass-input',
          passToggleId: 'vqv-gate-pass-toggle',
          unlockBtnId: 'vqv-gate-unlock-btn',
          errorBoxId: 'vqv-gate-pass-error',
          workspaceId: 'vqv-gate-workspace',
          onUnlock: function () {
            window.location.reload();
          },
        });
      }
    });
  }

  // 9C-bis. CLIENT-SIDE PREVIEW % ENFORCEMENT & SHARED UNLOCK BANNER (#vqv-preview-lock-banner)
  const VQV_PREVIEW_PROMPT =
    'Bạn cần có Pass để đọc những phần kiến thức sâu sắc và đầy đủ hơn.';
  const VQV_PREVIEW_SUBTITLE =
    'Website hoàn toàn phi thương mại, không bắt đóng tiền để đọc tiếp — nhập Pass hữu duyên để mở trọn vẹn bài luận và công cụ.';
  const VQV_CD_STORAGE_KEY = 'vqv_cd_token';

  const toolPreviewState = {
    active: false,
    freePercent: 100,
    effectivePercent: 100,
    sessionData: null,
    didTruncate: false,
    observer: null,
    debounceTimer: null,
    isApplying: false,
    ssrChecked: false,
    isSsrPreview: false,
    listenersWired: false,
  };

  function clampPreviewPct(val) {
    if (typeof val === 'number' && isFinite(val)) {
      return Math.max(0, Math.min(100, Math.round(val)));
    }
    if (typeof val === 'string' && val.trim() !== '' && isFinite(Number(val))) {
      return Math.max(0, Math.min(100, Math.round(Number(val))));
    }
    return null;
  }

  function readPreviewMetaPercent() {
    if (typeof document === 'undefined') return null;
    const meta = document.querySelector('meta[name="vqv-preview-pct"]');
    if (!meta) return null;
    const pct = clampPreviewPct(meta.getAttribute('content'));
    return pct !== null && pct > 0 && pct < 100 ? pct : null;
  }

  /**
   * Resolve effective preview percentage (0..100) from session payload or <meta name="vqv-preview-pct">.
   * Only `pageAllowed === true`, `unlimited === true`, or `role === 'master'` grants 100%.
   */
  function getEffectivePreviewPct(sessionData) {
    if (sessionData && typeof sessionData === 'object') {
      if (sessionData.unlimited === true || sessionData.role === 'master' || sessionData.pageAllowed === true) {
        return 100;
      }
      const rawPct =
        sessionData.effectivePercent !== undefined && sessionData.effectivePercent !== null
          ? sessionData.effectivePercent
          : (sessionData.freePercent !== undefined && sessionData.freePercent !== null
              ? sessionData.freePercent
              : 0);
      const pct = clampPreviewPct(Number(rawPct));
      return pct !== null ? pct : 0;
    }
    if (toolPreviewState.sessionData) {
      return getEffectivePreviewPct(toolPreviewState.sessionData);
    }
    const metaPct = readPreviewMetaPercent();
    if (metaPct !== null) return metaPct;
    const statePct = clampPreviewPct(
      toolPreviewState.effectivePercent !== undefined
        ? toolPreviewState.effectivePercent
        : toolPreviewState.freePercent
    );
    return statePct !== null ? statePct : 0;
  }

  function readPreviewCdToken() {
    try {
      return (typeof localStorage !== 'undefined' && localStorage.getItem(VQV_CD_STORAGE_KEY)) || '';
    } catch (e) {
      return '';
    }
  }

  function savePreviewCdToken(token) {
    if (!token || typeof token !== 'string') return;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(VQV_CD_STORAGE_KEY, token);
      }
    } catch (e) {}
  }

  function formatPreviewDurationVi(ms) {
    const totalMin = Math.max(1, Math.ceil((Number(ms) || 0) / 60000));
    const days = Math.floor(totalMin / 1440);
    const hours = Math.floor((totalMin % 1440) / 60);
    const mins = totalMin % 60;
    const parts = [];
    if (days > 0) parts.push(days + ' ngày');
    if (hours > 0) parts.push(hours + ' giờ');
    if (mins > 0 || parts.length === 0) parts.push(mins + ' phút');
    return parts.join(' ');
  }

  function mapPreviewVerifyError(errData) {
    const code = errData && errData.code ? String(errData.code) : '';
    if (code === 'L2_COOLDOWN') {
      if (errData && errData.message) return String(errData.message);
      const retryMs = Number(errData && errData.retryAfterMs) || 0;
      if (retryMs > 0) {
        return 'Mật khẩu này đang trong thời gian chờ trên trình duyệt này. Vui lòng thử lại sau ' + formatPreviewDurationVi(retryMs) + '.';
      }
      return 'Mật khẩu này đang trong chu kỳ chờ trên trình duyệt này. Vui lòng thử lại sau.';
    }
    if (code === 'SESSION_EXPIRED' || code === 'L2_EXPIRED') {
      return (errData && errData.message) || 'Phiên xem có thời hạn đã kết thúc. Vui lòng nhập mật khẩu khác hoặc thử lại sau.';
    }
    if (code === 'TIER_FORBIDDEN') {
      return (errData && errData.message) || 'Mật khẩu gói hiện tại không đủ quyền mở mục này. Vui lòng nhập Pass được cấp quyền cao hơn.';
    }
    if (code === 'INVALID_PASSWORD') {
      return (errData && errData.message) || 'Pass chưa chính xác. Vui lòng kiểm tra lại.';
    }
    if (code === 'RATE_LIMITED') {
      const waitSec = Number(errData && errData.retryAfterSec) || 0;
      return (errData && errData.message) || ('Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ' + waitSec + ' giây.');
    }
    if (code === 'SERVER_MISCONFIGURED') {
      return (errData && errData.message) || 'Hệ thống xác thực máy chủ chưa sẵn sàng (503).';
    }
    return (errData && errData.message) || 'Không thể xác thực Pass. Vui lòng thử lại.';
  }

  function ensureSharedPreviewBannerStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('vqv-preview-lock-css')) return;
    const st = document.createElement('style');
    st.id = 'vqv-preview-lock-css';
    st.textContent =
      '.vqv-preview-fade{position:relative !important}' +
      '.vqv-preview-fade::after{content:"";position:absolute;left:0;right:0;bottom:0;height:44px;pointer-events:none;background:linear-gradient(to bottom,rgba(255,255,255,0),rgba(255,255,255,.92))}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-fade::after{background:linear-gradient(to bottom,rgba(15,23,42,0),rgba(15,23,42,.92))}' +
      '#vqv-preview-lock-banner,.vqv-preview-lock-banner{position:relative;z-index:2;clear:both;display:flow-root;box-sizing:border-box;width:100%;max-width:760px;margin:18px auto 22px;padding:20px 22px;border-radius:14px;border:2px solid #C9922E;background:linear-gradient(180deg,#FFFDF7 0%,#FFFFFF 100%);color:#0F172A;box-shadow:0 10px 26px rgba(4,57,39,.08);text-align:left;font-family:inherit}' +
      '#vqv-preview-lock-banner *,.vqv-preview-lock-banner *{box-sizing:border-box}' +
      '.vqv-preview-lock-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:#FEF3C7;border:1px solid #D97706;color:#78350F;font-size:12.5px;font-weight:800;line-height:1.3;margin-bottom:10px}' +
      '#vqv-preview-lock-banner .vqv-preview-lock-title,.vqv-preview-lock-banner .vqv-preview-lock-title{margin:0 0 8px;font-size:18px;font-weight:800;line-height:1.45;color:#064E3B;text-transform:none;text-align:left}' +
      '#vqv-preview-lock-banner .vqv-preview-lock-sub,.vqv-preview-lock-banner .vqv-preview-lock-sub{margin:0 0 14px;padding:10px 12px;border-left:4px solid #C9922E;border-radius:8px;background:#FFFBEB;color:#451A03;font-size:14px;font-weight:600;line-height:1.55;text-align:left}' +
      '.vqv-preview-lock-form{margin:0}' +
      '.vqv-preview-lock-group{display:flex;gap:8px;align-items:stretch}' +
      '.vqv-preview-lock-input-wrap{position:relative;flex:1 1 auto;min-width:0;display:flex}' +
      '.vqv-preview-lock-input{width:100%;height:44px;padding:0 42px 0 13px;border:2px solid #94A3B8;border-radius:9px;background:#FFFFFF;color:#0F172A;font-size:16px;font-weight:700}' +
      '.vqv-preview-lock-input:focus{outline:none;border-color:#064E3B;box-shadow:0 0 0 3px rgba(6,78,59,.16)}' +
      '.vqv-preview-lock-eye{position:absolute;right:4px;top:4px;bottom:4px;width:34px;border:none !important;border-radius:6px;background:#F1F5F9 !important;color:#0F172A !important;cursor:pointer;font-size:15px;display:inline-flex;align-items:center;justify-content:center;padding:0}' +
      '.vqv-preview-lock-btn{height:44px;padding:0 18px;border:1.5px solid #C9922E !important;border-radius:9px;background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%) !important;color:#FEF3C7 !important;font-size:14.5px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}' +
      '.vqv-preview-lock-btn:hover{background:#043927 !important}' +
      '.vqv-preview-lock-btn:disabled{opacity:.65;cursor:not-allowed}' +
      '.vqv-preview-lock-err{margin:10px 0 0;padding:9px 12px;border-radius:8px;border:1px solid #EF4444;background:#FEF2F2;color:#991B1B;font-size:13.5px;font-weight:700;line-height:1.5}' +
      '@media(max-width:560px){#vqv-preview-lock-banner,.vqv-preview-lock-banner{padding:16px 14px;margin:14px auto 18px}.vqv-preview-lock-title{font-size:16.5px}.vqv-preview-lock-group{flex-direction:column}.vqv-preview-lock-btn{width:100%}}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) #vqv-preview-lock-banner,:is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-banner{background:linear-gradient(180deg,#1E293B 0%,#0F172A 100%) !important;border-color:#C9922E !important;color:#F1F5F9 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-pill{background:#451A03 !important;border-color:#F59E0B !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-title{color:#FDE68A !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-sub{background:#272011 !important;border-left-color:#F59E0B !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-input{background:#0F172A !important;border-color:#64748B !important;color:#F8FAFC !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-eye{background:#334155 !important;color:#F8FAFC !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-btn{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%) !important;border-color:#C9922E !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) .vqv-preview-lock-err{background:#450A0A !important;border-color:#EF4444 !important;color:#FECACA !important}';
    document.head.appendChild(st);
  }

  /**
   * Bind inline Pass unlock handler onto an existing or newly created #vqv-preview-lock-banner.
   */
  function bindPreviewLockBanner(bannerEl, opts) {
    if (!bannerEl || bannerEl.nodeType !== 1) return bannerEl;
    if (bannerEl.dataset && bannerEl.dataset.vqvBannerBound === '1') return bannerEl;
    ensureSharedPreviewBannerStyles();
    if (bannerEl.dataset) bannerEl.dataset.vqvBannerBound = '1';

    const options = opts && typeof opts === 'object' ? opts : {};
    const formEl = bannerEl.querySelector('form') || bannerEl;
    const passInp = bannerEl.querySelector('input[type="password"], input.vqv-preview-lock-input');
    const eyeBtn = bannerEl.querySelector('.vqv-preview-lock-eye, [data-vqv-eye="1"]');
    const submitBtn = bannerEl.querySelector('button[type="submit"], .vqv-preview-lock-btn');
    let errEl = bannerEl.querySelector('.vqv-preview-lock-err, [data-vqv-err="1"]');
    if (!errEl && formEl) {
      errEl = document.createElement('p');
      errEl.className = 'vqv-preview-lock-err';
      errEl.hidden = true;
      formEl.appendChild(errEl);
    }

    function setErr(msg) {
      if (!errEl) return;
      if (!msg) {
        errEl.hidden = true;
        errEl.textContent = '';
      } else {
        errEl.textContent = msg;
        errEl.hidden = false;
      }
    }

    if (eyeBtn && passInp && !eyeBtn._vqvPreviewEyeWired) {
      eyeBtn._vqvPreviewEyeWired = true;
      eyeBtn.addEventListener('click', function () {
        const show = passInp.type === 'password';
        passInp.type = show ? 'text' : 'password';
        eyeBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
        eyeBtn.textContent = show ? '🙈' : '👁';
      });
    }

    if (formEl && formEl.tagName === 'FORM' && passInp && !formEl._vqvPreviewFormWired) {
      formEl._vqvPreviewFormWired = true;
      let submitting = false;
      formEl.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (submitting) return;
        const password = passInp.value; // Exact string, NO .trim()
        if (!password) {
          setErr('Vui lòng nhập Pass để mở khóa toàn bộ.');
          passInp.focus();
          return;
        }
        if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
          setErr('Không thể xác thực Pass khi mở trực tiếp qua file://.');
          return;
        }

        submitting = true;
        if (submitBtn) submitBtn.disabled = true;
        setErr('');
        try {
          const pagePath =
            (typeof options.pagePath === 'string' && options.pagePath) ||
            (typeof window !== 'undefined' && window.location && window.location.pathname) ||
            '/';
          const resp = await fetch('/api/auth/verify', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              password: password,
              cdToken: readPreviewCdToken(),
              page: pagePath,
            }),
          });
          let data = {};
          try { data = await resp.json(); } catch (err) {}
          if (data && typeof data.cdToken === 'string' && data.cdToken) {
            savePreviewCdToken(data.cdToken);
          }
          if (!resp.ok || !data.ok) {
            if (resp.status === 503 && !data.code) {
              data.code = 'SERVER_MISCONFIGURED';
            }
            setErr(mapPreviewVerifyError(data));
            passInp.focus();
            return;
          }
          broadcastRstAuthSync('login');
          if (typeof options.onUnlocked === 'function') {
            await options.onUnlocked(data);
          } else {
            window.location.reload();
          }
        } catch (err) {
          setErr('Không thể kết nối máy chủ xác thực. Vui lòng thử lại.');
        } finally {
          submitting = false;
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    return bannerEl;
  }

  function buildPreviewBannerCopy(pct, options, sessionData) {
    const opts = options && typeof options === 'object' ? options : {};
    const sess = opts.sessionData || sessionData || toolPreviewState.sessionData || null;
    const isL2Preview = Boolean(
      ((opts.role || (sess && sess.role)) === 'l2') &&
        pct !== null &&
        pct > 0 &&
        pct < 100
    );
    const pillText = isL2Preview
      ? '🔓 Gói hiện tại mở ' + pct + '% • Cần Pass cao hơn để xem 100%'
      : pct !== null && pct > 0 && pct < 100
        ? '🔓 Đang xem thử ' + pct + '% nội dung miễn phí'
        : '🔐 Nội dung cần Pass để xem đầy đủ';
    const promptText =
      typeof opts.promptText === 'string' && opts.promptText.trim()
        ? opts.promptText
        : VQV_PREVIEW_PROMPT;
    const subtitleText =
      typeof opts.subtitleText === 'string' && opts.subtitleText.trim()
        ? opts.subtitleText
        : isL2Preview
          ? 'Gói hiện tại của bạn đang mở ' +
            pct +
            '% nội dung mục này. Website hoàn toàn phi thương mại, không thu tiền — nhập Pass cấp cao hơn để mở trọn vẹn 100%.'
          : VQV_PREVIEW_SUBTITLE;
    const placeholder = isL2Preview
      ? 'Nhập Pass cấp cao hơn để mở 100%...'
      : 'Nhập Pass hữu duyên để mở khóa...';
    return { pillText, promptText, subtitleText, placeholder };
  }

  function syncAllPreviewBannerCopy(pct, sessionData) {
    if (typeof document === 'undefined') return;
    const banners = document.querySelectorAll('[data-vqv-preview-banner="1"], #vqv-preview-lock-banner');
    if (!banners || !banners.length) return;
    const copy = buildPreviewBannerCopy(pct, null, sessionData);
    banners.forEach((banner) => {
      const pillEl = banner.querySelector('.vqv-preview-lock-pill');
      if (pillEl && pillEl.textContent !== copy.pillText) {
        pillEl.textContent = copy.pillText;
      }
      const subEl = banner.querySelector('.vqv-preview-lock-sub');
      if (subEl && subEl.textContent !== copy.subtitleText) {
        subEl.textContent = copy.subtitleText;
      }
      const inpEl = banner.querySelector('.vqv-preview-lock-input, input[type="password"]');
      if (inpEl && inpEl.getAttribute('placeholder') !== copy.placeholder) {
        inpEl.setAttribute('placeholder', copy.placeholder);
      }
    });
  }

  function createPreviewLockBannerEl(opts) {
    ensureSharedPreviewBannerStyles();
    const options = opts && typeof opts === 'object' ? opts : {};
    const sess = options.sessionData || toolPreviewState.sessionData || null;
    const pct = clampPreviewPct(
      options.effectivePercent !== undefined
        ? options.effectivePercent
        : options.freePercent !== undefined
          ? options.freePercent
          : getEffectivePreviewPct(sess)
    );
    const copy = buildPreviewBannerCopy(pct, options, sess);

    const banner = document.createElement('section');
    if (options.assignId !== false) {
      banner.id = 'vqv-preview-lock-banner';
    }
    banner.className = 'vqv-preview-lock-banner';
    banner.setAttribute('data-vqv-preview-banner', '1');
    banner.setAttribute('aria-label', 'Mở khóa đọc trọn vẹn bằng Pass');
    banner.innerHTML =
      '<div class="vqv-preview-lock-pill">' + escapeRstHtml(copy.pillText) + '</div>' +
      '<h3 class="vqv-preview-lock-title">' + escapeRstHtml(copy.promptText) + '</h3>' +
      '<p class="vqv-preview-lock-sub">' + escapeRstHtml(copy.subtitleText) + '</p>' +
      '<form class="vqv-preview-lock-form" novalidate>' +
        '<div class="vqv-preview-lock-group">' +
          '<div class="vqv-preview-lock-input-wrap">' +
            '<input type="password" class="vqv-preview-lock-input" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="' + escapeRstHtml(copy.placeholder) + '" aria-label="Pass mở khóa toàn bộ nội dung">' +
            '<button type="button" class="vqv-preview-lock-eye" aria-label="Hiện hoặc ẩn Pass" aria-pressed="false">👁</button>' +
          '</div>' +
          '<button type="submit" class="vqv-preview-lock-btn">Mở Khóa Toàn Bộ</button>' +
        '</div>' +
        '<p class="vqv-preview-lock-err" hidden></p>' +
      '</form>';

    return bindPreviewLockBanner(banner, options);
  }

  function renderPreviewLockBanner(anchorElOrSelector, opts) {
    if (typeof document === 'undefined') return null;
    const options = opts && typeof opts === 'object' ? opts : {};
    let anchor = null;
    if (typeof anchorElOrSelector === 'string') {
      anchor = document.querySelector(anchorElOrSelector);
    } else if (anchorElOrSelector && anchorElOrSelector.nodeType === 1) {
      anchor = anchorElOrSelector;
    }
    if (!anchor) return null;

    if (options.assignId !== false && options.replaceExisting !== false) {
      const existing = document.getElementById('vqv-preview-lock-banner');
      if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }
    }

    const banner = createPreviewLockBannerEl(options);
    const pos = options.position || 'afterend';
    if (pos === 'beforeend') {
      anchor.appendChild(banner);
    } else if (pos === 'afterbegin') {
      anchor.insertBefore(banner, anchor.firstChild);
    } else if (pos === 'beforebegin' && anchor.parentNode) {
      anchor.parentNode.insertBefore(banner, anchor);
    } else if (anchor.parentNode) {
      anchor.parentNode.insertBefore(banner, anchor.nextSibling);
    } else {
      anchor.appendChild(banner);
    }
    return banner;
  }

  function isPreviewNoiseBlock(el) {
    if (!el || el.nodeType !== 1) return true;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') return true;
    if (
      el.id === 'vqv-preview-lock-banner' ||
      el.hasAttribute('data-vqv-preview-banner') ||
      el.classList.contains('vqv-preview-lock-banner') ||
      el.classList.contains('vqv-luan-footer-menu') ||
      el.classList.contains('vqv-readmode-bar') ||
      el.classList.contains('kt-foot') ||
      el.classList.contains('mu')
    ) {
      return true;
    }
    if (el.id === 'lp-glossary-host' || el.id === 'kt-glossary-host' || el.id === 'tvud-glossary-host') {
      return !el.children.length && !String(el.textContent || '').trim();
    }
    return false;
  }

  function isPreviewPlaceholderBlock(blocks) {
    if (!blocks || !blocks.length) return true;
    if (blocks.length === 1) {
      const only = blocks[0];
      if (
        only.classList.contains('pa5-tl-loading') ||
        only.classList.contains('nt-empty') ||
        only.classList.contains('tvdict-empty') ||
        only.classList.contains('tvdict-tab-lock-card') ||
        only.querySelector('.tvdict-tab-lock-card')
      ) {
        return true;
      }
      const txt = String(only.textContent || '').trim();
      if (!txt || /^(đang tổng hợp|đang cập nhật|đang tải|đang chờ lá số|nhập từ khóa|không tìm thấy)/i.test(txt)) {
        return true;
      }
    }
    return false;
  }

  function resolveTruncatableHostAndBlocks(rootHost) {
    if (!rootHost) return { host: null, blocks: [] };
    let host = rootHost;
    let blocks = Array.from(host.children).filter((el) => !isPreviewNoiseBlock(el));
    // Unwrap single non-card container so wrapped readings still truncate cleanly
    for (let depth = 0; depth < 2 && blocks.length === 1; depth++) {
      const only = blocks[0];
      if (
        only.classList.contains('lg-item') ||
        only.classList.contains('pa5-tl-pillar') ||
        only.classList.contains('tvdict-card') ||
        only.classList.contains('tvdict-item') ||
        only.classList.contains('nt-card') ||
        only.classList.contains('m48-item') ||
        only.classList.contains('xq-card') ||
        only.tagName === 'P' ||
        only.tagName === 'UL' ||
        only.tagName === 'OL' ||
        only.tagName === 'TABLE'
      ) {
        break;
      }
      const inner = Array.from(only.children).filter((el) => !isPreviewNoiseBlock(el));
      if (inner.length >= 2) {
        host = only;
        blocks = inner;
      } else {
        break;
      }
    }
    return { host: host, blocks: blocks };
  }

  function hasAdjacentPreviewBanner(anchorEl, position) {
    if (!anchorEl) return false;
    if (position === 'beforeend') {
      return Boolean(anchorEl.querySelector(':scope > [data-vqv-preview-banner="1"]'));
    }
    const next = anchorEl.nextElementSibling;
    return Boolean(next && next.hasAttribute && next.hasAttribute('data-vqv-preview-banner'));
  }

  function truncateHostWithBanner(blockHost, bannerAnchor, bannerPos, pct) {
    if (!blockHost) return false;
    const resolved = resolveTruncatableHostAndBlocks(blockHost);
    const host = resolved.host;
    const blocks = resolved.blocks;
    if (!host || isPreviewPlaceholderBlock(blocks)) return false;

    const alreadyHasFade = blocks.some((el) => el.classList.contains('vqv-preview-fade'));
    const alreadyHasBanner = hasAdjacentPreviewBanner(bannerAnchor || host, bannerPos || 'afterend');
    if (alreadyHasFade && alreadyHasBanner) {
      return false;
    }

    const total = blocks.length;
    const keepCount =
      total >= 2
        ? Math.max(1, Math.min(total - 1, Math.round((total * pct) / 100)))
        : 1;

    for (let i = keepCount; i < total; i++) {
      const rm = blocks[i];
      if (rm && rm.parentNode) {
        rm.parentNode.removeChild(rm);
      }
    }

    const keptBlocks = blocks.slice(0, keepCount);
    keptBlocks.forEach((el, idx) => {
      el.classList.toggle('vqv-preview-fade', idx === keptBlocks.length - 1);
    });

    const mountAnchor = bannerAnchor || host;
    if (!hasAdjacentPreviewBanner(mountAnchor, bannerPos || 'afterend')) {
      renderPreviewLockBanner(mountAnchor, {
        position: bannerPos || 'afterend',
        effectivePercent: pct,
        freePercent: pct,
        sessionData: toolPreviewState.sessionData,
        assignId: false,
        replaceExisting: false,
      });
    }
    toolPreviewState.didTruncate = true;
    return true;
  }

  function syncPrimaryPreviewBannerId() {
    if (typeof document === 'undefined') return;
    const banners = Array.from(document.querySelectorAll('[data-vqv-preview-banner="1"]'));
    if (!banners.length) return;
    let chosen = banners.find((b) => !b.closest('details.vqv-seo-accordion:not([open])'));
    if (!chosen) chosen = banners[0];
    banners.forEach((b) => {
      if (b === chosen) {
        b.id = 'vqv-preview-lock-banner';
      } else if (b.id === 'vqv-preview-lock-banner') {
        b.removeAttribute('id');
      }
    });
  }

  function detectSsrPreviewPage() {
    if (toolPreviewState.ssrChecked) return toolPreviewState.isSsrPreview;
    toolPreviewState.ssrChecked = true;
    if (typeof document === 'undefined') return false;
    const ssrMarker = document.querySelector('[data-vqv-ssr-preview="1"], #vqv-preview-lock-banner[data-vqv-ssr="1"]');
    const preExistingBanner = document.getElementById('vqv-preview-lock-banner');
    const isStaticArticleRoute = Boolean(
      document.querySelector('.tv-article-content, #vqv-blog-single .tv-article-box, #blog-titles-container, .tv-seo[data-vqv-seo-keep-open="1"]')
    );
    toolPreviewState.isSsrPreview = Boolean(
      ssrMarker || (preExistingBanner && !toolPreviewState.didTruncate && isStaticArticleRoute)
    );
    return toolPreviewState.isSsrPreview;
  }

  function enforceClientPreviewTruncation(pctInput) {
    if (typeof document === 'undefined' || !document.body) return;
    if (hasBuiltInAuthController()) return;
    const sess = toolPreviewState.sessionData;
    if (sess && (sess.pageAllowed === true || sess.unlimited === true || sess.role === 'master')) {
      return;
    }

    const rawPct =
      pctInput !== undefined && pctInput !== null ? pctInput : getEffectivePreviewPct(sess);
    const pct = clampPreviewPct(rawPct);
    if (pct === null || pct <= 0 || pct >= 100) return;

    const existingBanner = document.getElementById('vqv-preview-lock-banner');
    if (existingBanner) {
      bindPreviewLockBanner(existingBanner);
    }

    if (detectSsrPreviewPage()) {
      return;
    }

    toolPreviewState.isApplying = true;
    try {
      // 1) Panel-specific targets (preserve navigation, input forms, tabs, and #tv-board)
      const panelTargets = [
        {
          hostSel: '#tv-luong-panel #lp-content > .lp-section',
          fallbackSel: '#tv-luong-panel #lp-content',
          anchorSel: '#tv-luong-panel #lp-content > .lp-section',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-khamthien-panel #kt-content > .kt-sec',
          fallbackSel: '#tv-khamthien-panel #kt-content',
          anchorSel: '#tv-khamthien-panel #kt-content > .kt-sec',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-tvud-panel #tvud-content > .tvud-body',
          fallbackSel: '#tv-tvud-panel #tvud-content',
          anchorSel: '#tv-tvud-panel #tvud-content > .tvud-body',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-tvhd-panel #tvhd-content > .tvhd-body',
          fallbackSel: '#tv-tvhd-panel #tvhd-content',
          anchorSel: '#tv-tvhd-panel #tvhd-content > .tvhd-body',
          pos: 'afterend',
        },
        {
          hostSel: '#tkt-lg > .body',
          anchorSel: '#tkt-lg > .body',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-luan-list',
          anchorSel: '#tv-luan-list',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-luanvan .tl-panel > .tl-body',
          fallbackSel: '#tv-luanvan .tl-panel',
          anchorSel: '#tv-luanvan .tl-panel > .tl-body',
          pos: 'afterend',
        },
        {
          hostSel: '#pa5-tong-luan-body',
          anchorSel: '#pa5-tong-luan-body',
          pos: 'afterend',
        },
        {
          hostSel: '#pa5-daivan-body',
          anchorSel: '#pa5-daivan-body',
          pos: 'afterend',
        },
        {
          hostSel: '#tdct-wrap .tdct-panel > .tdct-body',
          fallbackSel: '#tdct-wrap .tdct-body',
          anchorSel: '#tdct-wrap .tdct-panel > .tdct-body',
          pos: 'afterend',
        },
        {
          hostSel: '#m48-list',
          anchorSel: '#m48-list',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-phu > .tp-body',
          fallbackSel: '#tv-phu',
          anchorSel: '#tv-phu > .tp-body',
          pos: 'beforeend',
        },
        {
          hostSel: '#nt-results',
          anchorSel: '#nt-results',
          pos: 'afterend',
        },
        {
          hostSel: '#ktls-output .ktls-sections-wrap',
          fallbackSel: '#ktls-output',
          anchorSel: '#ktls-output .ktls-sections-wrap',
          pos: 'afterend',
        },
        {
          hostSel: '#tv-dict-search-box .tvdict-results',
          fallbackSel: '.tvdict-results',
          anchorSel: '#tv-dict-search-box .tvdict-results',
          pos: 'beforeend',
        },
      ];

      panelTargets.forEach((spec) => {
        const host =
          document.querySelector(spec.hostSel) ||
          (spec.fallbackSel ? document.querySelector(spec.fallbackSel) : null);
        if (!host) return;
        const anchor = (spec.anchorSel && document.querySelector(spec.anchorSel)) || host;
        truncateHostWithBanner(host, anchor, spec.pos, pct);
      });

      // 2) Xem Quẻ (#o / #xq-result): truncate inside each .xq-method-pane while keeping hexagrams & tabs intact
      const xqRoot = document.getElementById('xq-result') || document.getElementById('o');
      if (xqRoot) {
        const panes = Array.from(xqRoot.querySelectorAll('.xq-method-pane'));
        if (panes.length) {
          let anyTruncated = false;
          panes.forEach((pane) => {
            const resolved = resolveTruncatableHostAndBlocks(pane);
            const blocks = resolved.blocks;
            if (!resolved.host || isPreviewPlaceholderBlock(blocks)) return;
            const hasFade = blocks.some((el) => el.classList.contains('vqv-preview-fade'));
            if (hasFade) return;
            const total = blocks.length;
            const keepCount =
              total >= 2
                ? Math.max(1, Math.min(total - 1, Math.round((total * pct) / 100)))
                : 1;
            for (let i = keepCount; i < total; i++) {
              if (blocks[i] && blocks[i].parentNode) blocks[i].parentNode.removeChild(blocks[i]);
            }
            const kept = blocks.slice(0, keepCount);
            kept.forEach((el, idx) => {
              el.classList.toggle('vqv-preview-fade', idx === kept.length - 1);
            });
            anyTruncated = true;
            toolPreviewState.didTruncate = true;
          });
          const lastPane = panes[panes.length - 1];
          if ((anyTruncated || panes.length) && !hasAdjacentPreviewBanner(lastPane, 'afterend')) {
            renderPreviewLockBanner(lastPane, {
              position: 'afterend',
              effectivePercent: pct,
              freePercent: pct,
              sessionData: toolPreviewState.sessionData,
              assignId: false,
              replaceExisting: false,
            });
          }
        } else {
          truncateHostWithBanner(xqRoot, xqRoot, 'beforeend', pct);
        }
      }

      // 3) Cross-origin static article fallback (when static host did not run SSR Worker HTML slice)
      if (isCrossOriginHost()) {
        const staticHosts = document.querySelectorAll(
          '.tv-article-content, #vqv-blog-single .tv-article-box, #blog-titles-container'
        );
        staticHosts.forEach((host) => {
          truncateHostWithBanner(host, host, 'beforeend', pct);
        });
      }

      // 4) .tv-seo guides across tool/info pages
      document.querySelectorAll('.tv-seo').forEach((seoEl) => {
        truncateHostWithBanner(seoEl, seoEl, 'beforeend', pct);
      });

      syncPrimaryPreviewBannerId();
    } finally {
      if (toolPreviewState.observer && typeof toolPreviewState.observer.takeRecords === 'function') {
        try { toolPreviewState.observer.takeRecords(); } catch (e) {}
      }
      toolPreviewState.isApplying = false;
    }
  }

  function scheduleClientPreviewTruncation() {
    if (!toolPreviewState.active || toolPreviewState.isApplying) return;
    if (toolPreviewState.debounceTimer) {
      clearTimeout(toolPreviewState.debounceTimer);
    }
    toolPreviewState.debounceTimer = setTimeout(function () {
      toolPreviewState.debounceTimer = null;
      if (toolPreviewState.active && !toolPreviewState.isApplying) {
        enforceClientPreviewTruncation(getEffectivePreviewPct(toolPreviewState.sessionData));
      }
    }, 60);
  }

  function ensurePreviewMutationObserver() {
    if (typeof MutationObserver !== 'function' || typeof document === 'undefined' || !document.body) {
      return;
    }
    if (toolPreviewState.observer) return;
    toolPreviewState.observer = new MutationObserver(function (mutations) {
      if (!toolPreviewState.active || toolPreviewState.isApplying) return;
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList' && (m.addedNodes && m.addedNodes.length)) {
          const targetEl = m.target && m.target.nodeType === 1 ? m.target : null;
          if (
            targetEl &&
            (targetEl.id === 'vqv-preview-lock-banner' ||
              (targetEl.closest && targetEl.closest('[data-vqv-preview-banner="1"]')))
          ) {
            continue;
          }
          scheduleClientPreviewTruncation();
          break;
        }
      }
    });
    toolPreviewState.observer.observe(document.body, { childList: true, subtree: true });
  }

  function activateToolPreviewMode(pct, sessionData) {
    const prevPct = toolPreviewState.effectivePercent;
    const rawPct =
      pct !== undefined && pct !== null
        ? pct
        : sessionData
          ? getEffectivePreviewPct(sessionData)
          : readPreviewMetaPercent();
    const cleanPct = clampPreviewPct(rawPct);
    if (cleanPct === null || cleanPct <= 0 || cleanPct >= 100) return;
    if (hasBuiltInAuthController()) return;

    if (
      toolPreviewState.didTruncate &&
      prevPct > 0 &&
      prevPct < 100 &&
      prevPct !== cleanPct &&
      typeof window !== 'undefined' &&
      window.location &&
      typeof window.location.reload === 'function'
    ) {
      window.location.reload();
      return;
    }

    toolPreviewState.active = true;
    toolPreviewState.effectivePercent = cleanPct;
    toolPreviewState.freePercent = cleanPct;
    if (sessionData) toolPreviewState.sessionData = sessionData;

    const activeSess = toolPreviewState.sessionData;
    if (activeSess && activeSess.authenticated === true && activeSess.role === 'l2' && activeSess.expiresAt) {
      mountOrUpdateRstTopbar(activeSess);
    } else {
      if (rstState.active) {
        unmountRstTopbar();
      }
      applyRstCopyProtection(false);
    }
    if (document.documentElement) {
      document.documentElement.setAttribute('data-vqv-preview-pct', String(cleanPct));
    }

    enforceClientPreviewTruncation(cleanPct);
    syncAllPreviewBannerCopy(cleanPct, activeSess);
    ensurePreviewMutationObserver();

    if (!toolPreviewState.listenersWired) {
      toolPreviewState.listenersWired = true;
      window.addEventListener('storage', function (e) {
        if (e && e.key === RST_AUTH_SYNC_KEY && toolPreviewState.active) {
          checkRestrictedToolSession();
        }
      });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && toolPreviewState.active) {
          checkRestrictedToolSession();
        }
      });
    }
  }

  function deactivateToolPreviewMode(reloadIfTruncated) {
    toolPreviewState.active = false;
    toolPreviewState.effectivePercent = 100;
    toolPreviewState.freePercent = 100;
    toolPreviewState.sessionData = null;
    if (toolPreviewState.debounceTimer) {
      clearTimeout(toolPreviewState.debounceTimer);
      toolPreviewState.debounceTimer = null;
    }
    if (toolPreviewState.observer) {
      try { toolPreviewState.observer.disconnect(); } catch (e) {}
      toolPreviewState.observer = null;
    }
    if (document.documentElement) {
      document.documentElement.removeAttribute('data-vqv-preview-pct');
    }
    if (reloadIfTruncated && toolPreviewState.didTruncate) {
      window.location.reload();
    }
  }

  function initClientPreviewEarlyFromMeta() {
    if (hasBuiltInAuthController()) return;
    const existingBanner = typeof document !== 'undefined' ? document.getElementById('vqv-preview-lock-banner') : null;
    if (existingBanner) {
      bindPreviewLockBanner(existingBanner);
    }
    const metaPct = readPreviewMetaPercent();
    if (metaPct !== null) {
      activateToolPreviewMode(metaPct, null);
    }
  }

  async function checkRestrictedToolSession() {
    if (rstChecking || rstExpiring) return;
    if (typeof window === 'undefined' || !window.location || window.location.protocol === 'file:') return;
    if (hasBuiltInAuthController()) return;

    rstChecking = true;
    try {
      const pagePath = window.location.pathname || '/';
      const resp = await fetch('/api/auth/session?page=' + encodeURIComponent(pagePath), {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!resp.ok) return;
      const data = await resp.json().catch(() => null);
      if (!data) return;

      const effPct = getEffectivePreviewPct(data);
      const isFullAccess = Boolean(
        data.pageAllowed === true ||
          data.unlimited === true ||
          data.role === 'master' ||
          effPct >= 100
      );
      const isPreview = Boolean(
        !isFullAccess &&
          effPct > 0 &&
          effPct < 100 &&
          (data.previewAllowed === true || data.pageAllowed === false)
      );

      if (isPreview) {
        activateToolPreviewMode(effPct, data);
        return;
      }

      if (toolPreviewState.active) {
        deactivateToolPreviewMode(isFullAccess);
      }

      if (data.pageRestricted !== true) {
        if (rstState.active) {
          unmountRstTopbar();
        }
        return;
      }
      if (data.pageAllowed === false || !data.authenticated) {
        if (isCrossOriginHost()) {
          mountStaticHostGateLock(data);
        } else {
          window.location.reload();
        }
        return;
      }
      mountOrUpdateRstTopbar(data);
    } catch (e) {
      // Silent no-op when running against plain static server without Worker API
    } finally {
      rstChecking = false;
    }
  }

  function scheduleRestrictedToolSessionCheck() {
    if (typeof window === 'undefined' || !window.location || window.location.protocol === 'file:') return;
    const delayMs = isCrossOriginHost() || toolPreviewState.active ? 0 : 60;
    setTimeout(function () {
      if (!hasBuiltInAuthController()) {
        checkRestrictedToolSession();
      }
    }, delayMs);
  }

  // 9D. SITE-WIDE COLLAPSIBLE SEO ACCORDION (.tv-seo -> <details class="vqv-seo-accordion">)
  const SEO_TOGGLE_LABEL = 'Đọc thêm phần Hướng dẫn không cần thiết';

  // Kiểm tra trang giữ nguyên nội dung .tv-seo mở sẵn (không ẩn, không bọc accordion)
  function isSeoCollapseDisabledPage() {
    if (typeof document !== 'undefined' && document.body && document.body.dataset && document.body.dataset.noSeoCollapse === '1') {
      return true;
    }
    const normPath = normalizeNavPath(typeof window !== 'undefined' && window.location ? window.location.pathname : '/');
    return matchesNormRoute(normPath, '/huu-duyen');
  }

  function ensureSeoAccordionCss() {
    if (typeof document === 'undefined') return;
    if (isSeoCollapseDisabledPage()) return;
    const host = document.head || document.documentElement;
    if (!host || document.getElementById('vqv-seo-accordion-css')) return;
    const st = document.createElement('style');
    st.id = 'vqv-seo-accordion-css';
    st.textContent =
      'body:not([data-no-seo-collapse="1"]) .tv-seo:not([data-vqv-seo-wrapped="1"]):not([data-vqv-seo-keep-open="1"]){display:none !important}' +
      'details.vqv-seo-accordion{display:block;width:100%;max-width:1200px;margin:18px auto 22px;padding:0;box-sizing:border-box;border:1px solid #D5DDD6;border-radius:12px;background:#FFFFFF;overflow:hidden;box-shadow:0 2px 8px rgba(4,57,39,.04)}' +
      'details.vqv-seo-accordion>summary.vqv-seo-summary{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:42px;box-sizing:border-box;margin:0;padding:10px 14px;background:#FFF8E7;color:#064E3B;font-family:inherit;font-size:13.5px;font-weight:700;line-height:1.3;cursor:pointer;list-style:none;user-select:none;border:none;border-bottom:1px solid #D9C382;transition:background .18s ease,color .18s ease,border-color .18s ease}' +
      'details.vqv-seo-accordion>summary.vqv-seo-summary::-webkit-details-marker,details.vqv-seo-accordion>summary.vqv-seo-summary::marker{display:none;content:""}' +
      'details.vqv-seo-accordion>summary.vqv-seo-summary:hover{background:#FEF3C7;color:#043927}' +
      'details.vqv-seo-accordion>summary.vqv-seo-summary:focus-visible{outline:2px solid #C9922E;outline-offset:-2px}' +
      'details.vqv-seo-accordion[open]>summary.vqv-seo-summary{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-bottom-color:#C9922E}' +
      '.vqv-seo-summary-text{min-width:0;flex:1 1 auto;text-align:left}' +
      '.vqv-seo-chevron{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:24px;height:24px;border-radius:999px;background:rgba(6,78,59,.10);color:#064E3B;transition:transform .2s ease,background .18s ease,color .18s ease}' +
      'details.vqv-seo-accordion[open]>summary.vqv-seo-summary .vqv-seo-chevron{transform:rotate(180deg);background:rgba(254,243,199,.18);color:#FEF3C7}' +
      'details.vqv-seo-accordion:not([open])>.tv-seo{display:none !important}' +
      'details.vqv-seo-accordion[open]>.tv-seo{display:block !important}' +
      'details.vqv-seo-accordion>.tv-seo{max-width:100% !important;margin:0 !important;padding:22px 24px !important;border:none !important;border-radius:0 !important;box-shadow:none !important;background:transparent !important}' +
      'details.vqv-seo-accordion>.tv-seo>:first-child{margin-top:0 !important}' +
      'details.vqv-seo-accordion>.tv-seo>:last-child{margin-bottom:0 !important}' +
      '@media(max-width:768px){details.vqv-seo-accordion{margin:14px auto 18px;border-radius:10px}details.vqv-seo-accordion>summary.vqv-seo-summary{padding:10px 12px;font-size:13.5px;gap:10px}details.vqv-seo-accordion>.tv-seo{padding:16px 14px !important;font-size:15px}}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion{border-color:#C9922E !important;background:#1E293B !important;box-shadow:0 2px 10px rgba(0,0,0,.22)}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>summary.vqv-seo-summary{background:#FFF8E7 !important;color:#064E3B !important;border-bottom-color:#D9C382 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>summary.vqv-seo-summary:hover{background:#FEF3C7 !important;color:#043927 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion[open]>summary.vqv-seo-summary{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%) !important;border-bottom-color:#C9922E !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion .vqv-seo-chevron{background:rgba(6,78,59,.10) !important;color:#064E3B !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion[open] .vqv-seo-chevron{background:rgba(254,243,199,.18) !important;color:#FEF3C7 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo{background:#1E293B !important;color:#E2E8F0 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo :is(h2,h3){color:#FDE68A !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo :is(p,li){color:#E2E8F0 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo a{color:#5EEAD4 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo .tv-card{background:#0F172A !important;border-color:#334155 !important;color:#E2E8F0 !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo .tv-card h3{color:#FDE68A !important}' +
      ':is(html.dark,html.vqv-dark,body.dark,body.vqv-dark,[data-theme="dark"],.dark-mode) details.vqv-seo-accordion>.tv-seo .tv-quote{background:#0F172A !important;border-left-color:#F59E0B !important;color:#FEF3C7 !important}';
    host.appendChild(st);
  }

  // Wrap every .tv-seo block across all pages inside a collapsed <details class="vqv-seo-accordion">
  function collapseSeoSections() {
    if (typeof document === 'undefined' || !document.body) return;
    if (isSeoCollapseDisabledPage()) return;
    ensureSeoAccordionCss();
    const seoNodes = document.querySelectorAll('.tv-seo');
    if (!seoNodes || !seoNodes.length) return;

    // Remove legacy homepage toggle bar so only the unified accordion label appears
    const legacyDrawerBar = document.getElementById('pa5-seo-drawer-bar');
    if (legacyDrawerBar && legacyDrawerBar.parentNode) {
      legacyDrawerBar.parentNode.removeChild(legacyDrawerBar);
    }

    seoNodes.forEach(function (seoEl) {
      if (!seoEl || !seoEl.parentNode) return;
      if (seoEl.getAttribute('data-vqv-seo-keep-open') === '1') return;
      if (seoEl.closest && seoEl.closest('.vqv-seo-accordion')) {
        seoEl.setAttribute('data-vqv-seo-wrapped', '1');
        return;
      }

      // Unhide homepage #pa5-seo-section so <details> controls visibility cleanly
      if (seoEl.hasAttribute('hidden')) {
        seoEl.removeAttribute('hidden');
      }
      seoEl.hidden = false;

      const details = document.createElement('details');
      details.className = 'vqv-seo-accordion';

      const summary = document.createElement('summary');
      summary.className = 'vqv-seo-summary';
      summary.innerHTML =
        '<span class="vqv-seo-summary-text">' + SEO_TOGGLE_LABEL + '</span>' +
        '<span class="vqv-seo-chevron" aria-hidden="true">' +
          '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</span>';

      seoEl.parentNode.insertBefore(details, seoEl);
      details.appendChild(summary);
      details.appendChild(seoEl);
      seoEl.setAttribute('data-vqv-seo-wrapped', '1');
    });
  }

  // Inject early CSS immediately on script parse to prevent flash of unwrapped .tv-seo
  ensureSeoAccordionCss();

  // 10. INITIALIZATION & RE-RENDER LISTENERS
  function init() {
    ensureSampleHintStyles();
    ensureGlobalSampleHintListeners();
    isTongLuanPage = isTongLuanContext();
    upgradeSubpageChrome();
    syncFixedNavSpacer();
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(syncFixedNavSpacer);
    }
    ensureFooterDoSoLink();
    applyGroupLink(activeGroupLinkUrl, { persistCache: false });
    // Pre-create toast so copy button click never causes childList DOM mutations
    getOrCreateToast();

    // Restore active chart & profile state
    restoreActiveChart();
    renderUniversalUI();
    collapseSeoSections();
    ensureReadModeBar();
    applyViewerName();
    handleInitialHashOrRouting();
    initGuideBootstrap();
    initClientPreviewEarlyFromMeta();
    scheduleRestrictedToolSessionCheck();
    syncPassLockedMenuPaths();

    // Listen for form submissions & edits on #tv-form pages ONLY
    const tvForm = hasTvChartForm() ? document.getElementById('tv-form') : null;
    if (tvForm && !tvForm._vqv_cache_wired) {
      tvForm._vqv_cache_wired = true;
      let formAutoSaveTimer = null;

      tvForm.addEventListener('submit', function () {
        clearTimeout(formAutoSaveTimer);
        const hasEdit = Boolean(
          userModifiedForm ||
          (typeof window !== 'undefined' && window.__VQV_USER_EDITED_FORM) ||
          (tvForm.dataset && tvForm.dataset.vqvUserEdited === 'true') ||
          !isSampleChartState(tvForm)
        );
        userModifiedForm = hasEdit;
        saveActiveChart(null, { writeHandoff: true });
        userModifiedForm = false;
      }, true);

      // Save immediately on committed field change (both real user & automated programmatic change)
      tvForm.addEventListener('change', function (e) {
        if (isRestoring) return;
        const target = e && e.target;
        if (target && target.dataset && target.dataset.vqvApplyingSample === '1') return;
        clearTimeout(formAutoSaveTimer);
        if (target && target.tagName === 'SELECT') {
          target.classList.remove('tv-dflt', 'vqv-sample-dflt');
        }
        tvForm.dataset.vqvUserEdited = 'true';
        if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
        userModifiedForm = true;
        if (isTvFormDateReadyForSave()) {
          saveActiveChart();
        }
      });

      // Debounced auto-save while typing into text/number inputs
      tvForm.addEventListener('input', function (e) {
        if (isRestoring) return;
        const target = e && e.target;
        if (target && target.dataset && target.dataset.vqvApplyingSample === '1') return;
        tvForm.dataset.vqvUserEdited = 'true';
        if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
        userModifiedForm = true;
        clearTimeout(formAutoSaveTimer);
        formAutoSaveTimer = setTimeout(() => {
          if (!isRestoring && isTvFormDateReadyForSave()) {
            saveActiveChart();
          }
        }, 140);
      });

      // Also persist when toggling [Dương | Âm] calendar pills or #tv-kvl-tvvn / #tv-show-luu outside #tv-form
      document.querySelectorAll('.pa5-cal-pill').forEach(btn => {
        btn.addEventListener('click', function () {
          if (isRestoring) return;
          if (!isSampleChartState(tvForm)) {
            tvForm.dataset.vqvUserEdited = 'true';
            if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
            userModifiedForm = true;
          }
          setTimeout(() => {
            if (!isRestoring && isTvFormDateReadyForSave()) saveActiveChart();
          }, 0);
        });
      });

      document.addEventListener('change', function (e) {
        if (!e.target || isRestoring) return;
        if (e.target.id === 'tv-show-luu') {
          try {
            sessionStorage.setItem('vqv_user_toggled_show_luu', 'true');
          } catch (err) {}
          tvForm.dataset.vqvUserEdited = 'true';
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
          userModifiedForm = true;
          saveActiveChart();
        } else if (e.target.id === 'tv-kvl-tvvn') {
          tvForm.dataset.vqvUserEdited = 'true';
          if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = true;
          userModifiedForm = true;
          saveActiveChart();
        }
      });
    }

    // Navigation click listener: flush uncommitted #tv-form edits & write handoff when going to /do-so-la-so, /do-so-tai-chinh, /do-so-12-cung or /noi-truyen
    if (!document._vqv_nav_click_wired) {
      document._vqv_nav_click_wired = true;
      document.addEventListener('click', function (e) {
        const link = e.target && e.target.closest ? e.target.closest('a[href], .menu a, .vqv-nav-item, #menu-box a, .tv-flist a, .tv-card a') : null;
        if (!link || isRestoring || !hasTvChartForm()) return;
        const href = String(link.getAttribute('href') || '');
        const isPassPageHandoff = /do-so-la-so|do-so-tai-chinh|do-so-12-cung|noi-truyen/i.test(href);
        if (userModifiedForm) {
          saveActiveChart(null, { writeHandoff: isPassPageHandoff });
          userModifiedForm = false;
        } else if (isPassPageHandoff) {
          const cur = getUnifiedProfile();
          if (cur && typeof sessionStorage !== 'undefined') {
            try { sessionStorage.setItem(DOSO_QUICK_HANDOFF_KEY, JSON.stringify(cur)); } catch (err) {}
          }
        }
      }, { capture: true, passive: true });
    }

    // Unload listeners: ONLY flush if user actually modified #tv-form on this page (never clobber storage from untouched/non-chart pages!)
    window.addEventListener('beforeunload', () => {
      if (!isRestoring && hasTvChartForm() && userModifiedForm) {
        saveActiveChart();
        userModifiedForm = false;
      }
    });
    window.addEventListener('pagehide', () => {
      if (!isRestoring && hasTvChartForm() && userModifiedForm) {
        saveActiveChart();
        userModifiedForm = false;
      }
    });

    // Cross-tab & bfcache storage sync: re-hydrate form immediately if another tab or back-navigation updates the birth chart
    window.addEventListener('storage', (e) => {
      if (!e || (e.key !== CHART_CACHE_KEY && e.key !== PROFILE_KEY && e.key !== LEGACY_CHART_CACHE_KEY)) return;
      if (!isRestoring) {
        userModifiedForm = false;
        if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = false;
        restoreActiveChart();
        applyViewerName();
      }
    });
    window.addEventListener('pageshow', () => {
      if (!isRestoring) {
        userModifiedForm = false;
        if (typeof window !== 'undefined') window.__VQV_USER_EDITED_FORM = false;
        restoreActiveChart();
        applyViewerName();
      }
    });

    // Listen for chart render events: keep unified storage in sync with rendered chart on #tv-form pages
    document.addEventListener('tv:render', () => {
      if (!isRestoring && hasTvChartForm()) {
        saveActiveChart();
      }
      const topNav = document.getElementById('vqv-nav-top');
      const bottomNav = document.getElementById('vqv-nav-bottom');
      const acc = document.getElementById('acc-root');
      if ((!isNoTopSchoolNavPage() && !topNav) || !bottomNav || (acc && !acc._vqv_wired)) {
        renderUniversalUI();
      }
      ensureReadModeBar();
      applyViewerName();
      if (toolPreviewState.active) {
        scheduleClientPreviewTruncation();
      }
    });

    // Listen for browser Back/Forward navigation between school hashes
    window.addEventListener('hashchange', () => {
      if (isTongLuanPage) {
        const hashTarget = resolveSchoolFromHash();
        if (hashTarget && hashTarget.key !== activeSchool.key && document.getElementById(hashTarget.panelId)) {
          switchSchool(hashTarget.key);
        }
      }
    });

    // Delegated in-page anchor click handler for school panels (e.g. hero CTA button href="#tv-luanvan")
    if (!document._vqv_anchor_wired) {
      document._vqv_anchor_wired = true;
      document.addEventListener('click', function(e) {
        const link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!link) return;
        const href = link.getAttribute('href');
        if (!href || href === '#' || href === '#lap-la-so') return;
        const targetId = href.substring(1);
        const targetSchool = SCHOOLS.find(s => s.panelId === targetId || s.key === targetId);
        if (targetSchool && isTongLuanPage && document.getElementById(targetSchool.panelId)) {
          e.preventDefault();
          switchSchool(targetSchool.key);
        }
      });
    }

    // Delegated smooth scroll to top tab bar when clicking bottom .vqv-footer-tab-btn
    if (!document._vqv_footer_scroll_wired) {
      document._vqv_footer_scroll_wired = true;
      document.addEventListener('click', (e) => {
        const footerBtn = e.target && e.target.closest ? e.target.closest('.vqv-footer-tab-btn') : null;
        if (!footerBtn) return;
        const container = footerBtn.closest(
          '#tv-luong-panel, #tv-tvud-panel, #tv-khamthien-panel, #tv-tvhd-panel, #tkt-lg, #tdct-wrap, #tv-luan, #tv-phu, #tv-luanvan, .acc-item, #o, #tv-ev48, .main-wrapper'
        ) || document;
        setTimeout(() => {
          const topTabBar = container.querySelector('.kt-tabs, .tvud-tabs, .lp-tabs, .tvhd-tabs, #tkt-lg .tabs, .tl-tabs, .ev48-tabs, .tabs');
          if (topTabBar && topTabBar.scrollIntoView) {
            try {
              topTabBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } catch (err) {
              topTabBar.scrollIntoView(true);
            }
          }
        }, 30);
      });
    }

    // Đồng bộ 1 lần sau khi panel trì hoãn khởi tạo (nếu chưa có nav hoặc thiếu wire)
    setTimeout(() => {
      const topNav = document.getElementById('vqv-nav-top');
      const bottomNav = document.getElementById('vqv-nav-bottom');
      const acc = document.getElementById('acc-root');
      if ((!isNoTopSchoolNavPage() && !topNav) || !bottomNav || (acc && !acc._vqv_wired)) {
        renderUniversalUI();
      }
      ensureReadModeBar();
      applyViewerName();
    }, 350);
  }

  // ============================================================================
  // 11. SHARED 2-MODE READING SWITCH (#vqv-readmode-bar) & STAR GLOSSARY HELPER
  // Áp dụng cho 6 trang trường phái: tu-vi-phi-tinh-luong-phai, tu-vi-kham-thien-tu-hoa,
  // tu-vi-ung-dung, tu-vi-hien-dai, tu-vi-nam-phai, tu-vi-mien-phi
  // ============================================================================
  const READMODE_SCHOOL_PANELS = {
    'tu-vi-phi-tinh-luong-phai': 'tv-luong-panel',
    'tu-vi-kham-thien-tu-hoa': 'tv-khamthien-panel',
    'tu-vi-ung-dung': 'tv-tvud-panel',
    'tu-vi-hien-dai': 'tv-tvhd-panel',
    'tu-vi-nam-phai': 'tkt-lg',
    'tu-vi-mien-phi': 'tv-luan'
  };

  function isTuViHienDaiReadModePage() {
    if (typeof window === 'undefined' || !window.location) return false;
    return normalizeNavPath(window.location.pathname || '') === '/tu-vi-hien-dai';
  }

  let currentReadMode = isTuViHienDaiReadModePage() ? 'stars' : 'plain';
  let readModeInitialized = false;
  let readModeHostObserver = null;

  function initDefaultReadMode() {
    if (readModeInitialized) return;
    readModeInitialized = true;
    const defaultMode = isTuViHienDaiReadModePage() ? 'stars' : 'plain';
    currentReadMode = defaultMode;
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('vqv-mode-stars', defaultMode === 'stars');
    }
  }

  function getReadMode() {
    initDefaultReadMode();
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('vqv-mode-stars')) {
      return 'stars';
    }
    return currentReadMode === 'stars' ? 'stars' : 'plain';
  }

  function syncReadModeBarButtons(barEl, mode) {
    if (!barEl) return;
    const isStars = mode === 'stars';
    barEl.querySelectorAll('.vqv-readmode-btn').forEach((btn) => {
      const active = btn.getAttribute('data-readmode') === (isStars ? 'stars' : 'plain');
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setReadMode(mode) {
    readModeInitialized = true;
    const normalized = mode === 'stars' ? 'stars' : 'plain';
    const isStars = normalized === 'stars';
    currentReadMode = normalized;
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('vqv-mode-stars', isStars);
    }
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.vqv-readmode-bar').forEach((barEl) => {
        syncReadModeBarButtons(barEl, normalized);
      });
    }
    if (typeof window !== 'undefined' && window.VQV_PA5 && typeof window.VQV_PA5.balanceRightColumnOverflow === 'function') {
      try { window.VQV_PA5.balanceRightColumnOverflow(); } catch (e) {}
    }
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      try {
        document.dispatchEvent(new CustomEvent('vqv:readmodechange', {
          detail: { mode: normalized },
          bubbles: true
        }));
      } catch (e) {}
    }
    return normalized;
  }

  function getTargetReadModePanelId() {
    if (typeof window === 'undefined' || !window.location) return '';
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('vqv-pa5-home')) return '';
    if (isTongLuanContext()) return '';
    const norm = normalizeNavPath(window.location.pathname || '');
    const slug = norm.replace(/^\//, '');
    return READMODE_SCHOOL_PANELS[slug] || '';
  }

  function createReadModeBarElement() {
    const bar = document.createElement('div');
    bar.className = 'vqv-readmode-bar';
    bar.id = 'vqv-readmode-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Chế độ đọc bài luận');
    const starsBtn = '<button type="button" class="vqv-readmode-btn" data-readmode="stars" aria-pressed="false">🌟 Đọc có giải thích về sao</button>';
    const plainBtn = '<button type="button" class="vqv-readmode-btn is-active" data-readmode="plain" aria-pressed="true">📖 Đọc suôn</button>';
    // Riêng /tu-vi-hien-dai đặt nút Đọc có giải thích về sao lên trước Đọc suôn
    bar.innerHTML = isTuViHienDaiReadModePage() ? (starsBtn + plainBtn) : (plainBtn + starsBtn);
    bar.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('.vqv-readmode-btn') : null;
      if (!btn) return;
      setReadMode(btn.getAttribute('data-readmode'));
    });
    syncReadModeBarButtons(bar, getReadMode());
    return bar;
  }

  function mountReadModeBarIntoPanel(panel) {
    if (!panel || typeof document === 'undefined') return null;
    let bar = panel.querySelector('#vqv-readmode-bar');
    if (!bar) {
      bar = createReadModeBarElement();
    } else {
      syncReadModeBarButtons(bar, getReadMode());
    }
    if (panel.firstElementChild !== bar) {
      panel.insertBefore(bar, panel.firstChild);
    }
    // Gắn MutationObserver trực tiếp trên panel để giữ #vqv-readmode-bar nếu script trang render lại innerHTML
    if (typeof MutationObserver === 'function' && !panel._vqv_readmode_obs) {
      const obs = new MutationObserver(() => {
        const curBar = panel.querySelector('#vqv-readmode-bar');
        if (!curBar || panel.firstElementChild !== curBar) {
          mountReadModeBarIntoPanel(panel);
        }
      });
      obs.observe(panel, { childList: true });
      panel._vqv_readmode_obs = obs;
    }
    return bar;
  }

  function ensureReadModeBar() {
    if (typeof document === 'undefined') return null;
    initDefaultReadMode();
    const panelId = getTargetReadModePanelId();
    if (!panelId) return null;
    const panel = document.getElementById(panelId);
    if (panel) {
      if (readModeHostObserver) {
        try { readModeHostObserver.disconnect(); } catch (e) {}
        readModeHostObserver = null;
      }
      return mountReadModeBarIntoPanel(panel);
    }
    // Chờ panel được dựng muộn bởi script trường phái
    if (typeof MutationObserver === 'function' && !readModeHostObserver) {
      const rootTarget = document.getElementById('vqv-split-stage') || document.getElementById('tv-app') || document.body;
      if (rootTarget) {
        readModeHostObserver = new MutationObserver(() => {
          const found = document.getElementById(panelId);
          if (found) {
            if (readModeHostObserver) {
              try { readModeHostObserver.disconnect(); } catch (e) {}
              readModeHostObserver = null;
            }
            mountReadModeBarIntoPanel(found);
          }
        });
        readModeHostObserver.observe(rootTarget, { childList: true, subtree: true });
      }
    }
    return null;
  }

  // Từ điển súc tích các sao trọng yếu dùng cho window.VQV.buildStarGlossaryBox()
  const STAR_GLOSSARY_ENTRIES = [
    // 14 Chính tinh
    { name: 'Tử Vi', group: 'Chính tinh', desc: 'Đế tinh chủ quyền uy, bản lĩnh lãnh đạo, tự trọng cao và năng lực cứu giải tai ương.' },
    { name: 'Thiên Cơ', group: 'Chính tinh', desc: 'Sao mưu trí, linh hoạt, học hỏi nhanh, giỏi hoạch định nhưng dễ suy nghĩ nhiều.' },
    { name: 'Thái Dương', group: 'Chính tinh', desc: 'Chủ ánh sáng, danh tiếng, sự cống hiến và uy tín xã hội (mạnh ban ngày, hợp công danh).' },
    { name: 'Vũ Khúc', group: 'Chính tinh', desc: 'Tài tinh cương nghị, thực tế, quyết đoán, giỏi quản lý tiền bạc và hành động dứt khoát.' },
    { name: 'Thiên Đồng', group: 'Chính tinh', desc: 'Phúc tinh hiền hòa, thích an vui, giàu cảm xúc nghệ thuật, dễ được quý nhân che chở.' },
    { name: 'Liêm Trinh', group: 'Chính tinh', desc: 'Sao nguyên tắc, kỷ luật và đào hoa; chính trực khi đắc thế, dễ vướng rắc rối khi bị kích động.' },
    { name: 'Thiên Phủ', group: 'Chính tinh', desc: 'Kho tàng tài lộc, chủ sự ổn định, giữ của, bao dung và quản trị hậu phương vững chắc.' },
    { name: 'Thái Âm', group: 'Chính tinh', desc: 'Tài tinh điền sản, tinh tế, giàu tình cảm, thiên về tích lũy bền bỉ và chiều sâu nội tâm.' },
    { name: 'Tham Lang', group: 'Chính tinh', desc: 'Sao khát vọng, giao tiếp khéo, đa tài, nhạy bén cơ hội và ham học hỏi trải nghiệm mới.' },
    { name: 'Cự Môn', group: 'Chính tinh', desc: 'Chủ ngôn ngữ, phân tích sắc bén, phản biện giỏi nhưng cần tiết chế thị phi và đa nghi.' },
    { name: 'Thiên Tướng', group: 'Chính tinh', desc: 'Ấn tinh trung hậu, trọng nghĩa khí, giữ chữ tín và giỏi phò tá, điều phối công việc.' },
    { name: 'Thiên Lương', group: 'Chính tinh', desc: 'Ấm tinh che chở, đạo đức, thích giúp người, mang lại bình an và khả năng hóa giải hiểm họa.' },
    { name: 'Thất Sát', group: 'Chính tinh', desc: 'Tướng tinh quyết liệt, dám nghĩ dám làm, chịu áp lực giỏi, hợp tiên phong và bứt phá.' },
    { name: 'Phá Quân', group: 'Chính tinh', desc: 'Sao cải cách, phá cũ lập mới, hành động mạnh mẽ nhưng hay trải qua biến động trước khi thành.' },
    // Tứ Hóa & Lộc Mã
    { name: 'Hóa Lộc', group: 'Tứ Hóa', desc: 'Chủ tài lộc, cơ hội thuận lợi, duyên lành và dòng tiền hanh thông tự nhiên.', pattern: '(?:Hóa|Phi|Niên|Tự(?:\\s+Hóa)?)\\s+Lộc|Song\\s+Lộc' },
    { name: 'Hóa Quyền', group: 'Tứ Hóa', desc: 'Chủ thực quyền, năng lực kiểm soát, tự tin khẳng định vị thế và sức bền vượt khó.', pattern: '(?:Hóa|Phi|Niên|Tự(?:\\s+Hóa)?)\\s+Quyền' },
    { name: 'Hóa Khoa', group: 'Tứ Hóa', desc: 'Chủ trí tuệ, bằng cấp, danh tiếng sạch và khả năng xoay chuyển nguy thành an.', pattern: '(?:Hóa|Phi|Niên|Tự(?:\\s+Hóa)?)\\s+Khoa' },
    { name: 'Hóa Kỵ', group: 'Tứ Hóa', desc: 'Chủ áp lực, vướng mắc, dễ lo âu hoặc thị phi; nhắc nhở thận trọng và soi kỹ chi tiết.', pattern: '(?:Hóa|Phi|Niên|Tự(?:\\s+Hóa)?)\\s+Kỵ|Song\\s+Kỵ' },
    { name: 'Lộc Tồn', group: 'Lộc Mã', desc: 'Lộc trời ban bền vững, giúp tích trữ tài sản và cứu giải, nhưng đi kèm tính giữ gìn thận trọng.' },
    { name: 'Thiên Mã', group: 'Lộc Mã', desc: 'Chủ dịch chuyển, đi lại, thay đổi môi trường và bứt tốc kiếm tiền qua hành động thực tế.' },
    // Lục Cát & Quý Tinh
    { name: 'Tả Phù', group: 'Lục Cát', desc: 'Cát tinh trợ lực trực tiếp, tăng người đồng hành, hậu thuẫn công việc và mở rộng quy mô.' },
    { name: 'Hữu Bật', group: 'Lục Cát', desc: 'Cát tinh phụ tá tinh tế, giúp kết nối nhân sự, đối tác và tăng độ khéo léo trong xử lý việc.' },
    { name: 'Văn Xương', group: 'Lục Cát', desc: 'Văn tinh chủ học vấn, giấy tờ, tư duy mạch lạc và khả năng diễn đạt chuẩn mực.' },
    { name: 'Văn Khúc', group: 'Lục Cát', desc: 'Văn tinh chủ tài hoa, ăn nói thuyết phục, cảm thụ nghệ thuật và linh hoạt ứng biến.' },
    { name: 'Thiên Khôi', group: 'Lục Cát', desc: 'Quý nhân giúp đỡ công khai, dễ gặp người nâng đỡ, đỗ đạt hoặc đứng đầu.' },
    { name: 'Thiên Việt', group: 'Lục Cát', desc: 'Quý nhân hỗ trợ âm thầm đúng lúc nguy cấp, mở ra cơ duyên bất ngờ.' },
    { name: 'Đào Hoa', group: 'Quý Tinh', desc: 'Tăng sức hút, duyên giao tiếp, thẩm mỹ tốt và thuận lợi trong các ngành cần thiện cảm.' },
    { name: 'Hồng Loan', group: 'Quý Tinh', desc: 'Chủ nhân duyên, hỷ sự, sự khéo léo mềm mỏng và niềm vui gia đạo.' },
    { name: 'Thiên Hỷ', group: 'Quý Tinh', desc: 'Mang tin vui, sự lạc quan, thuận lợi trong giao tiếp và các dịp cát lành.' },
    // Sát Tinh
    { name: 'Kình Dương', group: 'Sát Tinh', desc: 'Cương tinh sắc bén, quyết liệt, chịu va chạm tốt nhưng dễ nóng nảy, xốc nổi.' },
    { name: 'Đà La', group: 'Sát Tinh', desc: 'Sát tinh ngầm chủ sự trì trệ, giằng co hoặc lo nghĩ dai dẳng, đòi hỏi kiên trì.' },
    { name: 'Hỏa Tinh', group: 'Sát Tinh', desc: 'Tốc độ nhanh, bộc phát mạnh, dễ bùng nổ cơ hội lẫn cơn nóng giận bất ngờ.' },
    { name: 'Linh Tinh', group: 'Sát Tinh', desc: 'Nung nấu âm thầm, sâu sắc và bền bỉ, nhưng dễ dồn nén căng thẳng tinh thần.' },
    // Bộ Không Kiếp (Địa Không / Thiên Không (BĐ) & Địa Kiếp) chuẩn 3 tầng + Dụng Không Kiếp
    { name: 'Địa Không', group: 'Sát Tinh', pattern: 'Địa\\s+Không|Thiên\\s+Không\\s*\\(\\s*BĐ\\s*\\)', desc: 'Thuở ban đầu làm việc gì cũng vất vả, tiền kiếm ra phải đổ mồ hôi mới bền. Nếu đứng đơn thuần (không tụ Lục sát + Hao Bại hay Kỵ Hình) thì chưa hẳn xấu: biết "Dụng" Không Kiếp và quản lý tốt dòng vốn sẽ dễ vay ngân hàng (Điền có Không Kiếp: vay mua nhà đất; Tài có Không Kiếp: vay đầu tư). Chỉ xấu khi tụ thêm Lục sát + Hao Bại, và xấu nhất khi thêm Hóa Kỵ/Thiên Hình (dễ bất chấp làm liều, vi phạm pháp luật).' },
    { name: 'Địa Kiếp', group: 'Sát Tinh', desc: 'Chủ thử thách ban đầu vất vả, phải đổ mồ hôi mới bền. Khi đứng đơn thuần (chưa tụ Lục sát + Hao Bại và chưa có Kỵ Hình) mà biết "Dụng" đòn bẩy vốn thì thuận vay ngân hàng đầu tư (Tài) hoặc mua nhà đất (Điền). Tụ cùng Lục sát + Hao Bại mới xấu; hội thêm Hóa Kỵ/Thiên Hình là xấu nhất (dễ làm liều, vướng pháp lý).' },
    { name: 'Thiên Hình', group: 'Sát Tinh', desc: 'Chủ kỷ luật thép, pháp lý, mổ xẻ kỹ thuật; giữ nguyên tắc sẽ hóa thành uy tín.' },
    // Bại Tinh
    { name: 'Đại Hao', group: 'Bại Tinh', desc: 'Chủ chi tiêu lớn, luân chuyển tiền bạc nhanh; hợp kinh doanh quay vòng hơn giữ tiền mặt.' },
    { name: 'Tiểu Hao', group: 'Bại Tinh', desc: 'Hao tán nhỏ lẻ, dễ tốn kém lặt vặt hoặc thay đổi kế hoạch ngắn hạn.' },
    { name: 'Tang Môn', group: 'Bại Tinh', desc: 'Chủ nỗi lo âm thầm, tâm tư sâu sắc hoặc chuyện buồn gia đạo cần sự chia sẻ.' },
    { name: 'Bạch Hổ', group: 'Bại Tinh', desc: 'Chủ áp lực, quyết đoán mạnh, dễ hao tổn sức khỏe/huyết khí nếu ôm đồm quá sức.' },
    { name: 'Thiên Khốc', group: 'Bại Tinh', desc: 'Tăng nhạy cảm, hay lo xa hoặc bất mãn ngầm; khi đắc thế lại có tiếng nói vang xa.' },
    { name: 'Thiên Hư', group: 'Bại Tinh', desc: 'Dễ thiếu tự tin hoặc kỳ vọng không thành thực tế, nhắc kiểm chứng kỹ trước khi tin.' },
    { name: 'Cô Thần', group: 'Bại Tinh', desc: 'Thiên về độc lập, thích tự làm chủ nhưng đôi lúc tạo cảm giác giữ khoảng cách.' },
    { name: 'Quả Tú', group: 'Bại Tinh', desc: 'Tăng tính kín đáo, thận trọng giữ mình, dễ có khoảng lặng riêng trong tình cảm.' },
    { name: 'Thiên Không', group: 'Bại Tinh', pattern: 'Thiên\\s+Không(?!\\s*\\(\\s*BĐ\\s*\\))', desc: 'Nhắc nhở buông chấp, tránh tham vọng ảo và giữ sự tỉnh táo trước lời hứa hẹn (lưu ý: trong Bửu Đình, Thiên Không (BĐ) là tên gọi sao giờ Địa Không).' },
    // Tuần - Triệt (khớp phân biệt chữ hoa để tránh trùng từ "hàng tuần" / "triệt để")
    { name: 'Tuần', group: 'Tuần - Triệt', desc: 'Vòng ngăn làm chậm lại, giảm bớt hung lực sao xấu nhưng cũng hãm nhẹ tốc độ phát huy của sao tốt.', caseSensitive: true, pattern: 'Tuần(?:\\s*(?:Không|Trung|Triệt)|(?=[\\s,.;:)/\\-]|$))' },
    { name: 'Triệt', group: 'Tuần - Triệt', desc: 'Cắt giảm mạnh ảnh hưởng sao tại cung (nhất là giai đoạn tiền vận), giúp đảo ngược thế hãm hoặc đòi hỏi tự lực.', caseSensitive: true, pattern: 'Triệt(?!\\s+(?:để|tiêu|hạ))(?:\\s*(?:Lộ|Không)|(?=[\\s,.;:)/\\-]|$))' }
  ];

  const STAR_COMPOUND_ALIASES = [
    { re: /(?:^|[^\p{L}\p{N}_])Tả\s*[-–\/]?\s*Hữu(?=$|[^\p{L}\p{N}_])/iu, targets: ['Tả Phù', 'Hữu Bật'] },
    { re: /(?:^|[^\p{L}\p{N}_])Xương\s*[-–\/]?\s*Khúc(?=$|[^\p{L}\p{N}_])/iu, targets: ['Văn Xương', 'Văn Khúc'] },
    { re: /(?:^|[^\p{L}\p{N}_])Khôi\s*[-–\/]?\s*Việt(?=$|[^\p{L}\p{N}_])/iu, targets: ['Thiên Khôi', 'Thiên Việt'] },
    { re: /(?:^|[^\p{L}\p{N}_])Không\s*[-–\/]?\s*Kiếp(?=$|[^\p{L}\p{N}_])/iu, targets: ['Địa Không', 'Địa Kiếp'] },
    { re: /(?:^|[^\p{L}\p{N}_])Kình\s*[-–\/]?\s*Đà(?=$|[^\p{L}\p{N}_])/iu, targets: ['Kình Dương', 'Đà La'] },
    { re: /(?:^|[^\p{L}\p{N}_])Hỏa\s*[-–\/]?\s*Linh(?=$|[^\p{L}\p{N}_])/iu, targets: ['Hỏa Tinh', 'Linh Tinh'] },
    { re: /(?:^|[^\p{L}\p{N}_])Song\s+Hao(?=$|[^\p{L}\p{N}_])/iu, targets: ['Đại Hao', 'Tiểu Hao'] },
    { re: /(?:^|[^\p{L}\p{N}_])Tang\s*[-–\/]?\s*Hổ(?=$|[^\p{L}\p{N}_])/iu, targets: ['Tang Môn', 'Bạch Hổ'] },
    { re: /(?:^|[^\p{L}\p{N}_])Khốc\s*[-–\/]?\s*Hư(?=$|[^\p{L}\p{N}_])/iu, targets: ['Thiên Khốc', 'Thiên Hư'] },
    { re: /(?:^|[^\p{L}\p{N}_])Đào\s*[-–\/]?\s*Hồng(?=$|[^\p{L}\p{N}_])/iu, targets: ['Đào Hoa', 'Hồng Loan'] },
    { re: /(?:^|[^\p{L}\p{N}_])Tuần\s*[-–\/]?\s*Triệt(?=$|[^\p{L}\p{N}_])/u, targets: ['Tuần', 'Triệt'] }
  ];

  // Biên dịch RegExp một lần để quét nhanh khi đổi tab
  const STAR_GLOSSARY_MAP = {};
  STAR_GLOSSARY_ENTRIES.forEach((entry) => {
    const core = entry.pattern || entry.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    const flags = entry.caseSensitive ? 'u' : 'iu';
    entry._re = new RegExp('(?:^|[^\\p{L}\\p{N}_])(?:' + core + ')(?=$|[^\\p{L}\\p{N}_])', flags);
    STAR_GLOSSARY_MAP[entry.name] = entry;
  });

  function extractPlainTextForGlossary(containerOrHtml) {
    if (!containerOrHtml) {
      const activePanel = getActiveReadingElement();
      return activePanel ? (activePanel.textContent || '') : '';
    }
    if (typeof containerOrHtml === 'string') {
      return containerOrHtml
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/\s+/g, ' ')
        .trim();
    }
    if (typeof containerOrHtml === 'object' && containerOrHtml.cloneNode) {
      const clone = containerOrHtml.cloneNode(true);
      if (clone.querySelectorAll) {
        clone.querySelectorAll('.vqv-star-glossary-card, #vqv-readmode-bar, script, style').forEach((n) => n.remove());
      }
      return (clone.textContent || '').replace(/\s+/g, ' ').trim();
    }
    return String(containerOrHtml || '');
  }

  function escapeGlossaryHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Tạo khối .vqv-star-row > .vqv-star-glossary-card giải nghĩa các sao xuất hiện trong containerOrHtml
  function buildStarGlossaryBox(containerOrHtml, opts) {
    const text = extractPlainTextForGlossary(containerOrHtml);
    if (!text) return '';

    const options = opts && typeof opts === 'object' ? opts : {};
    const maxItems = typeof options.maxItems === 'number' && options.maxItems > 0 ? options.maxItems : 14;
    const titleText = options.title || '🌟 Giải nghĩa các sao xuất hiện trong phần này';

    const matchedNames = new Set();
    STAR_GLOSSARY_ENTRIES.forEach((entry) => {
      if (entry._re.test(text)) {
        matchedNames.add(entry.name);
      }
    });
    STAR_COMPOUND_ALIASES.forEach((alias) => {
      if (alias.re.test(text)) {
        alias.targets.forEach((t) => matchedNames.add(t));
      }
    });

    if (matchedNames.size === 0) return '';

    const items = [];
    for (let i = 0; i < STAR_GLOSSARY_ENTRIES.length && items.length < maxItems; i++) {
      const entry = STAR_GLOSSARY_ENTRIES[i];
      if (matchedNames.has(entry.name)) {
        items.push(entry);
      }
    }

    const itemsHtml = items.map((entry) =>
      `<div class="vqv-star-glossary-item">` +
        `<div class="vqv-star-glossary-name">` +
          `<b>${escapeGlossaryHtml(entry.name)}</b>` +
          `<span class="vqv-star-glossary-tag">${escapeGlossaryHtml(entry.group)}</span>` +
        `</div>` +
        `<div class="vqv-star-glossary-desc">${escapeGlossaryHtml(entry.desc)}</div>` +
      `</div>`
    ).join('');

    return `<div class="vqv-star-row">` +
      `<div class="vqv-star-glossary-card" data-vqv-star-glossary="1">` +
        `<div class="vqv-star-glossary-head">` +
          `<span>${escapeGlossaryHtml(titleText)}</span>` +
          `<span class="vqv-star-glossary-count">${items.length} sao</span>` +
        `</div>` +
        `<div class="vqv-star-glossary-grid">${itemsHtml}</div>` +
      `</div>` +
    `</div>`;
  }

  // Expose public API
  const _global = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  _global.showToast = showToast;
  _global.copyTextToClipboard = copyTextToClipboard;
  if (typeof _global.solar2lunar !== 'function') _global.solar2lunar = vqvSolar2Lunar;
  if (typeof _global.lunar2solar !== 'function') _global.lunar2solar = vqvLunar2Solar;
  _global.VQV = {
    schools: SCHOOLS,
    switchSchool: switchSchool,
    scrollToPanelContent: scrollToPanelContent,
    copyReading: handleCopyAction,
    copyTextToClipboard: copyTextToClipboard,
    showToast: showToast,
    getUnifiedProfile: getUnifiedProfile,
    saveUnifiedProfile: saveUnifiedProfile,
    solar2lunar: vqvSolar2Lunar,
    lunar2solar: vqvLunar2Solar,
    hourToLunarVal: hourToLunarVal,
    syncTvFormCalendars: syncTvFormCalendars,
    saveProfile: saveProfileState,
    restoreProfile: restoreProfileState,
    getProfile: getProfile,
    saveActiveChart: saveActiveChart,
    restoreActiveChart: restoreActiveChart,
    getActiveChart: getActiveChart,
    attachSampleHintForm: attachSampleHintForm,
    readFieldOrSample: readFieldOrSample,
    isSampleChartState: isSampleChartState,
    applyViewerName: applyViewerName,
    injectName: applyViewerName,
    formatNameWithHonorific: formatNameWithHonorific,
    getSubjectName: getSubjectName,
    isPlaceholderSubjectName: isPlaceholderSubjectName,
    setReadMode: setReadMode,
    getReadMode: getReadMode,
    ensureReadModeBar: ensureReadModeBar,
    buildStarGlossaryBox: buildStarGlossaryBox,
    createPreviewLockBannerEl: createPreviewLockBannerEl,
    renderPreviewLockBanner: renderPreviewLockBanner,
    bindPreviewLockBanner: bindPreviewLockBanner,
    enforceClientPreviewTruncation: enforceClientPreviewTruncation,
    getEffectivePreviewPct: getEffectivePreviewPct,
    DEFAULT_GROUP_LINK_URL: DEFAULT_GROUP_LINK_URL,
    applyGroupLink: applyGroupLink,
    getGroupLink: getGroupLink
  };
  _global.VQV_SHARED = Object.assign(_global.VQV_SHARED || {}, {
    attachSampleHintForm: attachSampleHintForm,
    readFieldOrSample: readFieldOrSample,
    isSampleChartState: isSampleChartState,
    createPreviewLockBannerEl: createPreviewLockBannerEl,
    renderPreviewLockBanner: renderPreviewLockBanner,
    bindPreviewLockBanner: bindPreviewLockBanner,
    enforceClientPreviewTruncation: enforceClientPreviewTruncation,
    getEffectivePreviewPct: getEffectivePreviewPct,
    getPreviewState: function () {
      return {
        active: toolPreviewState.active,
        freePercent: toolPreviewState.freePercent,
        effectivePercent: toolPreviewState.effectivePercent,
        role:
          toolPreviewState.sessionData && toolPreviewState.sessionData.role
            ? toolPreviewState.sessionData.role
            : null,
      };
    },
  });
  if (typeof window !== 'undefined') {
    window.showToast = showToast;
    window.copyTextToClipboard = copyTextToClipboard;
    if (typeof window.solar2lunar !== 'function') window.solar2lunar = vqvSolar2Lunar;
    if (typeof window.lunar2solar !== 'function') window.lunar2solar = vqvLunar2Solar;
    window.VQV = _global.VQV;
    window.VQV_SHARED = _global.VQV_SHARED;
  }

  ensureSampleHintStyles();
  ensureGlobalSampleHintListeners();

  if (document.body) {
    collapseSeoSections();
    upgradeSubpageChrome();
    ensureReadModeBar();
    // Pre-hydrate #tv-form synchronously before downstream scripts (e.g. PA5 Bento) read window.TV_R
    if (hasTvChartForm() && typeof window.run === 'function') {
      restoreActiveChart();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
