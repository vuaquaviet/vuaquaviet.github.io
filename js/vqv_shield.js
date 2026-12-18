(function(global){'use strict';const STRICT_PATH_PREFIXES = ['/kien-thuc-mat-truyen','/do-so-la-so','/bi-kip-tu-vi','/noi-truyen','/do-so-12-cung','/do-so-tai-chinh','/pass',];const PUBLIC_READING_SELECTOR = '#pa5-detail-panel, #pa5-tong-luan, #tv-luanvan, #tv-luong-panel, #tkt-lg, '+'#tv-tvhd-panel, #tv-tvud-panel, #tv-khamthien-panel, #x48-wrap, #m48-wrap, '+'#xq-result, #o .xq-method-pane, #tv-luan, #tv-phu, #tdct-wrap, #xnh-wrap, '+'#tv-board, .tv-board, #vqv-preview-lock-banner, .vqv-preview-lock-banner';const PUBLIC_DICT_EXEMPT_SELECTOR = '#tv-dict-search-box, .tvdict-results, .tvdict-item-card, .tvdict-para, .tvdict-study-panel';function detectStrictProtectedPage(){if(typeof window === 'undefined' || !window.location)return false;const rawPath = String(window.location.pathname || '/').toLowerCase().replace(/\/index\.html$/,'').replace(/\.html$/,'') || '/';for(let i = 0;i<STRICT_PATH_PREFIXES.length;i++){const p = STRICT_PATH_PREFIXES[i];if(rawPath === p || rawPath.indexOf(p+'/') === 0)return true;}
if(typeof document !== 'undefined'){if(document.querySelector('#ktmt-lock-card, #doso-lock-card, #bktv-lock-card, #nt-lock-card, #pass-lock-card, #vqv-gate-lock-card')){return true;}}
return false;}
const isNaturalStrictPage = detectStrictProtectedPage();let shieldMode = isNaturalStrictPage ? 'strict' : 'public';let copyAllowed = !isNaturalStrictPage;let printDisabled = false;function isEditableTarget(el){if(!el || typeof el !== 'object')return false;const node = el.nodeType === 3 ? el.parentElement : el;if(!node || !node.tagName)return false;const tag = String(node.tagName).toUpperCase();if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION'){return true;}
if(node.isContentEditable)return true;if(typeof node.closest === 'function'){return Boolean(node.closest('input, textarea, select, [contenteditable="true"]'));}
return false;}
function isPublicDictTarget(el){if(!el || typeof el !== 'object')return false;const node = el.nodeType === 3 ? el.parentElement : el;if(!node || typeof node.closest !== 'function')return false;return Boolean(node.closest(PUBLIC_DICT_EXEMPT_SELECTOR));}
function isPublicReadingTarget(el){if(!el || typeof el !== 'object')return false;const node = el.nodeType === 3 ? el.parentElement : el;if(!node || typeof node.closest !== 'function')return false;if(isPublicDictTarget(node))return false;return Boolean(node.closest(PUBLIC_READING_SELECTOR));}
function applyNoCopyFlags(){if(!document.body)return;if(shieldMode === 'public'){document.body.classList.remove('vqv-no-select','vqv-shield-strict');document.body.classList.add('vqv-public-shield');delete document.body.dataset.noCopyUi;delete document.body.dataset.masterCopy;return;}
document.body.classList.remove('vqv-public-shield');document.body.classList.add('vqv-shield-strict');if(copyAllowed){document.body.dataset.noCopyUi = '0';document.body.dataset.masterCopy = '1';document.body.classList.remove('vqv-no-select');document.body.classList.add('vqv-master-copy-allowed');}else{document.body.dataset.noCopyUi = '1';delete document.body.dataset.masterCopy;document.body.classList.add('vqv-no-select');document.body.classList.remove('vqv-master-copy-allowed');}}
function setCopyAllowed(allowed){const next = Boolean(allowed);if(!next){shieldMode = 'strict';copyAllowed = false;disablePrint();}else{copyAllowed = true;if(!isNaturalStrictPage && !detectStrictProtectedPage()){shieldMode = 'public';}else{shieldMode = 'strict';}}
applyNoCopyFlags();if(!copyAllowed){try{const sel = global.getSelection && global.getSelection();if(sel && typeof sel.removeAllRanges === 'function'){sel.removeAllRanges();}}catch{}}}
function isCopyAllowed(){return copyAllowed;}
function getMode(){return shieldMode;}
function setMode(nextMode){if(nextMode === 'strict'){shieldMode = 'strict';applyNoCopyFlags();}else if(nextMode === 'public'){shieldMode = 'public';copyAllowed = true;applyNoCopyFlags();}}
function injectShieldStyles(){if(document.getElementById('vqv-shield-css'))return;const style = document.createElement('style');style.id = 'vqv-shield-css';style.textContent = `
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
      body.vqv-no-select svg,
      body.vqv-public-shield #tv-board img,
      body.vqv-public-shield #tv-board svg,
      body.vqv-public-shield .tv-board img,
      body.vqv-public-shield .tv-board svg {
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
        body.vqv-shield-strict,
        body.vqv-shield-strict > * {
          display: none !important;
          visibility: hidden !important;
        }
        body.vqv-shield-strict::after {
          content: "Nội dung được bảo vệ bản quyền — Không hỗ trợ in trang.";
          display: block !important;
          visibility: visible !important;
          padding: 32px;
          font-size: 16px;
          font-weight: 700;
          color: #111111;
        }
        body.vqv-public-shield::after {
          content: "Tử Vi Đời Sống — vuaquaviet.com · Tài liệu tham khảo cá nhân";
          display: block;
          margin: 24px auto 8px;
          padding-top: 8px;
          border-top: 1px dashed #94a3b8;
          text-align: center;
          font-size: 11px;
          color: #475569;
        }
      }
    `;const head = document.head || document.documentElement;if(head)head.appendChild(style);}
function disablePrint(){if(printDisabled)return;printDisabled = true;const noopPrint = function(){};try{Object.defineProperty(global,'print',{value: noopPrint,writable: false,configurable: true,});}catch{try{global.print = noopPrint;}catch{}}
let prevVisMap = [];global.addEventListener('beforeprint',function(){if(shieldMode !== 'strict')return;prevVisMap = [];['ktmt-workspace','doso-workspace','bktv-workspace','nt-workspace'].forEach(function(id){const el = document.getElementById(id);if(el){prevVisMap.push({el,wasHidden: el.hidden,prevDisp: el.style.display});el.style.display = 'none';}});});global.addEventListener('afterprint',function(){prevVisMap.forEach(function(entry){entry.el.style.display = entry.prevDisp;entry.el.hidden = entry.wasHidden;});prevVisMap = [];});}
function wireEventGuards(){if(document._vqvShieldWired)return;document._vqvShieldWired = true;['selectstart','copy','cut','contextmenu','dragstart'].forEach(function(evtName){document.addEventListener(evtName,function(e){if(isPublicDictTarget(e.target) && (evtName === 'selectstart' || evtName === 'copy' || evtName === 'cut')){return;}
if(shieldMode === 'public'){if(evtName !== 'contextmenu' && evtName !== 'dragstart'){return;}
if(isEditableTarget(e.target) || !isPublicReadingTarget(e.target)){return;}
e.preventDefault();return false;}
if(copyAllowed && evtName !== 'dragstart'){return;}
if(evtName !== 'dragstart' && isEditableTarget(e.target)){return;}
e.preventDefault();return false;},true);});document.addEventListener('keydown',function(e){if(shieldMode !== 'strict')return;const key = String(e.key || '').toUpperCase();const mod = Boolean(e.ctrlKey || e.metaKey);if(!copyAllowed && (key === 'F12' || (mod && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) || (mod && (key === 'U' || key === 'S' || key === 'P')))){e.preventDefault();e.stopPropagation();return false;}
if(!copyAllowed && mod && !e.shiftKey && !e.altKey && (key === 'C' || key === 'X' || key === 'A')){if(!isEditableTarget(e.target)){e.preventDefault();e.stopPropagation();return false;}}},true);}
function protectMedia(containerEl){if(!containerEl || typeof containerEl.querySelectorAll !== 'function')return;injectShieldStyles();const targets = containerEl.querySelectorAll('img, svg');targets.forEach(function(mediaEl){if(!mediaEl || !mediaEl.parentNode)return;if(mediaEl.closest('.vqv-media-protected'))return;mediaEl.setAttribute('draggable','false');if(mediaEl.tagName && mediaEl.tagName.toUpperCase() === 'IMG'){mediaEl.setAttribute('loading',mediaEl.getAttribute('loading') || 'lazy');}
const wrapper = document.createElement('span');wrapper.className = 'vqv-media-protected';wrapper.setAttribute('draggable','false');const shield = document.createElement('span');shield.className = 'vqv-media-shield';shield.setAttribute('aria-hidden','true');shield.setAttribute('draggable','false');['contextmenu','dragstart','selectstart'].forEach(function(evName){shield.addEventListener(evName,function(ev){ev.preventDefault();ev.stopPropagation();});});shield.addEventListener('click',function(ev){if(ev._vqvShieldForwarded)return;ev.stopPropagation();const forwarded = new MouseEvent('click',{bubbles: true,cancelable: true,view: global,clientX: ev.clientX,clientY: ev.clientY,});forwarded._vqvShieldForwarded = true;mediaEl.dispatchEvent(forwarded);});mediaEl.parentNode.insertBefore(wrapper,mediaEl);wrapper.appendChild(mediaEl);wrapper.appendChild(shield);});}
injectShieldStyles();applyNoCopyFlags();if(shieldMode === 'strict'){disablePrint();}
wireEventGuards();if(document.readyState === 'loading'){document.addEventListener('DOMContentLoaded',function(){if(shieldMode === 'public' && detectStrictProtectedPage()){shieldMode = 'strict';copyAllowed = false;disablePrint();}
injectShieldStyles();applyNoCopyFlags();});}
global.VQV_SHIELD = {protectMedia,isEditableTarget,setCopyAllowed,isCopyAllowed,getMode,setMode,};})(typeof window !== 'undefined' ? window : globalThis);
