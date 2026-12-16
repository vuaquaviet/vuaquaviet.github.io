/**
 * TỬ VI ĐỜI SỐNG — Anti-Copy, Anti-Print, Anti-DevTools & Protected Media Shield
 * Loaded ONLY on protected pages (/kien-thuc-mat-truyen, /do-so-la-so, /bi-kip-tu-vi, and /noi-truyen).
 * Fail-closed by default; text selection & copy are unlocked ONLY when VQV_AUTH_LOCK verifies
 * an active Master (`role === 'master'`) server session.
 * Exposes window.VQV_SHIELD: { protectMedia, isEditableTarget, setCopyAllowed, isCopyAllowed }.
 */
(function (global) {
  'use strict';

  // Fail-closed: copy is strictly blocked until verified master session calls setCopyAllowed(true)
  let copyAllowed = false;

  function isEditableTarget(el) {
    if (!el || typeof el !== 'object') return false;
    const node = el.nodeType === 3 ? el.parentElement : el;
    if (!node || !node.tagName) return false;
    const tag = String(node.tagName).toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') {
      return true;
    }
    if (node.isContentEditable) return true;
    if (typeof node.closest === 'function') {
      return Boolean(node.closest('input, textarea, select, [contenteditable="true"]'));
    }
    return false;
  }

  // Sync body classes & data attributes according to current copyAllowed state
  function applyNoCopyFlags() {
    if (!document.body) return;
    if (copyAllowed) {
      document.body.dataset.noCopyUi = '0';
      document.body.dataset.masterCopy = '1';
      document.body.classList.remove('vqv-no-select');
      document.body.classList.add('vqv-master-copy-allowed');
    } else {
      document.body.dataset.noCopyUi = '1';
      delete document.body.dataset.masterCopy;
      document.body.classList.add('vqv-no-select');
      document.body.classList.remove('vqv-master-copy-allowed');
    }
  }

  /**
   * Toggle text selection / copy permission based on verified server session role.
   * Only Master password (`role === 'master'`) passes true; all L2 / locked sessions pass false.
   */
  function setCopyAllowed(allowed) {
    const next = Boolean(allowed);
    copyAllowed = next;
    applyNoCopyFlags();
    if (!copyAllowed) {
      try {
        const sel = global.getSelection && global.getSelection();
        if (sel && typeof sel.removeAllRanges === 'function') {
          sel.removeAllRanges();
        }
      } catch {}
    }
  }

  function isCopyAllowed() {
    return copyAllowed;
  }

  function injectShieldStyles() {
    if (document.getElementById('vqv-shield-css')) return;
    const style = document.createElement('style');
    style.id = 'vqv-shield-css';
    style.textContent = `
      body.vqv-no-select {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
        -webkit-touch-callout: none !important;
      }
      body.vqv-master-copy-allowed {
        -webkit-user-select: text;
        -moz-user-select: text;
        -ms-user-select: text;
        user-select: text;
        -webkit-touch-callout: default;
      }
      body.vqv-no-select input,
      body.vqv-no-select textarea,
      body.vqv-no-select select,
      body.vqv-no-select [contenteditable="true"] {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
        -webkit-touch-callout: default !important;
      }
      body.vqv-no-select img,
      body.vqv-no-select svg {
        -webkit-user-drag: none !important;
        user-drag: none !important;
      }
      .vqv-media-protected {
        position: relative;
        display: inline-block;
        max-width: 100%;
        -webkit-user-select: none;
        user-select: none;
        -webkit-user-drag: none;
      }
      .vqv-media-protected > img,
      .vqv-media-protected > svg {
        display: block;
        max-width: 100%;
        -webkit-user-drag: none;
        pointer-events: none;
      }
      .vqv-media-shield {
        position: absolute;
        inset: 0;
        z-index: 2;
        background: transparent;
        cursor: inherit;
        pointer-events: auto;
        -webkit-user-select: none;
        user-select: none;
        -webkit-touch-callout: none;
      }
      @media print {
        html, body, body > * {
          display: none !important;
          visibility: hidden !important;
        }
        body::after {
          content: "Nội dung được bảo vệ bản quyền — Không hỗ trợ in trang.";
          display: block !important;
          visibility: visible !important;
          padding: 32px;
          font-size: 16px;
          font-weight: 700;
          color: #111111;
        }
      }
    `;
    const head = document.head || document.documentElement;
    if (head) head.appendChild(style);
  }

  function disablePrint() {
    const noopPrint = function () {};
    try {
      Object.defineProperty(global, 'print', {
        value: noopPrint,
        writable: false,
        configurable: true,
      });
    } catch {
      try { global.print = noopPrint; } catch {}
    }

    let prevVisMap = [];
    global.addEventListener('beforeprint', function () {
      prevVisMap = [];
      ['ktmt-workspace', 'doso-workspace', 'bktv-workspace', 'nt-workspace'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) {
          prevVisMap.push({ el, wasHidden: el.hidden, prevDisp: el.style.display });
          el.style.display = 'none';
        }
      });
    });

    global.addEventListener('afterprint', function () {
      prevVisMap.forEach(function (entry) {
        entry.el.style.display = entry.prevDisp;
        entry.el.hidden = entry.wasHidden;
      });
      prevVisMap = [];
    });
  }

  function wireEventGuards() {
    if (document._vqvShieldWired) return;
    document._vqvShieldWired = true;

    ['selectstart', 'copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (evtName) {
      document.addEventListener(
        evtName,
        function (e) {
          // Verified Master role unlocks text selection, copy, cut & right-click menu
          if (copyAllowed && evtName !== 'dragstart') {
            return;
          }
          if (evtName !== 'dragstart' && isEditableTarget(e.target)) {
            return;
          }
          e.preventDefault();
          return false;
        },
        true
      );
    });

    document.addEventListener(
      'keydown',
      function (e) {
        const key = String(e.key || '').toUpperCase();
        const mod = Boolean(e.ctrlKey || e.metaKey);

        // Block DevTools, View-Source, Save, Print for non-master sessions
        if (
          !copyAllowed &&
          (key === 'F12' ||
            (mod && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
            (mod && (key === 'U' || key === 'S' || key === 'P')))
        ) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }

        // Block Copy/Cut/Select-All shortcuts outside form inputs for non-master sessions
        if (!copyAllowed && mod && !e.shiftKey && !e.altKey && (key === 'C' || key === 'X' || key === 'A')) {
          if (!isEditableTarget(e.target)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
          }
        }
      },
      true
    );
  }

  /**
   * Wrap all img/svg inside `containerEl` with `.vqv-media-protected` + `.vqv-media-shield`.
   * Preserves click-to-zoom/lightbox by forwarding shield clicks onto the wrapped media element.
   */
  function protectMedia(containerEl) {
    if (!containerEl || typeof containerEl.querySelectorAll !== 'function') return;
    injectShieldStyles();

    const targets = containerEl.querySelectorAll('img, svg');
    targets.forEach(function (mediaEl) {
      if (!mediaEl || !mediaEl.parentNode) return;
      if (mediaEl.closest('.vqv-media-protected')) return;

      mediaEl.setAttribute('draggable', 'false');
      if (mediaEl.tagName && mediaEl.tagName.toUpperCase() === 'IMG') {
        mediaEl.setAttribute('loading', mediaEl.getAttribute('loading') || 'lazy');
      }

      const wrapper = document.createElement('span');
      wrapper.className = 'vqv-media-protected';
      wrapper.setAttribute('draggable', 'false');

      const shield = document.createElement('span');
      shield.className = 'vqv-media-shield';
      shield.setAttribute('aria-hidden', 'true');
      shield.setAttribute('draggable', 'false');

      ['contextmenu', 'dragstart', 'selectstart'].forEach(function (evName) {
        shield.addEventListener(evName, function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
        });
      });

      // Forward click through transparent shield to mediaEl so Lightbox / zoom triggers work
      shield.addEventListener('click', function (ev) {
        if (ev._vqvShieldForwarded) return;
        ev.stopPropagation();
        const forwarded = new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          view: global,
          clientX: ev.clientX,
          clientY: ev.clientY,
        });
        forwarded._vqvShieldForwarded = true;
        mediaEl.dispatchEvent(forwarded);
      });

      mediaEl.parentNode.insertBefore(wrapper, mediaEl);
      wrapper.appendChild(mediaEl);
      wrapper.appendChild(shield);
    });
  }

  // Initialize immediately + ensure flags on DOMContentLoaded
  injectShieldStyles();
  applyNoCopyFlags();
  disablePrint();
  wireEventGuards();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectShieldStyles();
      applyNoCopyFlags();
    });
  }

  global.VQV_SHIELD = {
    protectMedia,
    isEditableTarget,
    setCopyAllowed,
    isCopyAllowed,
  };
})(typeof window !== 'undefined' ? window : globalThis);
