(function(global){'use strict';let lastScanRes = null;let activeSlot = null;let activeSlotKey = '';let currentR = null;let currentView = 'all_visual';let selectedCell = 0;let showLuuState = false;let kvlModeState = false;let scanAbortCtrl = null;let detailAbortCtrl = null;let scanSeq = 0;let detailSeq = 0;let isRebalancing = false;let overflowRafId = 0;let lastObservedLeftH = 0;let lastFitW = 0;let fitTimer = null;let resizeTimer = null;const detailCache = new Map();function byId(id){return id ? document.getElementById(id) : null;}
function esc(s){return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function pad2(n){return String(Math.max(0,parseInt(n,10) || 0)).padStart(2,'0');}
function safeNum(v,fb){const n = Number(v);return Number.isFinite(n) ? Math.round(n) : (fb !== undefined ? fb : 0);}
function formatIsoDateObj(dt){return `${dt.getFullYear()}-${pad2(dt.getMonth()+1)}-${pad2(dt.getDate())}`;}
function parseIsoParts(iso){const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(iso || '').trim());if(!m)return null;return{y: Number(m[1]),m: Number(m[2]),d: Number(m[3])};}
function getAuthLockSession(){if(global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getSession === 'function'){return global.VQV_AUTH_LOCK.getSession() || {};}
return{};}
function isSessionUnlocked(){const sess = getAuthLockSession();return Boolean(sess && (sess.authenticated || sess.previewAllowed));}
function isPreviewSession(){const sess = getAuthLockSession();const isFull = (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.isFullAccess === 'function')
? Boolean(global.VQV_AUTH_LOCK.isFullAccess())
: Boolean(sess && sess.authenticated);return Boolean(!isFull && sess && sess.previewAllowed);}
function removePreviewLockBanner(){const b = byId('vqv-preview-lock-banner');if(b && b.parentNode)b.parentNode.removeChild(b);document.querySelectorAll('.vqv-preview-fade').forEach(el=>el.classList.remove('vqv-preview-fade'));}
function focusPreviewLockBanner(){const b = byId('vqv-preview-lock-banner');if(!b)return;try{b.scrollIntoView({behavior: 'smooth',block: 'center'});}catch(e){}
const inp = b.querySelector('.vqv-preview-lock-input');if(inp)setTimeout(function(){try{inp.focus();}catch(e){}},180);}
function syncPreviewBannerPlacement(){const banner = byId('vqv-preview-lock-banner');const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!banner || !rightCol || !overflowEl)return;const target = (!overflowEl.hidden && overflowEl.childElementCount>0) ? overflowEl : rightCol;if(banner.parentNode !== target || target.lastElementChild !== banner){target.appendChild(banner);}}
function rebalanceOverflowLocal(opts){if(isRebalancing)return;const leftCol = byId('doso-left-col');const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!leftCol || !rightCol || !overflowEl)return;const twoCol = !opts || opts.twoCol !== false;overflowEl.classList.toggle('is-two-col',twoCol);const units = Array.from(rightCol.querySelectorAll(':scope > .doso-flow-unit')).concat(Array.from(overflowEl.querySelectorAll(':scope > .doso-flow-unit')));if(!units.length){overflowEl.innerHTML = '';overflowEl.hidden = true;return;}
units.sort(function(a,b){return(parseFloat(a.getAttribute('data-flow-order')) || 0)-(parseFloat(b.getAttribute('data-flow-order')) || 0);});isRebalancing = true;try{units.forEach(function(u){rightCol.appendChild(u);});overflowEl.hidden = true;if(global.innerWidth<1024){lastObservedLeftH = 0;syncPreviewBannerPlacement();return;}
const leftH = leftCol.getBoundingClientRect().height;if(leftH<200){syncPreviewBannerPlacement();return;}
lastObservedLeftH = Math.round(leftH);const rightTop = rightCol.getBoundingClientRect().top;let splitIndex = units.length;for(let i = 1;i<units.length;i++){const prevBottom = units[i-1].getBoundingClientRect().bottom-rightTop;const curBottom = units[i].getBoundingClientRect().bottom-rightTop;if(curBottom<=leftH+115)continue;const underBefore = leftH-prevBottom;const overAfter = curBottom-leftH;if(underBefore>0 && overAfter<=150 && overAfter<underBefore)continue;splitIndex = i;break;}
if(splitIndex<units.length){for(let j = splitIndex;j<units.length;j++){overflowEl.appendChild(units[j]);}
overflowEl.hidden = false;}
syncPreviewBannerPlacement();}finally{isRebalancing = false;}}
global.VQV_DOSO_BOARD = global.VQV_DOSO_BOARD || {};if(typeof global.VQV_DOSO_BOARD.rebalanceOverflow !== 'function'){global.VQV_DOSO_BOARD.rebalanceOverflow = rebalanceOverflowLocal;}
function runOverflowRebalance(){if(global.VQV_DOSO_BOARD && typeof global.VQV_DOSO_BOARD.rebalanceOverflow === 'function'){global.VQV_DOSO_BOARD.rebalanceOverflow({twoCol: true});}else{rebalanceOverflowLocal({twoCol: true});}}
function scheduleOverflowRebalance(){if(typeof requestAnimationFrame !== 'function'){runOverflowRebalance();return;}
if(overflowRafId)cancelAnimationFrame(overflowRafId);overflowRafId = requestAnimationFrame(function(){overflowRafId = 0;runOverflowRebalance();});}
function initDefaultDates(){const startEl = byId('sinhmo-start-date');const endEl = byId('sinhmo-end-date');if(!startEl || !endEl)return;if(!startEl.value){const d1 = new Date();d1.setDate(d1.getDate()+7);startEl.value = formatIsoDateObj(d1);}
if(!endEl.value){const p = parseIsoParts(startEl.value);const d2 = p ? new Date(p.y,p.m-1,p.d+14) : new Date(Date.now()+21*86400000);endEl.value = formatIsoDateObj(d2);}}
function readQueryParams(){initDefaultDates();const startDate = String(byId('sinhmo-start-date')?.value || '').trim();const endDate = String(byId('sinhmo-end-date')?.value || '').trim();const gender = Number(byId('sinhmo-gender')?.value) === 0 ? 0 : 1;const workHoursOnly = String(byId('sinhmo-work-hours')?.value || '1') !== '0';const nameRaw = String(byId('sinhmo-name')?.value || '').trim();const bang = byId('sinhmo-bang')?.value === 'pho' ? 'pho' : 'luong';const vyRaw = parseInt(String(byId('sinhmo-view-year')?.value || '').trim(),10);const viewYear = (Number.isFinite(vyRaw) && vyRaw>=1950 && vyRaw<=2100) ? vyRaw : 2026;return{startDate,endDate,gender,workHoursOnly,name: nameRaw || 'Bé Yêu',bang,viewYear};}
function slotCacheKey(slot){if(!slot)return '';return `${slot.solarDate}@${slot.hour}:${slot.min || 0}:${slot.gender}:${slot.bang || 'luong'}`;}
function computeBoardDataForSlot(slot,queryOpts){const CORE = global.TV_CORE;const UI = global.DoSoBoardUI;if(!CORE || typeof CORE.lapLaSo !== 'function' || !slot)return null;const dp = parseIsoParts(slot.solarDate);if(!dp)return null;const hour = safeNum(slot.hour,10);const min = safeNum(slot.min,0);const gender = slot.gender !== undefined ? (Number(slot.gender) === 0 ? 0 : 1) : (queryOpts ? queryOpts.gender : 1);const bang = slot.bang || (queryOpts ? queryOpts.bang : 'luong') || 'luong';const viewYear = (queryOpts && queryOpts.viewYear) ? queryOpts.viewYear : dp.y;const name = (queryOpts && queryOpts.name) ? queryOpts.name : 'Bé Yêu';const s2l = (UI && typeof UI.solar2lunar === 'function') ? UI.solar2lunar : CORE.solar2lunar;let lunarObj = {d: dp.d,m: dp.m,y: dp.y,leap: 0};if(typeof s2l === 'function'){if(hour === 23){const nextDt = new Date(dp.y,dp.m-1,dp.d+1);const nl = s2l(nextDt.getDate(),nextDt.getMonth()+1,nextDt.getFullYear());if(nl)lunarObj = {d: nl.d,m: nl.m,y: nl.y,leap: nl.leap ? 1 : 0};}else{const nl = s2l(dp.d,dp.m,dp.y);if(nl)lunarObj = {d: nl.d,m: nl.m,y: nl.y,leap: nl.leap ? 1 : 0};}}
return CORE.lapLaSo({name,d: dp.d,m: dp.m,y: dp.y,lunar: lunarObj,gio: hour,timeStr: `${pad2(hour)}:${pad2(min)}`,gender,viewYear,bang,kvlMode: kvlModeState});}
function fitMobileViewport(){const UI = global.DoSoBoardUI;const viewport = byId('tv-viewport');const captureArea = byId('tv-capture-area');const board = byId('tv-board');if(!viewport || !captureArea || !board || !UI || !currentR)return;const BASE_WIDTH = 920;const availW = viewport.clientWidth;lastFitW = availW;if(availW>0 && availW<BASE_WIDTH){const scale = availW/BASE_WIDTH;captureArea.style.width = BASE_WIDTH+'px';captureArea.style.transform = `scale(${scale})`;viewport.style.height = Math.ceil(captureArea.offsetHeight*scale)+'px';}else{captureArea.style.width = '100%';captureArea.style.transform = 'none';viewport.style.height = 'auto';}
UI.drawSvgOverlay(board,currentR,currentView,selectedCell);scheduleOverflowRebalance();}
function paintBoardOnly(){const UI = global.DoSoBoardUI;const board = byId('tv-board');if(!UI || !board || !currentR)return;board.innerHTML = UI.renderBoard(currentR,currentView,selectedCell,showLuuState);if(typeof requestAnimationFrame === 'function')requestAnimationFrame(fitMobileViewport);else setTimeout(fitMobileViewport,20);clearTimeout(fitTimer);fitTimer = setTimeout(fitMobileViewport,260);}
function ensureBoardShell(slotLabel){const boardRoot = byId('doso-board-root');if(!boardRoot)return;const titleEl = byId('sinhmo-board-title');if(byId('tv-board')){if(titleEl && slotLabel)titleEl.textContent = slotLabel;return;}
boardRoot.innerHTML = `
      <section id="doso-board-card" class="doso-board-card" aria-label="Lá Số Tử Vi Giờ Sinh Mổ">
        <div class="doso-board-head">
          <h3 id="sinhmo-board-title">${esc(slotLabel || '📜 Lá Số Tử Vi Giờ Sinh Đang Chọn')}</h3>
          <span class="doso-board-subnote">Nhấp ô cung hoặc đổi kiểu xem bên dưới</span>
        </div>
        <div id="tv-app">
          <div class="tv-board-controls">
            <div class="tv-row">
              <div class="tv-toggles-group">
                <label class="tv-luu-toggle tv-kvl-toggle" title="An Thiên Khôi, Thiên Việt, Lưu Hà theo TVVN và thêm Âm Sát, Lưu Niên Văn Tinh">
                  <input type="checkbox" id="tv-kvl-tvvn"${kvlModeState ? ' checked' : ''}> Khôi-Việt-Lưu Hà Theo TVVN
                </label>
                <label class="tv-luu-toggle" title="Hiện hoặc ẩn 9 Sao Lưu của năm xem">
                  <input type="checkbox" id="tv-show-luu"${showLuuState ? ' checked' : ''}> Hiện Sao Lưu
                </label>
              </div>
            </div>
            <div class="tv-modes-bar">
              <span class="tv-modes-label">Kiểu:</span>
              <button type="button" class="tv-chip${currentView === 'none' ? ' active' : ''}" data-v="none">NAM PHÁI CHUNG</button>
              <button type="button" class="tv-chip btn-all${currentView === 'all_visual' ? ' active' : ''}" data-v="all_visual">Phi tinh Lương Phái &amp; Nam Phái</button>
              <button type="button" class="tv-chip btn-kt${currentView === 'khamthien' ? ' active' : ''}" data-v="khamthien">Khâm Thiên</button>
              <button type="button" class="tv-chip btn-easy${currentView === 'all_easy' ? ' active' : ''}" data-v="all_easy">Kiểu Dễ Nhìn</button>
              <button type="button" class="tv-chip${currentView === 'pv_loc' ? ' active' : ''}" data-v="pv_loc">Lộc Đồ</button>
              <button type="button" class="tv-chip${currentView === 'pv_ky' ? ' active' : ''}" data-v="pv_ky">Kỵ Đồ</button>
            </div>
          </div>
          <div class="tv-viewport" id="tv-viewport">
            <div class="tv-capture-wrap" id="tv-capture-area">
              <div class="tv-board" id="tv-board"></div>
            </div>
          </div>
        </div>
      </section>
    `;boardRoot.querySelectorAll('.tv-chip').forEach(function(btn){btn.addEventListener('click',function(){currentView = this.getAttribute('data-v') || 'all_visual';boardRoot.querySelectorAll('.tv-chip').forEach(function(b){b.classList.toggle('active',b === btn);});paintBoardOnly();});});const showLuuCb = byId('tv-show-luu');if(showLuuCb){showLuuCb.addEventListener('change',function(){showLuuState = Boolean(this.checked);paintBoardOnly();});}
const kvlCb = byId('tv-kvl-tvvn');if(kvlCb){kvlCb.addEventListener('change',function(){kvlModeState = Boolean(this.checked);if(activeSlot){currentR = computeBoardDataForSlot(activeSlot,lastScanRes ? lastScanRes.query : readQueryParams());paintBoardOnly();}});}
const board = byId('tv-board');if(board){board.addEventListener('click',function(e){const cell = e.target && e.target.closest ? e.target.closest('.tv-cell') : null;if(!cell)return;selectedCell = parseInt(cell.getAttribute('data-idx'),10) || 0;paintBoardOnly();});}}
function renderLeftBoardForSlot(slot){if(!slot)return;const queryOpts = (lastScanRes && lastScanRes.query) ? lastScanRes.query : readQueryParams();currentR = computeBoardDataForSlot(slot,queryOpts);if(!currentR)return;const menhCell = Array.isArray(currentR.cells) ? currentR.cells.find(c=>c && c.menh) : null;selectedCell = menhCell ? menhCell.idx : 0;const rankStr = slot.rank ? `#${slot.rank} · ` : '';const title = `📜 ${rankStr}${slot.displayDate || slot.solarDate} · Giờ ${slot.chi || ''} (${pad2(slot.hour)}:${pad2(slot.min || 0)})`;ensureBoardShell(title);paintBoardOnly();}
function handleCompare3Handoff(){if(!lastScanRes)return;const topList = Array.isArray(lastScanRes.top3) && lastScanRes.top3.length
? lastScanRes.top3
: (Array.isArray(lastScanRes.topSlots) ? lastScanRes.topSlots : []);if(!topList.length)return;const q = lastScanRes.query || readQueryParams();const compareSlots = topList.slice(0,3).map(function(slot,idx){const dp = parseIsoParts(slot.solarDate) || {};return{label: `#${idx+1} ${slot.displayDate || slot.solarDate} · Giờ ${slot.chi || ''} (${pad2(slot.hour)}:${pad2(slot.min || 0)})`,name: q.name || 'Bé Yêu',d: dp.d || 1,m: dp.m || 1,y: dp.y || 2026,solarDate: slot.solarDate,hour: safeNum(slot.hour,10),min: safeNum(slot.min,0),isLunar: false,leap: 0,gender: slot.gender !== undefined ? Number(slot.gender) : q.gender,bang: slot.bang || q.bang || 'luong',viewYear: q.viewYear || dp.y || 2026,chi: slot.chi || '',timeRange: slot.timeRange || ''};});try{if(global.sessionStorage){global.sessionStorage.setItem('vqv_compare_slots',JSON.stringify(compareSlots));}}catch(e){}
global.location.href = '/do-so-tot-xau?compare=1';}
function handleGoToNamingHandoff(){if(!activeSlot)return;const dp = parseIsoParts(activeSlot.solarDate);if(!dp)return;const q = (lastScanRes && lastScanRes.query) ? lastScanRes.query : readQueryParams();const hh = safeNum(activeSlot.hour,10);const mm = safeNum(activeSlot.min,0);const timeStr = `${pad2(hh)}:${pad2(mm)}`;const gender = activeSlot.gender !== undefined ? (Number(activeSlot.gender) === 0 ? 0 : 1) : q.gender;const bang = activeSlot.bang || q.bang || 'luong';const viewYear = q.viewYear || dp.y || 2026;const childName = (q.name && !/^Bé Yêu$/i.test(q.name)) ? q.name : '';let lunarCoords = {d: dp.d,m: dp.m,y: dp.y,leap: false};const UI = global.DoSoBoardUI;if(UI && typeof UI.solar2lunar === 'function'){try{const nl = hh === 23
? UI.solar2lunar(dp.d+1,dp.m,dp.y)
: UI.solar2lunar(dp.d,dp.m,dp.y);if(nl)lunarCoords = {d: nl.d,m: nl.m,y: nl.y,leap: Boolean(nl.leap)};}catch(e){}}
const nowTs = Date.now();const unified = {name: childName,gender,isLunar: false,calMode: 'solar',d: dp.d,m: dp.m,y: dp.y,hour: hh,min: mm,time: timeStr,timeH: hh,timeM: mm,timeStr,ld: lunarCoords.d,lm: lunarCoords.m,ly: lunarCoords.y,leap: lunarCoords.leap,ltime: hh === 0 ? 0 : (hh === 23 ? 23 : Math.floor((hh+1)/2)*2-1),viewYear,bang,dosoBang: bang,kvlMode: kvlModeState,isUserSubmitted: true,updatedAt: nowTs,solar: {d: dp.d,m: dp.m,y: dp.y,timeH: hh,timeM: mm,time: timeStr},lunar: {d: lunarCoords.d,m: lunarCoords.m,y: lunarCoords.y,leap: lunarCoords.leap}};try{if(global.localStorage){const prevProf = JSON.parse(global.localStorage.getItem('vqv_tuvi_profile') || '{}') || {};global.localStorage.setItem('vqv_tuvi_profile',JSON.stringify(Object.assign({},prevProf,unified)));global.localStorage.setItem('vqv_active_chart',JSON.stringify(unified));global.localStorage.setItem('vqv_chart_cache',JSON.stringify(unified));}}catch(e){}
global.location.href = '/chon-ten-cho-con';}
function renderResultsUI(){const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!rightCol || !overflowEl || !lastScanRes)return;const res = lastScanRes;const topList = Array.isArray(res.top3) ? res.top3 : (Array.isArray(res.topSlots) ? res.topSlots : []);const mentions = Array.isArray(res.mentions) ? res.mentions : [];const stats = res.scanStats || {};const slot = activeSlot || topList[0];overflowEl.innerHTML = '';overflowEl.hidden = true;if(!slot){rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;">Không tìm thấy khung giờ phù hợp trong khoảng ngày đã chọn.</p></div>';return;}
const detail = slot.detail || slot.evaluation || null;const bai10 = slot.bai10 || (detail && detail.bai10) || {};const scoreTone = function(s){return s>=70 ? 'is-good' : (s>=50 ? 'is-mid' : 'is-warn');};const barTone = function(s){return s>=70 ? '' : (s>=50 ? 'is-mid' : 'is-warn');};const top3TabsHtml = topList.map(function(item,idx){const key = slotCacheKey(item);const isAct = key === activeSlotKey;const comb = safeNum(item.combinedScore,safeNum(item.totalScore,50));const p10 = safeNum(item.totalScore,comb);const b10 = safeNum(item.bai10 && item.bai10.score,comb);return `
        <button type="button" class="sinhmo-slot-tab${isAct ? ' is-active' : ''}" data-slot-idx="${idx}" role="tab" aria-selected="${isAct ? 'true' : 'false'}">
          <div class="sinhmo-slot-rank-row">
            <span>🏆 Top #${item.rank || (idx+1)} · Giờ ${esc(item.chi || '')}</span>
            <span class="sinhmo-slot-score-badge">${comb}%</span>
          </div>
          <div class="sinhmo-slot-date">${esc(item.displayDate || item.solarDate)} (${esc(item.timeRange || (pad2(item.hour)+':00'))})</div>
          <div class="sinhmo-slot-sub">Âm lịch: ${esc(item.lunarDate || '')}</div>
          <div class="sinhmo-slot-sub">10 Trụ Cột: <b>${p10}%</b> · Bài 10: <b>${b10}%</b>${item.vetoApplied ? ' · ⚠️ Có Veto' : ''}</div>
        </button>
      `;}).join('');const combScore = safeNum(slot.combinedScore,safeNum(slot.totalScore,50));const totalScore = safeNum(detail ? detail.totalScore : slot.totalScore,combScore);const tierCls = combScore>=70 ? '' : (combScore>=50 ? 'tier-mid' : 'tier-low');const chartInfo = (detail && detail.chartInfo) ? detail.chartInfo : {};const card0Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="0" data-flow-id="sinhmo-top3">
        <h3 class="doso-section-title">🏆 Top 3 Lá Số Sinh Mổ Tốt Nhất</h3>
        <div class="sinhmo-stats-pills">
          <span class="dstc-sub-pill is-good">Đã quét ${safeNum(stats.daysScanned,0)} ngày · ${safeNum(stats.slotsScanned,0)} khung giờ</span>
          <span class="dstc-sub-pill">Đạt chuẩn không Veto: ${safeNum(stats.nonVetoCount,0)} khung giờ</span>
          ${res.query && res.query.rangeClamped ? '<span class="dstc-sub-pill is-mid">Giới hạn tối đa 31 ngày liên tiếp</span>' : ''}
        </div>
        <div class="sinhmo-top3-tabs" role="tablist" aria-label="Chọn 1 trong Top 3 lá số tốt nhất">${top3TabsHtml}</div>
        <div class="doso-score-hero" style="margin-bottom:0;margin-top:8px;">
          <div class="doso-gauge-box ${tierCls}">
            <div class="doso-gauge-label">Điểm Sinh Mổ</div>
            <div class="doso-gauge-val">${combScore}%</div>
            <div class="doso-gauge-tier">${esc((detail && detail.grade) || 'Đang phân tích')}</div>
          </div>
          <div class="doso-meta-grid">
            <div><b>Ngày Dương:</b> ${esc(slot.displayDate || slot.solarDate)} · Giờ ${esc(slot.chi || '')} (${esc(slot.timeRange || (pad2(slot.hour)+':'+pad2(slot.min || 0)))})</div>
            <div><b>Ngày Âm:</b> ${esc(slot.lunarDate || chartInfo.lunarText || '')}</div>
            <div><b>10 Trụ Cột:</b> ${totalScore}% · <b>Bài 10:</b> ${safeNum(bai10.score,combScore)}%</div>
            <div><b>Mệnh · Thân:</b> ${esc(chartInfo.menhChi || '')} · Cư ${esc(chartInfo.thanCung || bai10.thanCung || '')}</div>
            <div><b>Bản Mệnh · Cục:</b> ${esc(chartInfo.napAmMenh || '')} · ${esc(chartInfo.cucTen || '')}</div>
            <div><b>Mệnh–Cục &amp; Âm Dương:</b> ${esc(bai10.menhCucText || chartInfo.menhCucText || '')} · ${esc(bai10.amDuongLyText || chartInfo.amDuongLyText || '')}</div>
          </div>
        </div>
        <div class="sinhmo-actions-bar">
          <button type="button" id="sinhmo-compare-btn" class="sinhmo-action-btn is-secondary">⚖️ So sánh 3 lá này bên Độ Số Tốt Xấu →</button>
          <button type="button" id="sinhmo-naming-btn" class="sinhmo-action-btn">👶 Chọn Tên Cho Con theo giờ này →</button>
        </div>
      </section>
    `;const vetoHtml = (detail && detail.vetoApplied && Array.isArray(detail.vetoReasons) && detail.vetoReasons.length)
? `<div class="sinhmo-veto-box"><b>⚠️ Cổng Veto Cảnh Báo (Khóa trần ${safeNum(detail.vetoCap,45)}%):</b><ul style="margin:6px 0 0;padding-left:18px;">${detail.vetoReasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`
: '';const bai10Reasons = Array.isArray(bai10.reasons) ? bai10.reasons : [];const card1Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="1" data-flow-id="sinhmo-bai10">
        <h3 class="doso-section-title">1. Tiêu Chí Cổ Điển Bài 10 Sinh Mổ (${safeNum(bai10.score,0)}%)</h3>
        ${vetoHtml}
        ${detail && detail.summary ? `<div class="dstc-scale-box" style="margin-bottom:10px;"><div>${esc(detail.summary)}</div></div>` : ''}
        <div class="sinhmo-bai10-grid">
          <div class="sinhmo-bai10-cell ${/bình hòa|Cục sinh Mệnh/i.test(bai10.menhCucText || '') ? 'is-pass' : 'is-warn'}">
            <b>Mệnh – Cục:</b> ${esc(bai10.menhCucText || 'Đang cập nhật')}
          </div>
          <div class="sinhmo-bai10-cell ${/thuận lý/i.test(bai10.amDuongLyText || '') ? 'is-pass' : 'is-warn'}">
            <b>Âm Dương:</b> ${esc(bai10.amDuongLyText || 'Đang cập nhật')}
          </div>
          <div class="sinhmo-bai10-cell ${!bai10.menhHasTT && !bai10.thanHasTT ? 'is-pass' : 'is-warn'}">
            <b>Tuần / Triệt Mệnh–Thân:</b> Mệnh ${bai10.menhHasTT ? 'gặp Tuần/Triệt' : 'thoát Tuần–Triệt'} · Thân ${bai10.thanHasTT ? 'gặp Tuần/Triệt' : 'thoát Tuần–Triệt'}
          </div>
          <div class="sinhmo-bai10-cell ${!bai10.tuPhuHasTT ? 'is-pass' : 'is-warn'}">
            <b>Tử Vi / Thiên Phủ:</b> ${bai10.tuPhuHasTT ? 'Có chạm Tuần/Triệt' : 'Đều sạch Tuần–Triệt'}
          </div>
        </div>
        ${bai10Reasons.length ? `<ul style="margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.55;">${bai10Reasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>` : ''}
      </section>
    `;const sb = (detail && detail.schoolBreakdown) ? detail.schoolBreakdown : null;const sbHtml = sb ? `
      <div class="dstc-schools-mini" style="margin-bottom:12px;">
        <div class="dstc-school-mini-card">
          <div class="dstc-school-mini-head"><span>Nam Phái Mới (80%)</span><span class="dstc-sub-pill ${scoreTone(safeNum(sb.namPhaiMoi && sb.namPhaiMoi.score,50))}">${safeNum(sb.namPhaiMoi && sb.namPhaiMoi.score,50)}%</span></div>
          <div>Gồm Nam Phái Cổ, Thực Chiến (TK), Bửu Đình &amp; Hiện Đại</div>
        </div>
        <div class="dstc-school-mini-card">
          <div class="dstc-school-mini-head"><span>Khâm Thiên Tứ Hóa (10%)</span><span class="dstc-sub-pill ${scoreTone(safeNum(sb.khamThien && sb.khamThien.score,50))}">${safeNum(sb.khamThien && sb.khamThien.score,50)}%</span></div>
          <div>Thể Dụng, cân bằng Âm Dương &amp; Niên Tứ Hóa</div>
        </div>
        <div class="dstc-school-mini-card">
          <div class="dstc-school-mini-head"><span>Phi Tinh Lương Phái (10%)</span><span class="dstc-sub-pill ${scoreTone(safeNum(sb.phiTinh && sb.phiTinh.score,50))}">${safeNum(sb.phiTinh && sb.phiTinh.score,50)}%</span></div>
          <div>Mạch phi Lộc – Kỵ giữa Ngã cung và Tha cung</div>
        </div>
      </div>
    ` : '';const pillarsArr = (detail && Array.isArray(detail.pillarsArray)) ? detail.pillarsArray : [];const pillarsHtml = pillarsArr.length
? `<div class="sinhmo-pillars-list">${pillarsArr.map(function(p){const sc = safeNum(p.score,50);const tone = scoreTone(sc);const bTone = barTone(sc);const hl = Array.isArray(p.highlights) ? p.highlights.slice(0,2) : [];const wn = Array.isArray(p.warnings) ? p.warnings.slice(0,2) : [];return `
            <div class="sinhmo-pillar-card ${tone}">
              <div class="sinhmo-pillar-head">
                <span>${esc(p.label)} (${esc(p.pctLabel || '')})</span>
                <span class="doso-risk-pill ${sc>=70 ? 'is-good' : (sc>=50 ? 'is-med' : 'is-high')}">${sc}/100</span>
              </div>
              <div class="sinhmo-bar-track"><div class="sinhmo-bar-fill ${bTone}" style="width:${Math.max(4,Math.min(100,sc))}%"></div></div>
              ${p.verdict ? `<div>${esc(p.verdict)}</div>` : ''}
              <div class="sinhmo-school-mini">
                <span class="doso-tag-badge">Nam Phái Mới: ${safeNum(p.namPhaiMoiScore,sc)}%</span>
                <span class="doso-tag-badge">Khâm Thiên: ${safeNum(p.khamThienScore,sc)}%</span>
                <span class="doso-tag-badge">Phi Tinh: ${safeNum(p.phiTinhScore,sc)}%</span>
              </div>
              ${hl.length ? `<ul style="margin:6px 0 0;padding-left:18px;font-size:12.5px;">${hl.map(h=>`<li>✅ ${esc(h)}</li>`).join('')}</ul>` : ''}
              ${wn.length ? `<ul style="margin:4px 0 0;padding-left:18px;font-size:12.5px;">${wn.map(w=>`<li>⚠️ ${esc(w)}</li>`).join('')}</ul>` : ''}
            </div>
          `;}).join('')}</div>`
: '<div class="doso-dv-single-note">⏳ Bấm "Xem chi tiết" hoặc mở khóa toàn bộ Pass để xem đầy đủ phân tích 10 Trụ Cột.</div>';const card2Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="2" data-flow-id="sinhmo-10pillars">
        <h3 class="doso-section-title">2. Bảng 10 Trụ Cột (80% Nam Phái Mới + 20% Khâm Thiên &amp; Lương Phái)</h3>
        ${sbHtml}
        ${pillarsHtml}
      </section>
    `;const mentionsHtml = mentions.length
? `<div class="sinhmo-mentions-list">${mentions.map(function(mItem,mIdx){const mKey = slotCacheKey(mItem);const isCur = mKey === activeSlotKey;const mc = safeNum(mItem.combinedScore,safeNum(mItem.totalScore,50));return `
            <div class="sinhmo-mention-row${isCur ? ' is-active-mention' : ''}">
              <div style="min-width:0;flex:1 1 220px;">
                <div><b>#${mItem.rank || (mIdx+4)} · ${esc(mItem.displayDate || mItem.solarDate)} · Giờ ${esc(mItem.chi || '')}</b> (${esc(mItem.timeRange || (pad2(mItem.hour)+':00'))})</div>
                <div style="font-size:12.5px;opacity:.9;">Âm lịch: ${esc(mItem.lunarDate || '')} · Điểm tổng: <b>${mc}%</b> · 10 Trụ Cột: <b>${safeNum(mItem.totalScore,mc)}%</b> · Bài 10: <b>${safeNum(mItem.bai10 && mItem.bai10.score,mc)}%</b></div>
              </div>
              <button type="button" class="sinhmo-mention-btn" data-mention-idx="${mIdx}">Xem lá số &amp; 10 Trụ Cột</button>
            </div>
          `;}).join('')}</div>`
: '<p style="margin:0;font-size:13.5px;">Không có khung giờ phụ bổ sung trong khoảng ngày đã chọn.</p>';const card3Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="3" data-flow-id="sinhmo-mentions">
        <h3 class="doso-section-title">3. Các Khung Giờ Tham Khảo Thêm (${mentions.length})</h3>
        ${mentionsHtml}
      </section>
    `;rightCol.innerHTML = `${card0Html}${card1Html}${card2Html}${card3Html}`;rightCol.querySelectorAll('.sinhmo-slot-tab[data-slot-idx]').forEach(function(btn){btn.addEventListener('click',function(){const idx = parseInt(this.getAttribute('data-slot-idx'),10);if(Number.isFinite(idx) && topList[idx]){selectAndLoadSlot(topList[idx]);}});});rightCol.querySelectorAll('.sinhmo-mention-btn[data-mention-idx]').forEach(function(btn){btn.addEventListener('click',function(){const idx = parseInt(this.getAttribute('data-mention-idx'),10);if(Number.isFinite(idx) && mentions[idx]){selectAndLoadSlot(mentions[idx]);}});});const cmpBtn = byId('sinhmo-compare-btn');if(cmpBtn)cmpBtn.addEventListener('click',handleCompare3Handoff);const nmBtn = byId('sinhmo-naming-btn');if(nmBtn)nmBtn.addEventListener('click',handleGoToNamingHandoff);const isAclPreview = Boolean((res && res._preview && res._preview.isPreview) || isPreviewSession());if(isAclPreview){const authSess = getAuthLockSession();const freePct = (res && res._preview && Number.isFinite(Number(res._preview.freePercent)))
? Math.round(Number(res._preview.freePercent))
: (Number(authSess && (authSess.effectivePercent??authSess.freePercent)) || 0);const units = rightCol.querySelectorAll(':scope > .doso-flow-unit');const lastUnit = units.length ? units[units.length-1] : null;if(lastUnit)lastUnit.classList.add('vqv-preview-fade');if(global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner === 'function'){global.VQV_AUTH_LOCK.renderPreviewLockBanner(rightCol,{position: 'beforeend',freePercent: freePct,onUnlocked: function(){runScan();}});}}else{removePreviewLockBanner();}
scheduleOverflowRebalance();}
async function selectAndLoadSlot(slot){if(!slot)return;const key = slotCacheKey(slot);activeSlot = slot;activeSlotKey = key;renderLeftBoardForSlot(slot);const cached = detailCache.get(key);if(cached){activeSlot = Object.assign({},slot,cached);renderResultsUI();return;}
if(slot.detail && Array.isArray(slot.detail.pillarsArray)){detailCache.set(key,{detail: slot.detail,bai10: slot.bai10});renderResultsUI();return;}
renderResultsUI();detailSeq+=1;const seq = detailSeq;if(detailAbortCtrl){try{detailAbortCtrl.abort();}catch(e){}}
const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;detailAbortCtrl = ctrl;const q = (lastScanRes && lastScanRes.query) ? lastScanRes.query : readQueryParams();try{const resp = await fetch('/api/chon-gio-sinh-mo/detail',{method: 'POST',credentials: 'same-origin',headers: {'Content-Type': 'application/json'},body: JSON.stringify({solarDate: slot.solarDate,hour: safeNum(slot.hour,10),min: safeNum(slot.min,0),isLunar: false,gender: slot.gender !== undefined ? Number(slot.gender) : q.gender,bang: slot.bang || q.bang || 'luong',viewYear: q.viewYear || 2026,name: q.name || 'Bé Yêu',kvlMode: kvlModeState}),signal: ctrl ? ctrl.signal : undefined});if(seq !== detailSeq || !isSessionUnlocked())return;const data = await resp.json().catch(()=>({}));if(resp.status === 401){if(global.VQV_AUTH_LOCK)global.VQV_AUTH_LOCK.handleUnauthorized(data);return;}
if(!resp.ok || !data || !data.detail)return;detailCache.set(key,data);if(activeSlotKey === key){activeSlot = Object.assign({},slot,data);renderResultsUI();}}catch(err){if(err && err.name === 'AbortError')return;}}
async function runScan(){if(!isSessionUnlocked())return;const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!rightCol || !overflowEl)return;const q = readQueryParams();const sParts = parseIsoParts(q.startDate);const eParts = parseIsoParts(q.endDate);if(!sParts || !eParts){rightCol.innerHTML = '<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">Vui lòng chọn Từ ngày và Đến ngày hợp lệ.</p></div>';return;}
const ms1 = Date.UTC(sParts.y,sParts.m-1,sParts.d);const ms2 = Date.UTC(eParts.y,eParts.m-1,eParts.d);if(ms2<ms1){rightCol.innerHTML = '<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.</p></div>';return;}
if(Math.round((ms2-ms1)/86400000)+1>31){rightCol.innerHTML = '<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">Khung ngày quét tối đa 31 ngày liên tiếp. Vui lòng thu gọn khoảng ngày.</p></div>';return;}
scanSeq+=1;const seq = scanSeq;if(scanAbortCtrl){try{scanAbortCtrl.abort();}catch(e){}}
const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;scanAbortCtrl = ctrl;removePreviewLockBanner();overflowEl.innerHTML = '';overflowEl.hidden = true;rightCol.setAttribute('aria-busy','true');rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;font-weight:700;">⏳ Đang quét các khung giờ sinh mổ theo 10 Trụ Cột &amp; Bài 10...</p></div>';try{const resp = await fetch('/api/chon-gio-sinh-mo/scan',{method: 'POST',credentials: 'same-origin',headers: {'Content-Type': 'application/json'},body: JSON.stringify({startDate: q.startDate,endDate: q.endDate,gender: q.gender,workHoursOnly: q.workHoursOnly,name: q.name,bang: q.bang}),signal: ctrl ? ctrl.signal : undefined});if(seq !== scanSeq || !isSessionUnlocked())return;const data = await resp.json().catch(()=>({}));if(resp.status === 401){if(global.VQV_AUTH_LOCK)global.VQV_AUTH_LOCK.handleUnauthorized(data);return;}
if(!resp.ok || !data || (!Array.isArray(data.top3) && !Array.isArray(data.topSlots))){rightCol.innerHTML = `<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">${esc((data && data.message) || 'Không thể quét giờ sinh mổ. Vui lòng thử lại.')}</p></div>`;return;}
lastScanRes = data;detailCache.clear();const topList = Array.isArray(data.top3) ? data.top3 : (Array.isArray(data.topSlots) ? data.topSlots : []);if(topList.length){await selectAndLoadSlot(topList[0]);}else{rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;">Không có kết quả phù hợp trong khoảng ngày đã quét.</p></div>';}}catch(err){if(err && err.name === 'AbortError')return;if(seq !== scanSeq || !isSessionUnlocked())return;rightCol.innerHTML = '<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">Lỗi kết nối máy chủ quét giờ sinh mổ. Vui lòng thử lại.</p></div>';}finally{if(seq === scanSeq)rightCol.removeAttribute('aria-busy');}}
function clearWorkspace(){scanSeq+=1;detailSeq+=1;if(scanAbortCtrl){try{scanAbortCtrl.abort();}catch(e){}scanAbortCtrl = null;}
if(detailAbortCtrl){try{detailAbortCtrl.abort();}catch(e){}detailAbortCtrl = null;}
lastScanRes = null;activeSlot = null;activeSlotKey = '';currentR = null;detailCache.clear();removePreviewLockBanner();const boardRoot = byId('doso-board-root');const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(boardRoot)boardRoot.innerHTML = '';if(rightCol)rightCol.innerHTML = '';if(overflowEl){overflowEl.innerHTML = '';overflowEl.hidden = true;}}
function initPage(){initDefaultDates();const formEl = byId('doso-form');if(formEl && global.VQV && typeof global.VQV.attachSampleHintForm === 'function'){try{global.VQV.attachSampleHintForm({form: formEl,fields: {'sinhmo-name': 'Bé Yêu','sinhmo-view-year': '2026'}});}catch(e){}}
if(formEl){formEl.addEventListener('submit',function(e){e.preventDefault();if(isSessionUnlocked())runScan();});}
const leftColEl = byId('doso-left-col');if(leftColEl && typeof ResizeObserver === 'function'){try{const obs = new ResizeObserver(function(){const hNow = Math.round(leftColEl.getBoundingClientRect().height);if(Math.abs(hNow-lastObservedLeftH)>=4){scheduleOverflowRebalance();}});obs.observe(leftColEl);}catch(e){}}
global.addEventListener('resize',function(){clearTimeout(resizeTimer);resizeTimer = setTimeout(function(){const vp = byId('tv-viewport');if(vp && vp.clientWidth !== lastFitW){fitMobileViewport();}else{scheduleOverflowRebalance();}},120);});if(global.VQV_AUTH_LOCK){global.VQV_AUTH_LOCK.init({pageKey: 'chon-gio-sinh-mo',lockCardId: 'doso-lock-card',lockFormId: 'doso-lock-form',passInputId: 'doso-pass-input',passToggleId: 'doso-pass-toggle',unlockBtnId: 'doso-unlock-btn',errorBoxId: 'doso-pass-error',workspaceId: 'doso-workspace',lockBtnId: 'doso-lock-btn',l2MountId: 'doso-l2-mount',statusBarId: 'doso-auth-status',onPreview: function(){runScan();},onUnlock: function(){removePreviewLockBanner();runScan();},onLock: function(){clearWorkspace();}});}}
if(document.readyState === 'loading'){document.addEventListener('DOMContentLoaded',initPage);}else{initPage();}
document.addEventListener('vqv:doso-board-ready',function(){if(currentR && isSessionUnlocked()){renderLeftBoardForSlot(activeSlot);}});})(typeof window !== 'undefined' ? window : globalThis);
