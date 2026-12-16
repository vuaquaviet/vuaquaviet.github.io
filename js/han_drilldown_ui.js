/**
 * TỬ VI ĐỜI SỐNG — Month & Day Han Drilldown Popover Controller
 * Shared presentation module for `/noi-truyen`, `/do-so-la-so`, `/do-so-tai-chinh`, and `/do-so-12-cung`.
 * - Strictly post-auth: never issues API calls when locked.
 * - Default hidden (`hidden` attr) so existing Year tables/lists stay undisturbed.
 * - Desktop: 130ms hover-intent + 220ms hover-bridge + click-to-pin + viewport-clamped floating popover.
 * - Mobile / coarse pointer: bottom sheet over backdrop, >= 42px touch targets, 0px horizontal overflow.
 * - Exposes `window.VQV_HAN_DRILLDOWN`: { bind, close, reset, getState }.
 */
(function (global) {
  'use strict';

  const MAX_CACHE_ENTRIES = 120;
  const YEAR_HOVER_INTENT_MS = 130;
  const HOVER_BRIDGE_GRACE_MS = 220;
  const MONTH_HOVER_INTENT_MS = 90;
  const TOUCH_SUPPRESS_MS = 600;

  let activeCfg = null;
  let popoverEl = null;
  let backdropEl = null;
  let globalEventsWired = false;

  let isOpen = false;
  let isPinned = false;
  let activeRowEl = null;
  let activeBtnEl = null;
  let activeContext = null; // { targetYear, dvOrder, topicKey, chartSig, snapshot }
  let activeMonthNum = null;
  let activeLeapFlag = false;
  let activeDayNum = null;
  let lastTouchTs = 0;

  let yearHoverTimer = null;
  let hoverBridgeTimer = null;
  let monthHoverTimer = null;
  let activeAbortCtrl = null;
  let inFlightKey = '';
  let monthReqSeq = 0;
  let dayReqSeq = 0;

  const cache = new Map();

  // ---------------------------------------------------------------------------
  // 1. Styles (Light & Dark Mode WCAG AA >= 4.5:1 + Mobile Sheet)
  // ---------------------------------------------------------------------------
  function ensureStyles() {
    if (document.getElementById('vqv-han-drilldown-css')) return;
    const style = document.createElement('style');
    style.id = 'vqv-han-drilldown-css';
    style.textContent = `
      #vqv-han-drilldown-popover[hidden],
      #vqv-hdd-backdrop[hidden],
      #vqv-han-drilldown-popover [hidden] {
        display: none !important;
      }

      /* Inline trigger button in Year rows (Light & Dark WCAG AA >= 4.5:1) */
      .vqv-hdd-yr-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 4px;
        margin-top: 4px;
        min-height: 42px;
        min-width: 120px;
        max-width: 150px;
        padding: 8px 10px;
        border-radius: 9px;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.3;
        cursor: pointer;
        border: 1.5px solid #D9C382;
        background: #FFF8E7;
        color: #064E3B;
        transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
        white-space: normal;
        box-sizing: border-box;
      }
      .vqv-hdd-yr-btn:hover,
      .vqv-hdd-yr-btn:focus-visible {
        background: #FEF3C7;
        border-color: #C9922E;
        color: #064E3B;
      }
      .vqv-hdd-yr-btn[aria-expanded="true"] {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
        border-color: #C9922E;
        color: #FEF3C7;
      }
      .vqv-hdd-yr-btn:focus-visible {
        outline: 2px solid #D97706;
        outline-offset: 2px;
      }

      #nt-app .nt-han-th-meta .vqv-hdd-yr-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-height: 42px;
        min-width: 120px;
        max-width: 150px;
        padding: 8px 10px;
        border-radius: 9px;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.3;
        white-space: normal;
        background: #FFF8E7 !important;
        border: 1.5px solid #D9C382 !important;
        color: #064E3B !important;
      }
      #nt-app .nt-han-th-meta .vqv-hdd-yr-btn:hover,
      #nt-app .nt-han-th-meta .vqv-hdd-yr-btn:focus-visible {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
        color: #064E3B !important;
      }
      #nt-app .nt-han-th-meta .vqv-hdd-yr-btn[aria-expanded="true"] {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        border-color: #C9922E !important;
        color: #FEF3C7 !important;
      }

      #doso-app .doso-year-table td .vqv-hdd-yr-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        margin-top: 5px;
        min-height: 42px;
        min-width: 120px;
        max-width: 150px;
        padding: 8px 10px;
        border-radius: 9px;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.3;
        white-space: normal;
        background: #FFF8E7 !important;
        border: 1.5px solid #D9C382 !important;
        color: #064E3B !important;
      }
      #doso-app .doso-year-table td .vqv-hdd-yr-btn:hover,
      #doso-app .doso-year-table td .vqv-hdd-yr-btn:focus-visible {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
        color: #064E3B !important;
      }
      #doso-app .doso-year-table td .vqv-hdd-yr-btn[aria-expanded="true"] {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        border-color: #C9922E !important;
        color: #FEF3C7 !important;
      }

      [data-hdd-year] {
        transition: background-color 0.12s ease, outline-color 0.12s ease;
      }
      [data-hdd-year].is-hdd-active {
        outline: 2px solid #047857;
        outline-offset: -2px;
      }

      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-hdd-yr-btn,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .nt-han-th-meta .vqv-hdd-yr-btn,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .doso-year-table td .vqv-hdd-yr-btn {
        background: #FFF8E7 !important;
        border-color: #D9C382 !important;
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-hdd-yr-btn:hover,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-hdd-yr-btn:focus-visible,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .nt-han-th-meta .vqv-hdd-yr-btn:hover,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .nt-han-th-meta .vqv-hdd-yr-btn:focus-visible,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .doso-year-table td .vqv-hdd-yr-btn:hover,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .doso-year-table td .vqv-hdd-yr-btn:focus-visible {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-hdd-yr-btn[aria-expanded="true"],
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .nt-han-th-meta .vqv-hdd-yr-btn[aria-expanded="true"],
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .doso-year-table td .vqv-hdd-yr-btn[aria-expanded="true"] {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        border-color: #C9922E !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) [data-hdd-year].is-hdd-active {
        outline-color: #34D399;
      }

      /* Backdrop (mobile bottom sheet) */
      #vqv-hdd-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1290;
        background: rgba(15, 23, 42, 0.56);
        backdrop-filter: blur(2px);
      }

      /* Floating Popover / Bottom Sheet */
      #vqv-han-drilldown-popover {
        position: fixed;
        z-index: 1300;
        width: min(720px, calc(100vw - 24px));
        max-height: min(76vh, 620px);
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        background: #FFFFFF;
        color: #0F172A;
        border: 2px solid #C9922E;
        border-radius: 14px;
        box-shadow: 0 18px 42px rgba(4, 57, 39, 0.24), 0 4px 12px rgba(15, 23, 42, 0.12);
        font-family: Arial, Helvetica, sans-serif;
        box-sizing: border-box;
      }
      #vqv-han-drilldown-popover *,
      #vqv-han-drilldown-popover *::before,
      #vqv-han-drilldown-popover *::after {
        box-sizing: border-box;
      }

      .vqv-hdd-head {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px;
        background: #064E3B !important;
        color: #FFFFFF !important;
        border-bottom: 2px solid #C9922E;
      }
      .vqv-hdd-head-text {
        min-width: 0;
        flex: 1 1 auto;
      }
      #vqv-han-drilldown-popover .vqv-hdd-title {
        margin: 0 0 3px;
        font-size: 15px !important;
        font-weight: 800 !important;
        line-height: 1.35 !important;
        color: #FEF3C7 !important;
      }
      .vqv-hdd-sub {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.4;
        color: #F1F5F9;
      }
      .vqv-hdd-head-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .vqv-hdd-pin-tag {
        padding: 2px 8px;
        border-radius: 999px;
        background: #FEF3C7;
        color: #78350F;
        border: 1px solid #F59E0B;
        font-size: 11px;
        font-weight: 800;
        white-space: nowrap;
      }
      .vqv-hdd-close {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        border: 1px solid #FCA5A5;
        background: #DC2626;
        color: #FFFFFF;
        font-size: 16px;
        font-weight: 800;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .vqv-hdd-close:hover,
      .vqv-hdd-close:focus-visible {
        background: #991B1B;
        border-color: #FECACA;
      }
      .vqv-hdd-close:focus-visible {
        outline: 2px solid #FEF3C7;
        outline-offset: 2px;
      }

      .vqv-hdd-body {
        padding: 12px 14px 14px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .vqv-hdd-hint-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        color: #334155;
      }
      .vqv-hdd-status {
        padding: 10px 12px;
        border-radius: 9px;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        color: #1E293B;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.45;
      }
      .vqv-hdd-status.is-error {
        background: #FEF2F2;
        border-color: #EF4444;
        color: #991B1B;
      }

      /* 12 Lunar Months Grid */
      .vqv-hdd-months-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }
      .vqv-hdd-m-card {
        appearance: none;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        width: 100%;
        min-width: 0;
        min-height: 42px;
        padding: 8px 12px;
        border-radius: 9px;
        border: 1.5px solid #D9C382;
        background: #FFF8E7;
        color: #064E3B;
        text-align: left;
        cursor: pointer;
        overflow: hidden;
        overflow-wrap: anywhere;
        transition: border-color 0.14s ease, background-color 0.14s ease, box-shadow 0.14s ease;
      }
      .vqv-hdd-m-card:hover,
      .vqv-hdd-m-card:focus-visible {
        border-color: #C9922E;
        background: #FEF3C7;
        color: #064E3B;
      }
      .vqv-hdd-m-card:focus-visible {
        outline: 2px solid #047857;
        outline-offset: 1px;
      }
      .vqv-hdd-m-card.is-active {
        border: 1.5px solid #C9922E;
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
        color: #FEF3C7;
        box-shadow: 0 2px 6px rgba(6, 78, 59, 0.25);
      }
      .vqv-hdd-m-top {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 2px 4px;
      }
      .vqv-hdd-m-num {
        font-size: 13px;
        font-weight: 800;
        color: #064E3B;
      }
      .vqv-hdd-m-cc {
        font-size: 11.5px;
        font-weight: 700;
        color: #064E3B;
      }
      .vqv-hdd-m-palace {
        font-size: 11.5px;
        font-weight: 600;
        color: #064E3B;
        line-height: 1.3;
      }
      .vqv-hdd-m-solar {
        font-size: 11px;
        font-weight: 600;
        color: #047857;
      }
      .vqv-hdd-m-card.is-active .vqv-hdd-m-num {
        color: #FDE68A;
      }
      .vqv-hdd-m-card.is-active .vqv-hdd-m-cc,
      .vqv-hdd-m-card.is-active .vqv-hdd-m-palace,
      .vqv-hdd-m-card.is-active .vqv-hdd-m-solar {
        color: #FEF3C7;
      }
      .vqv-hdd-m-leap-tag {
        display: inline-block;
        padding: 1px 5px;
        border-radius: 4px;
        background: #FEF3C7;
        border: 1px solid #D97706;
        color: #78350F;
        font-size: 10.5px;
        font-weight: 800;
      }

      /* Tone Pills (Good / Mid / Warn) */
      .vqv-hdd-pill {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        line-height: 1.3;
        border: 1px solid #CBD5E1;
        background: #F1F5F9;
        color: #1E293B;
        white-space: normal;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .vqv-hdd-pill.is-good {
        background: #DCFCE7;
        border-color: #22C55E;
        color: #14532D;
      }
      .vqv-hdd-pill.is-mid {
        background: #FEF9C3;
        border-color: #EAB308;
        color: #713F12;
      }
      .vqv-hdd-pill.is-warn {
        background: #FEE2E2;
        border-color: #EF4444;
        color: #991B1B;
      }

      /* Days Panel (Hidden until a Month is hovered/selected) */
      .vqv-hdd-days-panel {
        border-top: 1.5px dashed #CBD5E1;
        padding-top: 10px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .vqv-hdd-days-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      #vqv-han-drilldown-popover .vqv-hdd-days-title {
        margin: 0;
        font-size: 13.5px !important;
        font-weight: 800 !important;
        color: #064E3B !important;
        line-height: 1.35 !important;
      }
      .vqv-hdd-month-summary {
        padding: 7px 10px;
        border-radius: 8px;
        background: #FFFBEB;
        border-left: 3px solid #D97706;
        color: #451A03;
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.45;
      }

      /* Leap Month Pill Toggle */
      .vqv-hdd-leap-switch {
        display: inline-flex;
        align-items: center;
        padding: 3px;
        border-radius: 9px;
        background: #FAF7F0;
        border: 1px solid #D9C382;
        gap: 4px;
      }
      .vqv-hdd-leap-btn {
        border: 1px solid #D9C382;
        border-radius: 9px;
        min-height: 42px;
        padding: 8px 12px;
        font-size: 13.5px;
        font-weight: 700;
        background: #FFF8E7;
        color: #064E3B;
        cursor: pointer;
      }
      .vqv-hdd-leap-btn:hover {
        background: #FEF3C7;
        border-color: #C9922E;
      }
      .vqv-hdd-leap-btn.is-active {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
        color: #FEF3C7;
        border-color: #C9922E;
      }

      /* 29/30 Lunar Days Calendar Grid */
      .vqv-hdd-days-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 5px;
      }
      .vqv-hdd-d-cell {
        appearance: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        width: 100%;
        min-width: 0;
        min-height: 44px;
        padding: 5px 4px;
        border-radius: 8px;
        border: 1px solid #D9C382;
        background: #FFF8E7;
        color: #064E3B;
        cursor: pointer;
        text-align: center;
        overflow: hidden;
        transition: border-color 0.12s ease, background-color 0.12s ease;
      }
      .vqv-hdd-d-cell:hover,
      .vqv-hdd-d-cell:focus-visible {
        border-color: #C9922E;
        background: #FEF3C7;
      }
      .vqv-hdd-d-cell.is-active {
        border: 1.5px solid #C9922E;
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
        color: #FEF3C7;
        box-shadow: 0 2px 6px rgba(6, 78, 59, 0.25);
      }
      .vqv-hdd-d-cell.is-good {
        border-color: #86EFAC;
      }
      .vqv-hdd-d-cell.is-warn {
        border-color: #FCA5A5;
      }
      .vqv-hdd-d-al {
        font-size: 12px;
        font-weight: 800;
        color: #064E3B;
        line-height: 1.2;
      }
      .vqv-hdd-d-dl {
        font-size: 10.5px;
        font-weight: 600;
        color: #047857;
        line-height: 1.2;
      }
      .vqv-hdd-d-cell.is-active .vqv-hdd-d-al {
        color: #FEF3C7;
      }
      .vqv-hdd-d-cell.is-active .vqv-hdd-d-dl {
        color: #FDE68A;
      }
      .vqv-hdd-d-pct {
        display: inline-block;
        padding: 1px 5px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        line-height: 1.25;
      }
      .vqv-hdd-d-pct.is-good {
        background: #DCFCE7;
        color: #14532D;
      }
      .vqv-hdd-d-pct.is-mid {
        background: #FEF9C3;
        color: #713F12;
      }
      .vqv-hdd-d-pct.is-warn {
        background: #FEE2E2;
        color: #991B1B;
      }

      /* Day Detail Strip */
      .vqv-hdd-day-detail {
        padding: 10px 12px;
        border-radius: 10px;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        border-left: 4px solid #064E3B;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .vqv-hdd-day-detail-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .vqv-hdd-day-detail-title {
        font-size: 13px;
        font-weight: 800;
        color: #064E3B;
        line-height: 1.4;
      }
      .vqv-hdd-day-meta {
        font-size: 12px;
        font-weight: 700;
        color: #1E293B;
      }
      #vqv-han-drilldown-popover .vqv-hdd-day-reason {
        margin: 0;
        font-size: 12.5px !important;
        font-weight: 600 !important;
        line-height: 1.5 !important;
        color: #0F172A !important;
      }
      .vqv-hdd-school-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .vqv-hdd-school-tag {
        display: inline-block;
        padding: 2px 7px;
        border-radius: 6px;
        background: #ECFDF5;
        border: 1px solid #A7F3D0;
        color: #064E3B;
        font-size: 11px;
        font-weight: 800;
      }

      /* Mobile Bottom Sheet Mode & Responsive Grids */
      #vqv-han-drilldown-popover.is-mobile-sheet {
        left: 8px !important;
        right: 8px !important;
        bottom: 8px !important;
        top: auto !important;
        width: auto !important;
        max-width: none !important;
        max-height: 82vh !important;
        border-radius: 16px !important;
      }
      @media (max-width: 767px) {
        .vqv-hdd-yr-btn,
        #nt-app .nt-han-th-meta .vqv-hdd-yr-btn,
        #doso-app .doso-year-table td .vqv-hdd-yr-btn {
          min-width: 0;
          max-width: 100%;
        }
        .vqv-hdd-months-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 6px;
        }
        .vqv-hdd-m-card {
          padding: 7px 6px;
        }
        .vqv-hdd-m-card .vqv-hdd-pill,
        .vqv-hdd-pill {
          font-size: 10.5px;
          padding: 2px 6px;
        }
        .vqv-hdd-days-grid {
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 5px;
        }
        .vqv-hdd-body {
          padding: 10px 10px 14px;
        }
      }
      @media (max-width: 360px) {
        .vqv-hdd-days-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }

      /* Dark Mode WCAG AA (>= 4.5:1) */
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover {
        background: #0F172A !important;
        color: #F1F5F9 !important;
        border-color: #F59E0B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-head {
        background: #043927 !important;
        border-bottom-color: #F59E0B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-title {
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-sub {
        color: #F1F5F9 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-hint-row {
        color: #CBD5E1 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-status {
        background: #1E293B !important;
        border-color: #475569 !important;
        color: #F1F5F9 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-status.is-error {
        background: #450A0A !important;
        border-color: #EF4444 !important;
        color: #FECACA !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card {
        background: #FFF8E7 !important;
        border-color: #D9C382 !important;
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card:hover,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card:focus-visible {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card.is-active {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        border-color: #C9922E !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-num,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-cc,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-palace,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-solar {
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card.is-active .vqv-hdd-m-num {
        color: #FDE68A !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card.is-active .vqv-hdd-m-cc,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card.is-active .vqv-hdd-m-palace,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-card.is-active .vqv-hdd-m-solar {
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-days-title,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-day-detail-title {
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-m-leap-tag {
        background: #451A03 !important;
        border-color: #F59E0B !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-pill.is-good,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-pct.is-good {
        background: #14532D !important;
        border-color: #22C55E !important;
        color: #DCFCE7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-pill.is-mid,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-pct.is-mid {
        background: #713F12 !important;
        border-color: #EAB308 !important;
        color: #FEF9C3 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-pill.is-warn,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-pct.is-warn {
        background: #7F1D1D !important;
        border-color: #EF4444 !important;
        color: #FEE2E2 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-days-panel {
        border-top-color: #334155 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-month-summary {
        background: #272011 !important;
        border-left-color: #F59E0B !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-leap-switch {
        background: #1E293B !important;
        border-color: #D9C382 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-leap-btn {
        background: #FFF8E7 !important;
        color: #064E3B !important;
        border-color: #D9C382 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-leap-btn:hover {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-leap-btn.is-active {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        color: #FEF3C7 !important;
        border-color: #C9922E !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell {
        background: #FFF8E7 !important;
        border-color: #D9C382 !important;
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell:hover,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell:focus-visible {
        background: #FEF3C7 !important;
        border-color: #C9922E !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell.is-active {
        background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
        border-color: #C9922E !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-al {
        color: #064E3B !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-dl {
        color: #047857 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell.is-active .vqv-hdd-d-al {
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-d-cell.is-active .vqv-hdd-d-dl {
        color: #FDE68A !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-day-detail {
        background: #1E293B !important;
        border-color: #475569 !important;
        border-left-color: #34D399 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-day-meta,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-day-reason {
        color: #F1F5F9 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-school-tag {
        background: #064E3B !important;
        border-color: #34D399 !important;
        color: #ECFDF5 !important;
      }
      .vqv-hdd-3p-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-top: 4px;
      }
      .vqv-hdd-3p-row {
        padding: 5px 8px;
        border-radius: 7px;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-left: 3px solid #064E3B;
        font-size: 11.5px;
        line-height: 1.4;
        color: #0F172A;
      }
      .vqv-hdd-3p-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        font-weight: 800;
        margin-bottom: 2px;
      }
      .vqv-hdd-3p-line {
        font-weight: 600;
        color: #1E293B;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-3p-row {
        background: #0F172A !important;
        border-color: #475569 !important;
        border-left-color: #34D399 !important;
        color: #F1F5F9 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #vqv-han-drilldown-popover .vqv-hdd-3p-line {
        color: #E2E8F0 !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  // ---------------------------------------------------------------------------
  // 2. DOM Helpers & Single Reused Popover Mounting
  // ---------------------------------------------------------------------------
  function el(tag, props, children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v === undefined || v === null) continue;
        if (k === 'className') node.className = v;
        else if (k === 'text') node.textContent = String(v);
        else if (k === 'hidden') node.hidden = Boolean(v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
        else node.setAttribute(k, String(v));
      }
    }
    if (Array.isArray(children)) {
      children.forEach((ch) => {
        if (ch !== null && ch !== undefined) {
          node.appendChild(typeof ch === 'string' ? document.createTextNode(ch) : ch);
        }
      });
    }
    return node;
  }

  function ensurePopoverShell() {
    ensureStyles();
    if (!backdropEl || !document.body.contains(backdropEl)) {
      backdropEl = document.getElementById('vqv-hdd-backdrop');
      if (!backdropEl) {
        backdropEl = el('div', { id: 'vqv-hdd-backdrop', className: 'vqv-hdd-backdrop', hidden: true });
        document.body.appendChild(backdropEl);
      }
    }
    if (!popoverEl || !document.body.contains(popoverEl)) {
      popoverEl = document.getElementById('vqv-han-drilldown-popover');
      if (!popoverEl) {
        popoverEl = el('aside', {
          id: 'vqv-han-drilldown-popover',
          className: 'vqv-hdd-popover',
          hidden: true,
          tabindex: '-1',
          role: 'dialog',
          'aria-modal': 'false',
          'aria-label': 'Chi tiết tháng và ngày',
        });
        document.body.appendChild(popoverEl);
      }
    }
  }

  function isDesktopHoverMode() {
    if (Date.now() - lastTouchTs < TOUCH_SUPPRESS_MS) return false;
    if (global.innerWidth < 768) return false;
    if (typeof global.matchMedia === 'function') {
      try {
        if (!global.matchMedia('(hover: hover)').matches) return false;
        if (!global.matchMedia('(pointer: fine)').matches) return false;
      } catch (e) {}
    }
    return true;
  }

  function hasNonEmptySelection() {
    try {
      const sel = global.getSelection ? global.getSelection() : null;
      return Boolean(sel && String(sel.toString() || '').trim().length > 0);
    } catch (e) {
      return false;
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Snapshot Signature & LRU Cache
  // ---------------------------------------------------------------------------
  function buildChartSig(snap) {
    if (!snap || typeof snap !== 'object') return '';
    return [
      snap.isLunar ? 'L' : 'S',
      snap.day ?? snap.d,
      snap.month ?? snap.m,
      snap.year ?? snap.y,
      snap.leap ? 1 : 0,
      snap.hour ?? 0,
      snap.min ?? 0,
      snap.gender ?? 1,
      snap.viewYear ?? 2026,
      snap.bang || 'luong',
      snap.kvlMode ? 1 : 0,
      snap.isDeceased ? 1 : 0,
    ].join('|');
  }

  function makeCacheKey(pageKey, chartSig, topicKey, targetYear, targetMonth, targetLeap) {
    return `${pageKey}|${chartSig}|${topicKey || ''}|${targetYear}|${targetMonth || 0}|${targetLeap ? 1 : 0}`;
  }

  function cacheGet(key) {
    if (!cache.has(key)) return null;
    const val = cache.get(key);
    cache.delete(key);
    cache.set(key, val);
    return val;
  }

  function cacheSet(key, val) {
    if (cache.has(key)) cache.delete(key);
    cache.set(key, val);
    if (cache.size > MAX_CACHE_ENTRIES) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
  }

  function clearTimers() {
    clearTimeout(yearHoverTimer);
    yearHoverTimer = null;
    clearTimeout(hoverBridgeTimer);
    hoverBridgeTimer = null;
    clearTimeout(monthHoverTimer);
    monthHoverTimer = null;
  }

  function abortPendingRequest() {
    inFlightKey = '';
    if (activeAbortCtrl) {
      try { activeAbortCtrl.abort(); } catch (e) {}
      activeAbortCtrl = null;
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Viewport Clamping & Positioning
  // ---------------------------------------------------------------------------
  function positionPopover() {
    if (!popoverEl || !isOpen) return;

    const useMobile = !isDesktopHoverMode();
    popoverEl.classList.toggle('is-mobile-sheet', useMobile);
    if (backdropEl) {
      backdropEl.hidden = !useMobile;
    }
    if (useMobile) {
      popoverEl.style.left = '';
      popoverEl.style.top = '';
      return;
    }

    // Anchor popover directly to trigger button (fallback to row if button detached)
    const anchorEl = (activeBtnEl && document.body.contains(activeBtnEl)) ? activeBtnEl : activeRowEl;
    if (!anchorEl || !document.body.contains(anchorEl)) return;
    const rect = anchorEl.getBoundingClientRect();
    const vw = global.innerWidth || document.documentElement.clientWidth || 1280;
    const vh = global.innerHeight || document.documentElement.clientHeight || 800;
    const margin = 12;

    const popW = Math.min(720, vw - margin * 2);
    const popH = Math.min(popoverEl.offsetHeight || 420, Math.min(Math.round(vh * 0.76), 620));

    let left = rect.left;
    if (left + popW > vw - margin) {
      left = vw - margin - popW;
    }
    if (left < margin) left = margin;

    const spaceBelow = vh - rect.bottom - margin;
    const spaceAbove = rect.top - margin;
    let top;
    if (spaceBelow >= Math.min(popH, 260) || spaceBelow >= spaceAbove) {
      top = Math.min(rect.bottom + 8, vh - popH - margin);
      if (top < rect.bottom + 4 && spaceAbove > spaceBelow) {
        top = Math.max(margin, rect.top - popH - 8);
      }
    } else {
      top = Math.max(margin, rect.top - popH - 8);
    }
    top = Math.max(margin, Math.min(top, vh - Math.min(popH, vh - margin * 2) - margin));

    popoverEl.style.left = Math.round(left) + 'px';
    popoverEl.style.top = Math.round(top) + 'px';
  }

  // ---------------------------------------------------------------------------
  // 5. Tone & Formatting Helpers (4-Mode Routing: do-so-la-so | do-so-tai-chinh | do-so-12-cung | noi-truyen)
  // ---------------------------------------------------------------------------
  function resolvePageMode(pageKey) {
    if (pageKey === 'do-so-la-so') return 'do-so-la-so';
    if (pageKey === 'do-so-tai-chinh') return 'do-so-tai-chinh';
    if (pageKey === 'do-so-12-cung') return 'do-so-12-cung';
    return 'noi-truyen';
  }

  function getToneClass(item, pageMode) {
    if (item && (item.tier === 'good' || item.tier === 'mid' || item.tier === 'warn')) {
      return 'is-' + item.tier;
    }
    if (pageMode === 'do-so-la-so') {
      const r = Number(item && item.riskScore);
      return r >= 68 ? 'is-warn' : (r >= 48 ? 'is-mid' : 'is-good');
    }
    const p = Number(item && item.scorePct);
    return p >= 66 ? 'is-good' : (p >= 45 ? 'is-mid' : 'is-warn');
  }

  function formatMetricShort(item, pageMode) {
    if (!item || typeof item !== 'object') return '';
    if (pageMode === 'do-so-la-so') {
      const r = Math.round(Number(item.riskScore) || 0);
      const s = item.safetyPct !== undefined ? Math.round(Number(item.safetyPct) || 0) : Math.max(0, 100 - r);
      return `Rủi ro ${r}% · Tốt ${s}%`;
    }
    if (pageMode === 'do-so-tai-chinh') {
      const s = Math.round(Number(item.scorePct) || 0);
      const r = item.riskScore !== undefined ? Math.round(Number(item.riskScore) || 0) : Math.max(0, 100 - s);
      return `Tài vận ${s}% · Rủi ro ${r}%`;
    }
    if (pageMode === 'do-so-12-cung') {
      const s = Math.round(Number(item.scorePct) || 0);
      const r = item.riskScore !== undefined ? Math.round(Number(item.riskScore) || 0) : Math.max(0, 100 - s);
      return `Độ số ${s}% · Rủi ro ${r}%`;
    }
    const p = Math.round(Number(item.scorePct) || 0);
    return `${p}%`;
  }

  function formatDayBadgeShort(item, pageMode) {
    if (!item || typeof item !== 'object') return '';
    if (pageMode === 'do-so-la-so') {
      const r = Math.round(Number(item.riskScore) || 0);
      return `RR ${r}%`;
    }
    const p = Math.round(Number(item.scorePct) || 0);
    return `${p}%`;
  }

  // ---------------------------------------------------------------------------
  // 6. Popover Rendering (12 Months -> 29/30 Days -> Day Detail Strip)
  // ---------------------------------------------------------------------------
  function renderPopoverLoading(ctx) {
    ensurePopoverShell();
    popoverEl.innerHTML = '';
    const head = el('div', { className: 'vqv-hdd-head' }, [
      el('div', { className: 'vqv-hdd-head-text' }, [
        el('h4', { className: 'vqv-hdd-title', text: `Chi tiết 12 tháng & ngày — Năm ${ctx.targetYear}` }),
        el('div', { className: 'vqv-hdd-sub', text: 'Đang đối chiếu Nguyệt hạn và Nhật hạn đa trường phái...' }),
      ]),
      el('div', { className: 'vqv-hdd-head-actions' }, [
        isPinned ? el('span', { className: 'vqv-hdd-pin-tag', text: 'Đã ghim' }) : null,
        el('button', {
          type: 'button',
          className: 'vqv-hdd-close',
          'aria-label': 'Đóng chi tiết tháng và ngày',
          text: '✕',
          onClick: () => close(),
        }),
      ]),
    ]);
    const body = el('div', { className: 'vqv-hdd-body' }, [
      el('div', { className: 'vqv-hdd-status', text: '⏳ Đang tải 12 tháng Âm lịch từ máy chủ bảo mật...' }),
    ]);
    popoverEl.appendChild(head);
    popoverEl.appendChild(body);
    positionPopover();
  }

  function renderPopoverError(ctx, msg) {
    ensurePopoverShell();
    popoverEl.innerHTML = '';
    const head = el('div', { className: 'vqv-hdd-head' }, [
      el('div', { className: 'vqv-hdd-head-text' }, [
        el('h4', { className: 'vqv-hdd-title', text: `Chi tiết tháng & ngày — Năm ${ctx.targetYear}` }),
      ]),
      el('div', { className: 'vqv-hdd-head-actions' }, [
        el('button', {
          type: 'button',
          className: 'vqv-hdd-close',
          'aria-label': 'Đóng chi tiết tháng và ngày',
          text: '✕',
          onClick: () => close(),
        }),
      ]),
    ]);
    const body = el('div', { className: 'vqv-hdd-body' }, [
      el('div', { className: 'vqv-hdd-status is-error', text: msg || 'Không thể tải dữ liệu tháng/ngày.' }),
    ]);
    popoverEl.appendChild(head);
    popoverEl.appendChild(body);
    positionPopover();
  }

  function normalizeThreeSchoolTag(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (/khâm\s*thiên/i.test(s)) return 'Khâm Thiên';
    if (/phi\s*tinh|lương\s*phái|phi\s*hóa/i.test(s)) return 'Phi tinh Lương Phái';
    if (/nam\s*phái|bửu\s*đình|ứng\s*dụng|hiện\s*đại/i.test(s)) return 'NAM PHÁI CHUNG';
    return s;
  }

  function normalizeThreeSchoolFindings(findings) {
    const arr = Array.isArray(findings) ? findings.filter(x => x && typeof x === 'object') : [];
    if (!arr.length) return [];
    const order = ['khamThien', 'phiTinh', 'namPhaiChung'];
    const labels = {
      khamThien: 'Khâm Thiên',
      phiTinh: 'Phi tinh Lương Phái',
      namPhaiChung: 'NAM PHÁI CHUNG',
    };
    const byKey = new Map();
    arr.forEach(sf => {
      const k = sf.schoolKey === 'khamThien' ? 'khamThien'
        : (sf.schoolKey === 'phiTinh' || sf.schoolKey === 'phiHoa' ? 'phiTinh' : 'namPhaiChung');
      if (!byKey.has(k)) {
        byKey.set(k, Object.assign({}, sf, {
          schoolKey: k,
          schoolLabel: labels[k],
        }));
      }
    });
    return order.filter(k => byKey.has(k)).map(k => byKey.get(k));
  }

  function renderDayDetailStrip(detailEl, dayObj, monthObj, monthNum, isLeap, pageMode) {
    if (!detailEl) return;
    detailEl.innerHTML = '';
    if (!dayObj) {
      detailEl.hidden = true;
      return;
    }
    detailEl.hidden = false;

    const toneCls = getToneClass(dayObj, pageMode);
    let metricText = '';
    if (pageMode === 'do-so-la-so') {
      metricText = `Rủi ro ${Math.round(Number(dayObj.riskScore) || 0)}% · Tốt ${Math.round(Number(dayObj.safetyPct) || 0)}% (${dayObj.verdictLabel || ''})`;
    } else if (pageMode === 'do-so-tai-chinh') {
      const scoreVal = Math.round(Number(dayObj.scorePct) || 0);
      const riskVal = dayObj.riskScore !== undefined
        ? Math.round(Number(dayObj.riskScore) || 0)
        : Math.max(0, 100 - scoreVal);
      metricText = `Độ vượng tài: ${scoreVal}% · Rủi ro: ${riskVal}% (${dayObj.verdictLabel || ''})`;
    } else if (pageMode === 'do-so-12-cung') {
      const scoreVal = Math.round(Number(dayObj.scorePct) || 0);
      const riskVal = dayObj.riskScore !== undefined
        ? Math.round(Number(dayObj.riskScore) || 0)
        : Math.max(0, 100 - scoreVal);
      metricText = `Độ số cung: ${scoreVal}% · Rủi ro: ${riskVal}%${dayObj.verdictLabel ? ` (${dayObj.verdictLabel})` : ''}`;
    } else {
      metricText = `Độ thuận lợi: ${Math.round(Number(dayObj.scorePct) || 0)}% (${dayObj.verdictLabel || ''})`;
    }

    const titleText = `Ngày ${dayObj.lunarDay}/${monthNum}${isLeap ? ' nhuận' : ''} ÂL (${dayObj.solarDate || ''} DL · ${dayObj.canChiDay || ''})`;
    const palaceText = `Cung ${dayObj.cungKey || ''} (${dayObj.chi || ''})`;
    const luuLocExtra = ((pageMode === 'do-so-tai-chinh' || pageMode === 'do-so-12-cung') && dayObj.luuLocStar)
      ? ` · Nhật Lộc: ${dayObj.luuLocStar}${dayObj.luuLocCung ? ` (${dayObj.luuLocCung})` : ''}`
      : '';
    const luuKyExtra = ((pageMode === 'do-so-la-so' || pageMode === 'do-so-tai-chinh' || pageMode === 'do-so-12-cung') && dayObj.luuKyStar)
      ? ` · Nhật Kỵ: ${dayObj.luuKyStar}${dayObj.luuKyCung ? ` (${dayObj.luuKyCung})` : ''}`
      : '';

    const rawSchools = Array.isArray(dayObj.schoolsTriggered) ? dayObj.schoolsTriggered.filter(Boolean) : [];
    const schools = Array.from(new Set(rawSchools.map(normalizeThreeSchoolTag).filter(Boolean)));
    const dayFindings = normalizeThreeSchoolFindings(dayObj.schoolFindings);

    detailEl.appendChild(el('div', { className: 'vqv-hdd-day-detail-top' }, [
      el('span', { className: 'vqv-hdd-day-detail-title', text: titleText }),
      el('span', { className: `vqv-hdd-pill ${toneCls}`, text: metricText }),
    ]));
    detailEl.appendChild(el('div', { className: 'vqv-hdd-day-meta', text: `${palaceText}${luuLocExtra}${luuKyExtra}` }));
    if (dayObj.summary) {
      detailEl.appendChild(el('p', { className: 'vqv-hdd-day-reason', text: dayObj.summary }));
    }
    if (schools.length) {
      detailEl.appendChild(el('div', { className: 'vqv-hdd-school-tags' },
        schools.map((sc) => el('span', { className: 'vqv-hdd-school-tag', text: sc }))
      ));
    }
    if (dayFindings.length) {
      detailEl.appendChild(el('div', { className: 'vqv-hdd-3p-list' },
        dayFindings.map((sf) => {
          const vCls = sf.verdict === 'good' ? 'is-good' : (sf.verdict === 'warn' ? 'is-warn' : 'is-mid');
          const vTxt = sf.verdictText || (sf.verdict === 'good' ? 'Tốt' : (sf.verdict === 'warn' ? 'Xấu / Lưu ý' : 'Hai chiều'));
          const pctStr = typeof sf.scorePct === 'number' ? ` (${Math.round(sf.scorePct)}%)` : '';
          const children = [
            el('div', { className: 'vqv-hdd-3p-head' }, [
              el('span', { text: sf.schoolLabel }),
              el('span', { className: `vqv-hdd-pill ${vCls}`, text: `${vTxt}${pctStr}` }),
            ]),
          ];
          if (sf.goodText) children.push(el('div', { className: 'vqv-hdd-3p-line', text: `Tốt: ${sf.goodText}` }));
          if (sf.badText) children.push(el('div', { className: 'vqv-hdd-3p-line', text: `Xấu: ${sf.badText}` }));
          return el('div', { className: 'vqv-hdd-3p-row' }, children);
        })
      ));
    }
  }

  function renderDaysPanelContent(daysPanelEl, monthObj, daysData, pageMode) {
    if (!daysPanelEl || !monthObj) return;
    daysPanelEl.innerHTML = '';
    daysPanelEl.hidden = false;

    const mNum = Number(monthObj.month);
    const hasLeap = Boolean(monthObj.hasLeap);
    const effectiveLeap = Boolean(daysData && daysData.leap);
    const daysList = (daysData && Array.isArray(daysData.days)) ? daysData.days : [];

    const leapToggleEl = hasLeap
      ? el('div', { className: 'vqv-hdd-leap-switch', role: 'group', 'aria-label': 'Chọn tháng thường hoặc tháng nhuận' }, [
          el('button', {
            type: 'button',
            className: `vqv-hdd-leap-btn${!effectiveLeap ? ' is-active' : ''}`,
            'aria-pressed': !effectiveLeap ? 'true' : 'false',
            text: 'Tháng thường',
            onClick: (e) => {
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              if (activeLeapFlag) selectMonth(mNum, false, true);
            },
          }),
          el('button', {
            type: 'button',
            className: `vqv-hdd-leap-btn${effectiveLeap ? ' is-active' : ''}`,
            'aria-pressed': effectiveLeap ? 'true' : 'false',
            text: 'Tháng nhuận',
            onClick: (e) => {
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              if (!activeLeapFlag) selectMonth(mNum, true, true);
            },
          }),
        ])
      : null;

    daysPanelEl.appendChild(el('div', { className: 'vqv-hdd-days-head' }, [
      el('h5', {
        className: 'vqv-hdd-days-title',
        text: `Ngày trong Tháng ${mNum}${effectiveLeap ? ' nhuận' : ''} ÂL (${monthObj.canChiMonth || ''}) · ${monthObj.cungKey || ''} (${monthObj.chi || ''})`,
      }),
      leapToggleEl,
    ]));

    if (monthObj.summary) {
      daysPanelEl.appendChild(el('div', {
        className: 'vqv-hdd-month-summary',
        text: `Tháng ${mNum}: ${monthObj.summary}`,
      }));
    }

    if (!daysData) {
      daysPanelEl.appendChild(el('div', {
        className: 'vqv-hdd-status',
        text: `⏳ Đang tải ${monthObj.dayCount || 29} ngày Âm lịch của Tháng ${mNum}...`,
      }));
      positionPopover();
      return;
    }

    if (daysData._error) {
      daysPanelEl.appendChild(el('div', {
        className: 'vqv-hdd-status is-error',
        text: daysData._error,
      }));
      positionPopover();
      return;
    }

    const detailStripEl = el('div', {
      className: 'vqv-hdd-day-detail',
      'data-hdd-day-detail': '1',
    });

    if (!activeDayNum || !daysList.some((d) => d.lunarDay === activeDayNum)) {
      activeDayNum = daysList.length ? daysList[0].lunarDay : null;
    }

    const daysGridEl = el('div', { className: 'vqv-hdd-days-grid', role: 'list' });

    const activateDay = (dayObj, btnEl) => {
      activeDayNum = dayObj.lunarDay;
      daysGridEl.querySelectorAll('.vqv-hdd-d-cell').forEach((b) => {
        const isOn = b === btnEl;
        b.classList.toggle('is-active', isOn);
        b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      });
      renderDayDetailStrip(detailStripEl, dayObj, monthObj, mNum, effectiveLeap, pageMode);
    };

    daysList.forEach((d) => {
      const toneCls = getToneClass(d, pageMode);
      const isAct = d.lunarDay === activeDayNum;
      const solarShort = typeof d.solarDate === 'string' ? d.solarDate.slice(0, 5) : '';
      const dBtn = el('button', {
        type: 'button',
        className: `vqv-hdd-d-cell ${toneCls}${isAct ? ' is-active' : ''}`,
        'data-hdd-day': String(d.lunarDay),
        'aria-pressed': isAct ? 'true' : 'false',
      }, [
        el('span', { className: 'vqv-hdd-d-al', text: `Ng ${d.lunarDay}` }),
        el('span', { className: 'vqv-hdd-d-dl', text: solarShort }),
        el('span', { className: `vqv-hdd-d-pct ${toneCls}`, text: formatDayBadgeShort(d, pageMode) }),
      ]);

      dBtn.addEventListener('mouseenter', () => {
        if (isDesktopHoverMode()) activateDay(d, dBtn);
      });
      dBtn.addEventListener('focus', () => activateDay(d, dBtn));
      dBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        activateDay(d, dBtn);
      });
      daysGridEl.appendChild(dBtn);
    });

    daysPanelEl.appendChild(daysGridEl);
    daysPanelEl.appendChild(detailStripEl);

    const initialDay = daysList.find((d) => d.lunarDay === activeDayNum) || daysList[0] || null;
    renderDayDetailStrip(detailStripEl, initialDay, monthObj, mNum, effectiveLeap, pageMode);
    positionPopover();
  }

  function renderMonthsPopover(ctx, yearData) {
    ensurePopoverShell();
    const pageMode = resolvePageMode(ctx.pageKey);
    const months = Array.isArray(yearData && yearData.months) ? yearData.months : [];
    popoverEl.innerHTML = '';

    let yrTone;
    let yrMetricText;
    if (pageMode === 'do-so-la-so') {
      yrTone = Number(yearData.yearRiskScore) >= 68 ? 'is-warn' : (Number(yearData.yearRiskScore) >= 48 ? 'is-mid' : 'is-good');
      yrMetricText = `Rủi ro ${Math.round(Number(yearData.yearRiskScore) || 0)}% · Tốt ${Math.max(0, 100 - Math.round(Number(yearData.yearRiskScore) || 0))}%`;
    } else if (pageMode === 'do-so-tai-chinh') {
      const yrScore = Math.round(Number(yearData.yearScorePct) || 0);
      const yrRisk = yearData.yearRiskScore !== undefined
        ? Math.round(Number(yearData.yearRiskScore) || 0)
        : Math.max(0, 100 - yrScore);
      yrTone = getToneClass({ scorePct: yrScore }, pageMode);
      yrMetricText = `Tài vận ${yrScore}% · Rủi ro ${yrRisk}%${yearData.yearVerdictLabel ? ` (${yearData.yearVerdictLabel})` : ''}`;
    } else if (pageMode === 'do-so-12-cung') {
      const yrScore = Math.round(Number(yearData.yearScorePct) || 0);
      const yrRisk = yearData.yearRiskScore !== undefined
        ? Math.round(Number(yearData.yearRiskScore) || 0)
        : Math.max(0, 100 - yrScore);
      yrTone = getToneClass({ scorePct: yrScore }, pageMode);
      yrMetricText = `Độ số ${yrScore}% · Rủi ro ${yrRisk}%${yearData.yearVerdictLabel ? ` (${yearData.yearVerdictLabel})` : ''}`;
    } else {
      yrTone = getToneClass({ scorePct: yearData.yearScorePct }, pageMode);
      yrMetricText = `Độ thuận lợi ${Math.round(Number(yearData.yearScorePct) || 0)}% (${yearData.yearVerdictLabel || ''})`;
    }

    const activePalaceLabel = (pageMode === 'do-so-12-cung' && (yearData.palaceKey || ctx.palaceKey))
      ? `Cung ${yearData.palaceKey || ctx.palaceKey} · `
      : '';

    const head = el('div', { className: 'vqv-hdd-head' }, [
      el('div', { className: 'vqv-hdd-head-text' }, [
        el('h4', {
          className: 'vqv-hdd-title',
          text: `${activePalaceLabel}Năm ${yearData.year || ctx.targetYear}${yearData.canChiYear ? ` (${yearData.canChiYear})` : ''} · ${yearData.tuoiAl || ''} tuổi ÂL`,
        }),
        el('div', { className: 'vqv-hdd-sub' }, [
          el('span', { text: `Tiểu hạn ${yearData.tieuHanCung || ''} (${yearData.tieuHanChi || ''})` }),
          el('span', { className: `vqv-hdd-pill ${yrTone}`, text: yrMetricText }),
        ]),
      ]),
      el('div', { className: 'vqv-hdd-head-actions' }, [
        isPinned ? el('span', { className: 'vqv-hdd-pin-tag', text: 'Đã ghim' }) : null,
        el('button', {
          type: 'button',
          className: 'vqv-hdd-close',
          'aria-label': 'Đóng chi tiết tháng và ngày',
          text: '✕',
          onClick: () => close(),
        }),
      ]),
    ]);

    const hintText = isDesktopHoverMode()
      ? 'Rê hoặc bấm vào từng tháng để xem 29/30 ngày Âm lịch · Bấm vào nút Xem 12 tháng chi tiết để ghim.'
      : 'Chạm vào từng tháng để xem chi tiết 29/30 ngày Âm lịch.';

    const monthsGridEl = el('div', { className: 'vqv-hdd-months-grid', role: 'list' });
    const daysPanelEl = el('div', {
      className: 'vqv-hdd-days-panel',
      'data-hdd-days-panel': '1',
      hidden: true,
    });

    months.forEach((m) => {
      const toneCls = getToneClass(m, pageMode);
      const isAct = activeMonthNum === m.month;
      const solarSpan = `${(m.solarStart || '').slice(0, 5)}–${(m.solarEnd || '').slice(0, 5)}`;

      const mBtn = el('button', {
        type: 'button',
        className: `vqv-hdd-m-card${isAct ? ' is-active' : ''}`,
        'data-hdd-month': String(m.month),
        'aria-pressed': isAct ? 'true' : 'false',
      }, [
        el('div', { className: 'vqv-hdd-m-top' }, [
          el('span', { className: 'vqv-hdd-m-num', text: `Tháng ${m.month}` }),
          m.hasLeap ? el('span', { className: 'vqv-hdd-m-leap-tag', text: 'Có nhuận' }) : null,
        ]),
        el('div', { className: 'vqv-hdd-m-cc', text: m.canChiMonth || '' }),
        el('div', { className: 'vqv-hdd-m-palace', text: `${m.cungKey || ''} (${m.chi || ''})` }),
        el('div', { className: 'vqv-hdd-m-solar', text: solarSpan }),
        el('span', {
          className: `vqv-hdd-pill ${toneCls}`,
          text: `${formatMetricShort(m, pageMode)}${pageMode === 'noi-truyen' && m.verdictLabel ? ` · ${m.verdictLabel}` : ''}`,
        }),
      ]);

      mBtn.addEventListener('mouseenter', () => {
        if (!isDesktopHoverMode()) return;
        clearTimeout(monthHoverTimer);
        monthHoverTimer = setTimeout(() => {
          selectMonth(m.month, false, false);
        }, MONTH_HOVER_INTENT_MS);
      });
      mBtn.addEventListener('mouseleave', () => {
        clearTimeout(monthHoverTimer);
        monthHoverTimer = null;
      });
      mBtn.addEventListener('focus', () => {
        if (activeMonthNum !== m.month) {
          selectMonth(m.month, false, false);
        }
      });
      mBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearTimeout(monthHoverTimer);
        monthHoverTimer = null;
        selectMonth(m.month, false, true);
      });

      monthsGridEl.appendChild(mBtn);
    });

    const body = el('div', { className: 'vqv-hdd-body' }, [
      el('div', { className: 'vqv-hdd-hint-row' }, [
        el('span', { text: hintText }),
      ]),
      monthsGridEl,
      daysPanelEl,
    ]);

    popoverEl.appendChild(head);
    popoverEl.appendChild(body);

    // Keep Days Panel hidden at rest unless a Month has already been activated
    if (activeMonthNum) {
      const mObj = months.find((x) => x.month === activeMonthNum);
      if (mObj) {
        const cacheScope = ctx.pageKey === 'do-so-12-cung' ? (ctx.palaceKey || 'Mệnh') : ctx.topicKey;
        const dKey = makeCacheKey(ctx.pageKey, ctx.chartSig, cacheScope, ctx.targetYear, activeMonthNum, activeLeapFlag);
        const cachedDays = cacheGet(dKey);
        if (cachedDays) {
          renderDaysPanelContent(daysPanelEl, mObj, cachedDays, pageMode);
        }
      }
    }

    positionPopover();
  }

  // ---------------------------------------------------------------------------
  // 7. Data Fetching (Strictly Post-Auth, Bounded Cache & AbortController)
  // ---------------------------------------------------------------------------
  async function postDrilldownApi(pageKey, payload, signal) {
    const endpoint = pageKey === 'do-so-la-so'
      ? '/api/doso/han-drilldown'
      : (pageKey === 'do-so-tai-chinh'
        ? '/api/doso-tai-chinh/han-drilldown'
        : (pageKey === 'do-so-12-cung'
          ? '/api/doso-12-cung/han-drilldown'
          : '/api/noitruyen/han-drilldown'));

    const resp = await fetch(endpoint, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });

    let data = {};
    try { data = await resp.json(); } catch (e) { data = {}; }

    if (resp.status === 401) {
      const cb = activeCfg && activeCfg.onUnauthorized;
      reset();
      if (typeof cb === 'function') {
        try { cb(data); } catch (e) {}
      }
      return { aborted: true };
    }

    if (resp.status === 429) {
      const retryHdr = resp.headers && resp.headers.get ? resp.headers.get('Retry-After') : '';
      const waitSec = Math.max(1, parseInt(data.retryAfterSec || retryHdr || '10', 10) || 10);
      return {
        error: data.message || `Bạn thao tác quá nhanh. Vui lòng thử lại sau ${waitSec} giây.`,
      };
    }

    if (!resp.ok || !data || !data.ok) {
      return {
        error: (data && data.message) || 'Không thể tải dữ liệu tháng/ngày từ máy chủ.',
      };
    }

    return { data };
  }

  function buildDrilldownPayload(ctx, targetMonth, targetLeap) {
    const base = Object.assign({}, ctx.snapshot);
    const resolvedBang = (base.bang === 'pho' || base.bangTH === 'pho') ? 'pho' : 'luong';
    const payload = Object.assign(base, {
      bang: resolvedBang,
      targetYear: ctx.targetYear,
    });
    if (ctx.dvOrder) payload.dvOrder = ctx.dvOrder;
    if (ctx.pageKey === 'noi-truyen') {
      payload.topicKey = ctx.topicKey || 'taiChinh';
    }
    if (ctx.pageKey === 'do-so-12-cung') {
      payload.palaceKey = ctx.palaceKey || (ctx.snapshot && ctx.snapshot.palaceKey) || 'Mệnh';
    }
    if (targetMonth) {
      payload.targetMonth = targetMonth;
      payload.targetLeap = Boolean(targetLeap);
    }
    return payload;
  }

  async function openForRow(rowEl, btnEl, pinMode) {
    if (!activeCfg || !rowEl) return;
    if (typeof activeCfg.isUnlocked === 'function' && !activeCfg.isUnlocked()) {
      return; // Zero pre-auth API calls
    }

    const snap = typeof activeCfg.getChartSnapshot === 'function' ? activeCfg.getChartSnapshot() : null;
    if (!snap || typeof snap !== 'object') return;

    const targetYear = parseInt(rowEl.getAttribute('data-hdd-year'), 10);
    if (!Number.isInteger(targetYear) || targetYear < 1800 || targetYear > 2350) return;

    const dvOrder = parseInt(rowEl.getAttribute('data-hdd-dv'), 10) || null;
    const topicKey = rowEl.getAttribute('data-hdd-topic') || '';
    const palaceKey = rowEl.getAttribute('data-hdd-palace') || (snap && snap.palaceKey) || '';
    const cacheScope = activeCfg.pageKey === 'do-so-12-cung' ? (palaceKey || 'Mệnh') : topicKey;
    const chartSig = buildChartSig(snap);

    const sameRow = isOpen && activeRowEl === rowEl && activeContext && activeContext.chartSig === chartSig && activeContext.palaceKey === palaceKey;

    clearActiveRowHighlight();
    activeRowEl = rowEl;
    activeBtnEl = btnEl || rowEl.querySelector('.vqv-hdd-yr-btn');
    isPinned = Boolean(pinMode);
    isOpen = true;

    activeRowEl.classList.add('is-hdd-active');
    if (activeBtnEl) activeBtnEl.setAttribute('aria-expanded', 'true');

    ensurePopoverShell();
    popoverEl.hidden = false;

    if (sameRow) {
      const pinTagHost = popoverEl.querySelector('.vqv-hdd-head-actions');
      if (pinTagHost) {
        const existingTag = pinTagHost.querySelector('.vqv-hdd-pin-tag');
        if (isPinned && !existingTag) {
          pinTagHost.insertBefore(el('span', { className: 'vqv-hdd-pin-tag', text: 'Đã ghim' }), pinTagHost.firstChild);
        } else if (!isPinned && existingTag) {
          existingTag.remove();
        }
      }
      positionPopover();
      return;
    }

    activeContext = {
      pageKey: activeCfg.pageKey,
      targetYear,
      dvOrder,
      topicKey,
      palaceKey,
      chartSig,
      snapshot: Object.assign({}, snap),
    };
    activeMonthNum = null;
    activeLeapFlag = false;
    activeDayNum = null;

    const mKey = makeCacheKey(activeCfg.pageKey, chartSig, cacheScope, targetYear, 0, false);
    const cached = cacheGet(mKey);
    if (cached) {
      renderMonthsPopover(activeContext, cached);
      return;
    }

    abortPendingRequest();
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    activeAbortCtrl = ctrl;
    inFlightKey = mKey;
    monthReqSeq += 1;
    const reqSeq = monthReqSeq;

    renderPopoverLoading(activeContext);

    try {
      const payload = buildDrilldownPayload(activeContext, null, false);
      const res = await postDrilldownApi(activeContext.pageKey, payload, ctrl ? ctrl.signal : undefined);
      if (inFlightKey === mKey) inFlightKey = '';
      if (res.aborted || reqSeq !== monthReqSeq || !isOpen || !activeContext || activeContext.targetYear !== targetYear) {
        return;
      }
      if (res.error) {
        renderPopoverError(activeContext, res.error);
        return;
      }
      cacheSet(mKey, res.data);
      renderMonthsPopover(activeContext, res.data);
    } catch (err) {
      if (inFlightKey === mKey) inFlightKey = '';
      if (err && err.name === 'AbortError') return;
      if (reqSeq !== monthReqSeq || !isOpen || !activeContext) return;
      renderPopoverError(activeContext, 'Lỗi kết nối máy chủ khi tải dữ liệu tháng.');
    }
  }

  async function selectMonth(monthNum, useLeap, shouldScrollIntoView) {
    if (!isOpen || !activeContext || !popoverEl) return;
    if (activeCfg && typeof activeCfg.isUnlocked === 'function' && !activeCfg.isUnlocked()) {
      reset();
      return;
    }

    const ctx = activeContext;
    const cacheScope = ctx.pageKey === 'do-so-12-cung' ? (ctx.palaceKey || 'Mệnh') : ctx.topicKey;
    const mKey = makeCacheKey(ctx.pageKey, ctx.chartSig, cacheScope, ctx.targetYear, 0, false);
    const yearData = cacheGet(mKey);
    if (!yearData || !Array.isArray(yearData.months)) return;

    const monthObj = yearData.months.find((m) => m.month === monthNum);
    if (!monthObj) return;

    const effectiveLeap = Boolean(useLeap) && Boolean(monthObj.hasLeap);
    const pageMode = resolvePageMode(ctx.pageKey);
    const dKey = makeCacheKey(ctx.pageKey, ctx.chartSig, cacheScope, ctx.targetYear, monthNum, effectiveLeap);
    const daysPanelEl = popoverEl.querySelector('[data-hdd-days-panel]');
    if (!daysPanelEl) return;

    // Deduplicate focus + click firing sequentially for the same in-flight Month/Leap request
    if (inFlightKey === dKey && activeMonthNum === monthNum && activeLeapFlag === effectiveLeap) {
      if (shouldScrollIntoView && typeof daysPanelEl.scrollIntoView === 'function') {
        try { daysPanelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
      return;
    }

    activeMonthNum = monthNum;
    activeLeapFlag = effectiveLeap;
    activeDayNum = null;

    popoverEl.querySelectorAll('.vqv-hdd-m-card').forEach((card) => {
      const isOn = Number(card.getAttribute('data-hdd-month')) === monthNum;
      card.classList.toggle('is-active', isOn);
      card.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    });

    const cachedDays = cacheGet(dKey);
    if (cachedDays) {
      renderDaysPanelContent(daysPanelEl, monthObj, cachedDays, pageMode);
      if (shouldScrollIntoView && typeof daysPanelEl.scrollIntoView === 'function') {
        try { daysPanelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
      return;
    }

    renderDaysPanelContent(daysPanelEl, monthObj, null, pageMode);
    if (shouldScrollIntoView && typeof daysPanelEl.scrollIntoView === 'function') {
      try { daysPanelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }

    abortPendingRequest();
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    activeAbortCtrl = ctrl;
    inFlightKey = dKey;
    dayReqSeq += 1;
    const reqSeq = dayReqSeq;

    try {
      const payload = buildDrilldownPayload(ctx, monthNum, effectiveLeap);
      const res = await postDrilldownApi(ctx.pageKey, payload, ctrl ? ctrl.signal : undefined);
      if (inFlightKey === dKey) inFlightKey = '';
      if (res.aborted || reqSeq !== dayReqSeq || !isOpen || !activeContext || activeMonthNum !== monthNum || activeLeapFlag !== effectiveLeap) {
        return;
      }
      if (res.error) {
        renderDaysPanelContent(daysPanelEl, monthObj, { leap: effectiveLeap, _error: res.error }, pageMode);
        return;
      }
      cacheSet(dKey, res.data);
      renderDaysPanelContent(daysPanelEl, monthObj, res.data, pageMode);
    } catch (err) {
      if (inFlightKey === dKey) inFlightKey = '';
      if (err && err.name === 'AbortError') return;
      if (reqSeq !== dayReqSeq || !isOpen || activeMonthNum !== monthNum) return;
      renderDaysPanelContent(daysPanelEl, monthObj, {
        leap: effectiveLeap,
        _error: 'Lỗi kết nối máy chủ khi tải dữ liệu ngày.',
      }, pageMode);
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Close, Reset & Global Event Wiring
  // ---------------------------------------------------------------------------
  function clearActiveRowHighlight() {
    if (activeRowEl) activeRowEl.classList.remove('is-hdd-active');
    if (activeBtnEl) activeBtnEl.setAttribute('aria-expanded', 'false');
    activeRowEl = null;
    activeBtnEl = null;
  }

  function close() {
    clearTimers();
    abortPendingRequest();
    isOpen = false;
    isPinned = false;
    activeContext = null;
    activeMonthNum = null;
    activeLeapFlag = false;
    activeDayNum = null;
    clearActiveRowHighlight();
    if (popoverEl) {
      popoverEl.hidden = true;
      popoverEl.innerHTML = '';
      popoverEl.classList.remove('is-mobile-sheet');
    }
    if (backdropEl) {
      backdropEl.hidden = true;
    }
  }

  function reset() {
    close();
    cache.clear();
  }

  function scheduleHoverBridgeClose() {
    clearTimeout(hoverBridgeTimer);
    hoverBridgeTimer = setTimeout(() => {
      if (!isPinned) close();
    }, HOVER_BRIDGE_GRACE_MS);
  }

  function wireGlobalEvents() {
    if (globalEventsWired) return;
    globalEventsWired = true;
    ensurePopoverShell();

    document.addEventListener('touchstart', () => {
      lastTouchTs = Date.now();
    }, { passive: true, capture: true });

    document.addEventListener('pointerdown', (e) => {
      if (e && e.pointerType === 'touch') {
        lastTouchTs = Date.now();
      }
    }, { passive: true, capture: true });

    // Hover-bridge inside popover & stop internal clicks (even detached targets) from reaching outside-click close
    popoverEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    popoverEl.addEventListener('mouseenter', () => {
      clearTimeout(hoverBridgeTimer);
      hoverBridgeTimer = null;
    });
    popoverEl.addEventListener('mouseleave', () => {
      if (!isPinned && isDesktopHoverMode()) {
        scheduleHoverBridgeClose();
      }
    });

    // Backdrop click closes mobile sheet
    backdropEl.addEventListener('click', () => {
      close();
    });

    // Delegated hover strictly on `.vqv-hdd-yr-btn` inside activeCfg.container
    document.addEventListener('mouseover', (e) => {
      if (!activeCfg || !activeCfg.container) return;
      if (!isDesktopHoverMode() || isPinned) return;
      const btn = e.target && e.target.closest ? e.target.closest('.vqv-hdd-yr-btn') : null;
      if (!btn || !activeCfg.container.contains(btn)) return;
      if (e.relatedTarget && btn.contains(e.relatedTarget)) return;
      const row = btn.closest('[data-hdd-year]');
      if (!row || !activeCfg.container.contains(row)) return;

      clearTimeout(hoverBridgeTimer);
      hoverBridgeTimer = null;
      clearTimeout(yearHoverTimer);
      yearHoverTimer = setTimeout(() => {
        openForRow(row, btn, false);
      }, YEAR_HOVER_INTENT_MS);
    });

    document.addEventListener('mouseout', (e) => {
      if (!activeCfg || !activeCfg.container) return;
      if (!isDesktopHoverMode()) return;
      const btn = e.target && e.target.closest ? e.target.closest('.vqv-hdd-yr-btn') : null;
      if (!btn || !activeCfg.container.contains(btn)) return;
      if (e.relatedTarget && btn.contains(e.relatedTarget)) return;

      clearTimeout(yearHoverTimer);
      yearHoverTimer = null;
      if (!isPinned && isOpen) {
        const rel = e.relatedTarget;
        const intoPopover = Boolean(rel && popoverEl && popoverEl.contains(rel));
        const nextBtn = rel && rel.closest ? rel.closest('.vqv-hdd-yr-btn') : null;
        const intoAnotherBtn = Boolean(nextBtn && activeCfg.container.contains(nextBtn));
        if (!intoPopover && !intoAnotherBtn) {
          scheduleHoverBridgeClose();
        }
      }
    });

    // Click strictly on `.vqv-hdd-yr-btn` pins/toggles popover; outside clicks preserve text selection
    document.addEventListener('click', (e) => {
      if (!activeCfg || !activeCfg.container) return;

      const target = e.target;
      if (popoverEl && popoverEl.contains(target)) return;
      if (backdropEl && target === backdropEl) return;

      const btn = target && target.closest ? target.closest('.vqv-hdd-yr-btn') : null;
      const row = btn && btn.closest ? btn.closest('[data-hdd-year]') : null;

      if (btn && activeCfg.container.contains(btn) && row && activeCfg.container.contains(row)) {
        e.preventDefault();
        e.stopPropagation();
        clearTimeout(yearHoverTimer);
        clearTimeout(hoverBridgeTimer);
        if (isOpen && isPinned && activeRowEl === row) {
          close();
        } else {
          openForRow(row, btn, true);
        }
        return;
      }

      if (hasNonEmptySelection()) return;

      if (isOpen) {
        close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        const restoreBtn = activeBtnEl;
        close();
        if (restoreBtn && typeof restoreBtn.focus === 'function') {
          try { restoreBtn.focus(); } catch (err) {}
        }
      }
    });

    // External scroll closes unpinned popover; explicitly ignore scrolls inside `#vqv-han-drilldown-popover`
    document.addEventListener('scroll', (e) => {
      if (!isOpen || isPinned) return;
      const t = e && e.target;
      if (t && popoverEl && (t === popoverEl || popoverEl.contains(t))) return;
      close();
    }, true);

    global.addEventListener('resize', () => {
      if (!isOpen) return;
      if (!isPinned) {
        close();
      } else {
        positionPopover();
      }
    });
  }

  function bind(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    ensurePopoverShell();
    wireGlobalEvents();
    activeCfg = Object.assign({}, cfg);
  }

  function getState() {
    return {
      isOpen,
      isPinned,
      activeYear: activeContext ? activeContext.targetYear : null,
      activeMonth: activeMonthNum,
      activeLeap: activeLeapFlag,
      cacheSize: cache.size,
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensurePopoverShell);
  } else if (document.body) {
    ensurePopoverShell();
  }

  global.VQV_HAN_DRILLDOWN = {
    bind,
    close,
    reset,
    getState,
  };
})(typeof window !== 'undefined' ? window : globalThis);
