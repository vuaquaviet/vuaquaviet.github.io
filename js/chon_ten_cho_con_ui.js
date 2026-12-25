(function(global){'use strict';const VALID_LTIME_VALUES = [0,1,3,5,7,9,11,13,15,17,19,21,23];let calMode = 'solar';let currentR = null;let lastResult = null;let lastOpts = null;let currentView = 'buudinh';let selectedCell = 0;let showLuuState = false;let kvlModeState = false;let previewBoardName = '';let reqSeq = 0;let abortCtrl = null;let isRebalancing = false;let overflowRafId = 0;let lastObservedLeftH = 0;let lastFitW = 0;let fitTimer = null;let resizeTimer = null;let isHydratingProfile = false;function byId(id){return id ? document.getElementById(id) : null;}
function esc(s){return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function pad2(n){return String(Math.max(0,parseInt(n,10) || 0)).padStart(2,'0');}
function toFiniteInt(val){if(val === null || val === undefined || val === '' || typeof val === 'boolean')return null;const n = typeof val === 'number' ? val : Number(String(val).trim());return Number.isFinite(n) ? Math.trunc(n) : null;}
function firstFiniteInt(list){for(let i = 0;i<list.length;i++){const parsed = toFiniteInt(list[i]);if(parsed !== null)return parsed;}
return null;}
function safeNum(v,fb){const n = Number(v);return Number.isFinite(n) ? Math.round(n*10)/10 : (fb !== undefined ? fb : 0);}
function hourToLtimeValue(hh){const h = Number.isFinite(hh) ? Math.max(0,Math.min(23,Math.trunc(hh))) : 11;if(h === 0)return 0;if(h === 23)return 23;return Math.floor((h+1)/2)*2-1;}
function getAuthLockSession(){if(global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getSession === 'function'){return global.VQV_AUTH_LOCK.getSession() || {};}
return{};}
function isSessionUnlocked(){const sess = getAuthLockSession();return Boolean(sess && (sess.authenticated || sess.previewAllowed));}
function isPreviewSession(){const sess = getAuthLockSession();const isFull = (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.isFullAccess === 'function')
? Boolean(global.VQV_AUTH_LOCK.isFullAccess())
: Boolean(sess && sess.authenticated);return Boolean(!isFull && sess && sess.previewAllowed);}
function removePreviewLockBanner(){const b = byId('vqv-preview-lock-banner');if(b && b.parentNode)b.parentNode.removeChild(b);document.querySelectorAll('.vqv-preview-fade').forEach(el=>el.classList.remove('vqv-preview-fade'));}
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
function populateTimeSelects(){const hEl = byId('doso-hour');const mEl = byId('doso-min');if(hEl && !hEl.options.length){for(let i = 0;i<24;i++)hEl.add(new Option(pad2(i),String(i)));hEl.value = '11';hEl.classList.add('vqv-sample-dflt');}
if(mEl && !mEl.options.length){for(let i = 0;i<60;i++)mEl.add(new Option(pad2(i),String(i)));mEl.value = '0';mEl.classList.add('vqv-sample-dflt');}}
function setCalendarMode(mode){calMode = mode === 'lunar' ? 'lunar' : 'solar';const sBtn = byId('doso-cal-solar');const lBtn = byId('doso-cal-lunar');const sPanel = byId('doso-solar-panel');const lPanel = byId('doso-lunar-panel');if(sBtn)sBtn.classList.toggle('is-active',calMode === 'solar');if(lBtn)lBtn.classList.toggle('is-active',calMode === 'lunar');if(sPanel)sPanel.classList.toggle('is-hidden',calMode !== 'solar');if(lPanel)lPanel.classList.toggle('is-hidden',calMode !== 'lunar');}
function readFieldOrSample(el,fallback){if(!el)return fallback !== undefined ? String(fallback) : '';const v = String(el.value != null ? el.value : '').trim();if(v)return v;const smp = el.dataset && el.dataset.vqvSample ? String(el.dataset.vqvSample).trim() : '';if(smp)return smp;const ph = el.getAttribute ? String(el.getAttribute('placeholder') || el.placeholder || '').trim() : '';if(ph)return ph;return fallback !== undefined ? String(fallback) : '';}
function convertSolarToLunarCoords(sd,sm,sy,hh){const UI = global.DoSoBoardUI;if(!UI || typeof UI.solar2lunar !== 'function')return null;try{const L = hh === 23
? (function(){const dt = new Date(sy,sm-1,sd+1);return UI.solar2lunar(dt.getDate(),dt.getMonth()+1,dt.getFullYear());})()
: UI.solar2lunar(sd,sm,sy);if(L && Number.isFinite(L.d) && Number.isFinite(L.m) && Number.isFinite(L.y)){return{d: L.d,m: L.m,y: L.y,leap: Boolean(L.leap)};}}catch(e){}
return null;}
function convertLunarToSolarCoords(ld,lm,ly,leap,hh){const UI = global.DoSoBoardUI;if(!UI || typeof UI.lunar2solar !== 'function')return null;try{let S = UI.lunar2solar(ld,lm,ly,leap ? 1 : 0);if(S && Number.isFinite(S.d) && Number.isFinite(S.m) && Number.isFinite(S.y)){if(hh === 23){const prevDt = new Date(S.y,S.m-1,S.d-1);S = {d: prevDt.getDate(),m: prevDt.getMonth()+1,y: prevDt.getFullYear()};}
return{d: S.d,m: S.m,y: S.y};}}catch(e){}
return null;}
function pickLatestProfile(){const keys = ['vqv_tuvi_profile','vqv_active_chart','vqv_chart_cache'];const candidates = [];for(let i = 0;i<keys.length;i++){try{const rawStr = global.localStorage ? global.localStorage.getItem(keys[i]) : '';if(!rawStr)continue;const raw = JSON.parse(rawStr);if(!raw || typeof raw !== 'object')continue;const ts = toFiniteInt(raw.updatedAt) || 0;candidates.push({raw,ts,prio: 3-i});}catch(e){}}
if(!candidates.length)return null;candidates.sort(function(a,b){if(a.raw.isUserSubmitted !== b.raw.isUserSubmitted){return a.raw.isUserSubmitted ? -1 : 1;}
if(b.ts !== a.ts)return b.ts-a.ts;return b.prio-a.prio;});return candidates[0].raw;}
function syncFormFromProfile(){isHydratingProfile = true;try{populateTimeSelects();const src = pickLatestProfile();if(!src || src.isUserSubmitted === false)return;const isLunar = Boolean(src.calMode === 'lunar' || src.isLunar === true);const sd = firstFiniteInt([src.solar && src.solar.d,src.d]);const sm = firstFiniteInt([src.solar && src.solar.m,src.m]);const sy = firstFiniteInt([src.solar && src.solar.y,src.y]);const ld = firstFiniteInt([src.lunar && src.lunar.d,src.ld]);const lm = firstFiniteInt([src.lunar && src.lunar.m,src.lm]);const ly = firstFiniteInt([src.lunar && src.lunar.y,src.ly]);let hh = firstFiniteInt([src.solar && src.solar.timeH,src.timeH,src.hour]);let mm = firstFiniteInt([src.solar && src.solar.timeM,src.timeM,src.min]);if(hh === null && typeof(src.time || src.timeStr) === 'string'){const tm = String(src.time || src.timeStr).trim().match(/^(\d{1,2})\s*:\s*(\d{1,2})/);if(tm){hh = parseInt(tm[1],10);mm = parseInt(tm[2],10);}}
if(hh === null)hh = 11;if(mm === null)mm = 0;const gender = (src.gender === 0 || String(src.gender) === '0') ? '0' : '1';if(byId('doso-gender'))byId('doso-gender').value = gender;if(byId('doso-bang-th'))byId('doso-bang-th').value = (src.bang === 'pho' || src.dosoBang === 'pho') ? 'pho' : 'luong';const vy = firstFiniteInt([src.viewYear,src.namXem]);if(vy && byId('doso-view-year'))byId('doso-view-year').value = String(vy);const cleanName = typeof src.name === 'string' ? src.name.trim() : '';if(cleanName && !/^(bạn|bé|\u0111\u01b0\u01a1ng\s+s\u1ed1|ng\u01b0\u1eddi\s+xem)$/i.test(cleanName)){const parts = cleanName.split(/\s+/).filter(Boolean);if(parts.length>=2 && byId('chonten-family') && !byId('chonten-family').value){byId('chonten-family').value = parts[0];}
if(byId('doso-name'))byId('doso-name').value = cleanName;}
if(sd && sm && sy){if(byId('doso-d'))byId('doso-d').value = String(sd);if(byId('doso-m'))byId('doso-m').value = String(sm);if(byId('doso-y'))byId('doso-y').value = String(sy);}
if(byId('doso-hour')){byId('doso-hour').value = String(Math.max(0,Math.min(23,hh)));byId('doso-hour').classList.remove('vqv-sample-dflt');}
if(byId('doso-min')){byId('doso-min').value = String(Math.max(0,Math.min(59,mm)));byId('doso-min').classList.remove('vqv-sample-dflt');}
if(ld && lm && ly){if(byId('doso-ld'))byId('doso-ld').value = String(ld);if(byId('doso-lm'))byId('doso-lm').value = String(lm);if(byId('doso-ly'))byId('doso-ly').value = String(ly);}
if(byId('doso-leap'))byId('doso-leap').checked = Boolean(src.leap || (src.lunar && src.lunar.leap));if(byId('doso-ltime')){const lt = firstFiniteInt([src.ltime,src.lunar && src.lunar.ltime]);const validLt = (lt !== null && VALID_LTIME_VALUES.includes(lt)) ? lt : hourToLtimeValue(hh);byId('doso-ltime').value = String(validLt);byId('doso-ltime').classList.remove('vqv-sample-dflt');}
kvlModeState = Boolean(src.kvlMode);setCalendarMode(isLunar ? 'lunar' : 'solar');}finally{isHydratingProfile = false;}}
function readFormOpts(){populateTimeSelects();const familyName = String(readFieldOrSample(byId('chonten-family'),'Nguyễn')).trim() || 'Nguyễn';const middleHint = String(byId('chonten-middle')?.value || '').trim();const avoidRaw = String(byId('chonten-avoid')?.value || '').trim();const avoidNames = avoidRaw ? avoidRaw.split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean) : [];const nameRaw = String(byId('doso-name')?.value || '').trim();const gender = Number(byId('doso-gender')?.value) === 0 ? 0 : 1;const rawVy = toFiniteInt(readFieldOrSample(byId('doso-view-year'),2026));const viewYear = (rawVy !== null && rawVy>=1950 && rawVy<=2100) ? rawVy : 2026;const bang = byId('doso-bang-th')?.value === 'pho' ? 'pho' : 'luong';if(calMode === 'lunar'){const ltime = toFiniteInt(readFieldOrSample(byId('doso-ltime'),11))??11;const ld = toFiniteInt(readFieldOrSample(byId('doso-ld'),23))??23;const lm = toFiniteInt(readFieldOrSample(byId('doso-lm'),6))??6;const ly = toFiniteInt(readFieldOrSample(byId('doso-ly'),2026))??2026;return{familyName,middleHint,avoidNames,name: nameRaw || 'Bé',gender,isLunar: true,d: ld,m: lm,y: ly,leap: Boolean(byId('doso-leap')?.checked) ? 1 : 0,hour: ltime,min: 0,viewYear,bang,kvlMode: kvlModeState};}
const hh = toFiniteInt(readFieldOrSample(byId('doso-hour'),11))??11;const mm = toFiniteInt(readFieldOrSample(byId('doso-min'),0))??0;const sd = toFiniteInt(readFieldOrSample(byId('doso-d'),5))??5;const sm = toFiniteInt(readFieldOrSample(byId('doso-m'),8))??8;const sy = toFiniteInt(readFieldOrSample(byId('doso-y'),2026))??2026;return{familyName,middleHint,avoidNames,name: nameRaw || 'Bé',gender,isLunar: false,d: sd,m: sm,y: sy,leap: 0,hour: hh,min: mm,viewYear,bang,kvlMode: kvlModeState};}
function saveProfileFromForm(opts){if(!opts)return;try{const ls = global.localStorage;if(!ls)return;const hh = opts.hour;const mm = opts.min;const solar = opts.isLunar
? (convertLunarToSolarCoords(opts.d,opts.m,opts.y,opts.leap,hh) || {d: opts.d,m: opts.m,y: opts.y})
: {d: opts.d,m: opts.m,y: opts.y};const lunar = opts.isLunar
? {d: opts.d,m: opts.m,y: opts.y,leap: Boolean(opts.leap)}
: (convertSolarToLunarCoords(opts.d,opts.m,opts.y,hh) || {d: opts.d,m: opts.m,y: opts.y,leap: false});const payload = {name: opts.name !== 'Bé' ? opts.name : '',gender: opts.gender,isLunar: Boolean(opts.isLunar),calMode: opts.isLunar ? 'lunar' : 'solar',d: solar.d,m: solar.m,y: solar.y,hour: hh,min: mm,time: `${pad2(hh)}:${pad2(mm)}`,timeH: hh,timeM: mm,timeStr: `${pad2(hh)}:${pad2(mm)}`,ld: lunar.d,lm: lunar.m,ly: lunar.y,leap: Boolean(lunar.leap),ltime: hourToLtimeValue(hh),viewYear: opts.viewYear,bang: opts.bang,dosoBang: opts.bang,kvlMode: Boolean(opts.kvlMode),isUserSubmitted: true,updatedAt: Date.now()};const prev = JSON.parse(ls.getItem('vqv_tuvi_profile') || '{}') || {};ls.setItem('vqv_tuvi_profile',JSON.stringify(Object.assign({},prev,payload)));ls.setItem('vqv_active_chart',JSON.stringify(payload));ls.setItem('vqv_chart_cache',JSON.stringify(payload));}catch(e){}}
function computeBoardData(opts){const CORE = global.TV_CORE;if(!CORE || typeof CORE.lapLaSo !== 'function' || !opts)return null;let solar = {d: opts.d,m: opts.m,y: opts.y};let lunar = {d: opts.d,m: opts.m,y: opts.y,leap: Boolean(opts.leap) ? 1 : 0};if(opts.isLunar){solar = convertLunarToSolarCoords(opts.d,opts.m,opts.y,opts.leap,opts.hour) || solar;}else{const cl = convertSolarToLunarCoords(opts.d,opts.m,opts.y,opts.hour);if(cl)lunar = {d: cl.d,m: cl.m,y: cl.y,leap: cl.leap ? 1 : 0};}
const displayName = previewBoardName || (lastResult && lastResult.bestName && lastResult.bestName.fullName) || opts.name || 'Bé';return CORE.lapLaSo({name: displayName,d: solar.d,m: solar.m,y: solar.y,lunar,gio: opts.hour,timeStr: `${pad2(opts.hour)}:${pad2(opts.min)}`,gender: opts.gender,viewYear: opts.viewYear,bang: opts.bang,kvlMode: kvlModeState});}
function fitMobileViewport(){const UI = global.DoSoBoardUI;const viewport = byId('tv-viewport');const captureArea = byId('tv-capture-area');const board = byId('tv-board');if(!viewport || !captureArea || !board || !UI || !currentR)return;const BASE_WIDTH = 920;const availW = viewport.clientWidth;lastFitW = availW;if(availW>0 && availW<BASE_WIDTH){const scale = availW/BASE_WIDTH;captureArea.style.width = BASE_WIDTH+'px';captureArea.style.transform = `scale(${scale})`;viewport.style.height = Math.ceil(captureArea.offsetHeight*scale)+'px';}else{captureArea.style.width = '100%';captureArea.style.transform = 'none';viewport.style.height = 'auto';}
UI.drawSvgOverlay(board,currentR,currentView,selectedCell);scheduleOverflowRebalance();}
function paintBoardOnly(){const UI = global.DoSoBoardUI;const board = byId('tv-board');if(!UI || !board || !currentR)return;board.innerHTML = UI.renderBoard(currentR,currentView,selectedCell,showLuuState);if(typeof requestAnimationFrame === 'function')requestAnimationFrame(fitMobileViewport);else setTimeout(fitMobileViewport,20);clearTimeout(fitTimer);fitTimer = setTimeout(fitMobileViewport,260);}
function ensureBoardShell(){const boardRoot = byId('doso-board-root');if(!boardRoot)return;if(byId('tv-board'))return;boardRoot.innerHTML = `
      <section id="doso-board-card" class="doso-board-card" aria-label="Lá Số Tử Vi Của Bé">
        <div class="doso-board-head">
          <h3>📜 Lá Số Tử Vi Của Bé (Ưu tiên chế độ Bửu Đình)</h3>
          <span class="doso-board-subnote">Khử 18 sao ngoại lai &amp; quy Địa Không → Thiên Không (BĐ)</span>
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
              <button type="button" class="tv-chip btn-buudinh${currentView === 'buudinh' ? ' active' : ''}" data-v="buudinh" title="Chế độ Tử Vi Ứng Dụng Bửu Đình (70% trọng số chọn tên)">⭐ Bửu Đình (Khuyên dùng)</button>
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
    `;boardRoot.querySelectorAll('.tv-chip').forEach(function(btn){btn.addEventListener('click',function(){currentView = this.getAttribute('data-v') || 'buudinh';boardRoot.querySelectorAll('.tv-chip').forEach(function(b){b.classList.toggle('active',b === btn);});paintBoardOnly();});});const showLuuCb = byId('tv-show-luu');if(showLuuCb){showLuuCb.addEventListener('change',function(){showLuuState = Boolean(this.checked);paintBoardOnly();});}
const kvlCb = byId('tv-kvl-tvvn');if(kvlCb){kvlCb.addEventListener('change',function(){kvlModeState = Boolean(this.checked);if(isSessionUnlocked())submitSuggest(false);});}
const board = byId('tv-board');if(board){board.addEventListener('click',function(e){const cell = e.target && e.target.closest ? e.target.closest('.tv-cell') : null;if(!cell)return;selectedCell = parseInt(cell.getAttribute('data-idx'),10) || 0;paintBoardOnly();});}}
function hanhBadgeClass(hanhVi){const s = String(hanhVi || '').toLowerCase();if(s.includes('kim'))return 'h-kim';if(s.includes('mộc') || s.includes('moc'))return 'h-moc';if(s.includes('thủy') || s.includes('thuy'))return 'h-thuy';if(s.includes('hỏa') || s.includes('hoa'))return 'h-hoa';return 'h-tho';}
function renderNameToneChips(fullName,patternStr){const words = String(fullName || '').trim().split(/\s+/).filter(Boolean);const tones = String(patternStr || '').split(/\s*-\s*/).filter(Boolean);return words.map(function(w,i){const t = tones[i] || '';const isTrac = /^T/i.test(t);const tLabel = t ? (isTrac ? 'Trắc' : 'Bằng') : '';return `<span class="chonten-syl-chip">${esc(w)}${tLabel ? `<span class="chonten-tone-tag${isTrac ? ' is-trac' : ''}">${esc(tLabel)}</span>` : ''}</span>`;}).join('');}
function renderReportUI(){const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!rightCol || !overflowEl || !lastResult)return;const res = lastResult;const best = res.bestName || null;const alts = Array.isArray(res.alternatives) ? res.alternatives : [];const cs = res.chartSummary || {};const childInfo = cs.childInfo || {};const bdInfo = cs.buuDinh || {};const btInfo = cs.batTu || {};const fStats = res.filterStats || {};overflowEl.innerHTML = '';overflowEl.hidden = true;if(!best){rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;">Không tìm thấy tên phù hợp sau khi áp dụng bộ lọc tên húy gia đình. Vui lòng điều chỉnh tên đệm hoặc danh sách tên húy.</p></div>';return;}
const toneObj = best.toneAnalysis || {};const bdDetail = best.buuDinhDetail || {};const btDetail = best.batTuDetail || {};const checks = best.safetyChecks || {};const card0Html = `
      <article class="chonten-best-card doso-flow-unit" data-flow-order="0" data-flow-id="chonten-best">
        <div class="chonten-best-top">
          <div>
            <div class="chonten-best-badge">🏆 Tên Tối Ưu Nhất Cho Lá Số Này</div>
            <h2 class="chonten-best-fullname">${esc(best.fullName)}</h2>
            <div style="font-size:13.5px;margin-top:4px;font-weight:700;">
              ${esc(childInfo.gender || '')} · Dương lịch ${esc(childInfo.solarText || '')} · Âm lịch ${esc(childInfo.lunarText || '')}
            </div>
          </div>
          <div class="chonten-score-pill-big">
            <div class="val">${safeNum(best.totalScore,0)}/100</div>
            <div class="lbl">70% Bửu Đình (${safeNum(best.buuDinhScore,0)}) · 30% Bát Tự (${safeNum(best.batTuScore,0)})</div>
          </div>
        </div>

        <div class="chonten-tone-bar" aria-label="Thanh điệu Bằng - Trắc">
          <span style="font-size:12.5px;font-weight:800;">🎵 Bằng – Trắc (${esc(toneObj.pattern || '')} · ${safeNum(toneObj.harmonyScore,0)}đ):</span>
          ${renderNameToneChips(best.fullName,toneObj.pattern)}
          ${toneObj.note ? `<span style="font-size:12.5px;opacity:.9;">— ${esc(toneObj.note)}</span>` : ''}
        </div>

        <div class="chonten-hanh-flow" aria-label="Ngũ hành từng chữ">
          <span>🌿 Ngũ hành:</span>
          <span class="chonten-hanh-badge">${esc(best.familyName || childInfo.familyName || 'Họ')} (Họ)</span>
          <span>→</span>
          <span class="chonten-hanh-badge ${hanhBadgeClass(best.hanhMiddle)}">${esc(best.middleName || '')} (${esc(best.hanhMiddle || '')})</span>
          <span>→</span>
          <span class="chonten-hanh-badge ${hanhBadgeClass(best.hanhGiven)}">${esc(best.givenName || '')} (${esc(best.hanhGiven || '')})</span>
        </div>

        <div class="chonten-why-box">
          <div style="font-weight:800;color:#064E3B;margin-bottom:4px;">💡 Vì sao hợp nhất với lá số này:</div>
          ${best.meaningSummary ? `<div style="margin-bottom:6px;"><b>Nghĩa Việt ngữ:</b> ${esc(best.meaningSummary)}</div>` : ''}
          ${Array.isArray(best.reasons) && best.reasons.length ? `<ul style="margin:4px 0 6px;padding-left:18px;">${best.reasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>` : ''}
          ${best.actionReminder ? `<div style="font-style:italic;">🌱 ${esc(best.actionReminder)}</div>` : ''}
        </div>
      </article>
    `;const detectedIssues = Array.isArray(bdInfo.detectedIssues) ? bdInfo.detectedIssues : [];const matchedSolves = Array.isArray(bdDetail.matchedSolves) ? bdDetail.matchedSolves : [];const goodBdStars = Array.isArray(bdInfo.goodBdStars) ? bdInfo.goodBdStars : [];const card1Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="1" data-flow-id="chonten-buudinh">
        <h3 class="doso-section-title">1. Phân Tích Tử Vi Ứng Dụng Bửu Đình (70% Trọng Số)</h3>
        <div class="chonten-phil-box">
          <b>🕊️ Triết lý Bửu Đình (“Tâm là mầm”):</b> ${esc(res.buuDinhPhilosophyNote || 'Tên gọi không phải bùa phép mê tín để đổi tên đổi mệnh, mà là lời nhắc tâm cảnh & định hướng hành vi thiện lành cho bé hằng ngày.')}
        </div>
        ${bdInfo.summaryText ? `<p style="font-size:14px;line-height:1.55;margin:0 0 10px;">${esc(bdInfo.summaryText)}</p>` : ''}
        <div class="sinhmo-stats-pills" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="dstc-sub-pill is-good">Đã khử ${safeNum(bdInfo.excludedCount,18)} sao ngoại lai</span>
          ${bdInfo.hasThanhLong ? '<span class="dstc-sub-pill is-good">⭐ Có Thanh Long</span>' : ''}
          ${bdInfo.hasQuocAn ? '<span class="dstc-sub-pill is-good">🏛️ Có Quốc Ấn</span>' : ''}
          ${bdInfo.isVcdMenh ? '<span class="dstc-sub-pill is-mid">Mệnh Vô Chính Diệu (cần tên neo vững)</span>' : ''}
          ${goodBdStars.length ? `<span class="dstc-sub-pill">Cát tinh Bửu Đình: ${esc(goodBdStars.join(', '))}</span>` : ''}
        </div>
        ${detectedIssues.length ? `
          <div style="margin-bottom:10px;">
            <div style="font-size:13.5px;font-weight:800;margin-bottom:4px;">🔎 Điểm khuyết / sao sát trên lá số Bửu Đình cần bồi đắp:</div>
            <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.5;">${detectedIssues.map(it=>`<li>${esc(it)}</li>`).join('')}</ul>
          </div>
        ` : ''}
        ${matchedSolves.length ? `
          <div class="doso-rescue-box" style="margin-top:0;margin-bottom:10px;">
            <b>🛡️ Chữ tên “${esc(best.middleName || '')} ${esc(best.givenName || '')}” giúp bồi đắp &amp; hóa giải:</b>
            <ul class="doso-rescue-list">${matchedSolves.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
          </div>
        ` : ''}
        ${best.buuDinhAnalysis ? `<div style="font-size:13.5px;line-height:1.55;"><b>Luận giải Bửu Đình cho tên này:</b> ${esc(best.buuDinhAnalysis)}</div>` : ''}
      </section>
    `;const pillars = btInfo.pillars || {};const card2Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="2" data-flow-id="chonten-battu">
        <h3 class="doso-section-title">2. Phân Tích Bát Tự &amp; Ngũ Hành (30%) + Bộ Lọc An Toàn</h3>
        <div class="chonten-battu-grid">
          <div class="chonten-battu-cell"><div style="font-size:11.5px;opacity:.8;">TRỤ NĂM</div><b>${esc(pillars.year || '')}</b></div>
          <div class="chonten-battu-cell"><div style="font-size:11.5px;opacity:.8;">TRỤ THÁNG</div><b>${esc(pillars.month || '')}</b></div>
          <div class="chonten-battu-cell"><div style="font-size:11.5px;opacity:.8;">TRỤ NGÀY</div><b>${esc(pillars.day || '')}</b></div>
          <div class="chonten-battu-cell"><div style="font-size:11.5px;opacity:.8;">TRỤ GIỜ</div><b>${esc(pillars.hour || '')}</b></div>
        </div>
        <div class="doso-meta-grid" style="margin-bottom:10px;font-size:13.5px;">
          <div><b>Nhật chủ:</b> ${esc(btInfo.nhatChu || '')} (${esc(btInfo.vuongNhuoc || '')})</div>
          <div><b>Mùa sinh / Tiết khí:</b> ${esc(btInfo.tietKhiName || '')} · Điều hậu: ${esc(btInfo.dieuHau || '')}</div>
          <div><b>Dụng Thần:</b> <span class="chonten-hanh-badge ${hanhBadgeClass(btInfo.dungThan)}">${esc(btInfo.dungThan || btDetail.dungThan || '')}</span></div>
          <div><b>Hỷ Thần / Kỵ Thần:</b> <span class="chonten-hanh-badge ${hanhBadgeClass(btInfo.hyThan)}">${esc(btInfo.hyThan || btDetail.hyThan || '')}</span> · Kỵ: ${esc(btInfo.kyThan || btDetail.kyThan || '')}</div>
          <div style="grid-column:1 / -1;"><b>Bản Mệnh · Mệnh–Cục:</b> ${esc(childInfo.napAmMenh || '')} · ${esc(childInfo.cucTen || '')} (${esc(childInfo.menhCucText || '')})</div>
        </div>
        ${btInfo.summaryText ? `<p style="font-size:13.5px;line-height:1.52;margin:0 0 8px;">${esc(btInfo.summaryText)}</p>` : ''}
        ${best.batTuAnalysis ? `<div style="font-size:13.5px;line-height:1.52;padding:8px 10px;border-radius:8px;background:#F8FAFC;border:1px solid #CBD5E1;"><b>Phối chữ theo Ngũ Hành:</b> ${esc(best.batTuAnalysis)}</div>` : ''}
        <div class="chonten-safety-pills">
          <span class="dstc-sub-pill ${checks.avoidNamesPassed !== false ? 'is-good' : 'is-warn'}">✅ Sạch tên húy gia đình</span>
          <span class="dstc-sub-pill ${checks.noiLaiPassed !== false ? 'is-good' : 'is-warn'}">✅ Sạch nói lái tiếng Việt</span>
          <span class="dstc-sub-pill ${checks.famousNamePassed !== false ? 'is-good' : 'is-warn'}">✅ Không trùng danh nhân</span>
          <span class="dstc-sub-pill ${checks.blacklistPassed !== false ? 'is-good' : 'is-warn'}">✅ Từ ngữ trong sáng</span>
          ${fStats.totalEvaluated ? `<span class="dstc-sub-pill">Đã sàng ${safeNum(fStats.totalEvaluated,0)} tổ hợp tên</span>` : ''}
        </div>
        ${fStats.middleHintNote ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;">ℹ️ ${esc(fStats.middleHintNote)}</div>` : ''}
      </section>
    `;const altsHtml = alts.length
? `<div class="chonten-alt-grid">${alts.slice(0,4).map(function(alt,idx){const tPat = alt.toneAnalysis ? alt.toneAnalysis.pattern : '';return `
            <div class="chonten-alt-card">
              <div class="chonten-alt-head">
                <span>#${idx+2} · ${esc(alt.fullName)}</span>
                <span class="doso-risk-pill is-good">${safeNum(alt.totalScore,0)}/100</span>
              </div>
              <div style="font-size:12.5px;font-weight:700;">
                Bửu Đình (70%): <b>${safeNum(alt.buuDinhScore,0)}</b> · Bát Tự (30%): <b>${safeNum(alt.batTuScore,0)}</b>${tPat ? ` · Bằng–Trắc: <b>${esc(tPat)}</b>` : ''}
              </div>
              <div style="font-size:12.5px;">
                Ngũ hành: <span class="chonten-hanh-badge ${hanhBadgeClass(alt.hanhMiddle)}">${esc(alt.middleName || '')} (${esc(alt.hanhMiddle || '')})</span> → <span class="chonten-hanh-badge ${hanhBadgeClass(alt.hanhGiven)}">${esc(alt.givenName || '')} (${esc(alt.hanhGiven || '')})</span>
              </div>
              ${alt.meaningSummary ? `<div><b>Ý nghĩa:</b> ${esc(alt.meaningSummary)}</div>` : ''}
              ${alt.buuDinhAnalysis ? `<div style="font-size:12.5px;opacity:.95;">${esc(alt.buuDinhAnalysis)}</div>` : ''}
              <button type="button" class="chonten-preview-name-btn" data-preview-name="${esc(alt.fullName)}">👁️ Thử đưa tên này lên lá số</button>
            </div>
          `;}).join('')}</div>`
: '<p style="margin:0;font-size:13.5px;">Đã hiển thị phương án tối ưu nhất theo bộ lọc hiện tại.</p>';const card3Html = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="3" data-flow-id="chonten-alternatives">
        <h3 class="doso-section-title">3. Phương Án Dự Phòng (${Math.min(4,alts.length)} Tên Xếp Hạng Tiếp Theo)</h3>
        ${altsHtml}
      </section>
    `;rightCol.innerHTML = `${card0Html}${card1Html}${card2Html}${card3Html}`;rightCol.querySelectorAll('.chonten-preview-name-btn[data-preview-name]').forEach(function(btn){btn.addEventListener('click',function(){previewBoardName = String(this.getAttribute('data-preview-name') || '').trim();if(lastOpts){currentR = computeBoardData(lastOpts);paintBoardOnly();}});});const isAclPreview = Boolean((res && res._preview && res._preview.isPreview) || isPreviewSession());if(isAclPreview){const authSess = getAuthLockSession();const freePct = (res && res._preview && Number.isFinite(Number(res._preview.freePercent)))
? Math.round(Number(res._preview.freePercent))
: (Number(authSess && (authSess.effectivePercent??authSess.freePercent)) || 0);const units = rightCol.querySelectorAll(':scope > .doso-flow-unit');const lastUnit = units.length ? units[units.length-1] : null;if(lastUnit)lastUnit.classList.add('vqv-preview-fade');if(global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner === 'function'){global.VQV_AUTH_LOCK.renderPreviewLockBanner(rightCol,{position: 'beforeend',freePercent: freePct,onUnlocked: function(){submitSuggest(false);}});}}else{removePreviewLockBanner();}
scheduleOverflowRebalance();}
async function submitSuggest(fromUser){if(!isSessionUnlocked())return;const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(!rightCol || !overflowEl)return;const opts = readFormOpts();lastOpts = opts;previewBoardName = '';if(fromUser)saveProfileFromForm(opts);currentR = computeBoardData(opts);if(currentR){const menhCell = Array.isArray(currentR.cells) ? currentR.cells.find(c=>c && c.menh) : null;selectedCell = menhCell ? menhCell.idx : 0;ensureBoardShell();paintBoardOnly();}
reqSeq+=1;const seq = reqSeq;if(abortCtrl){try{abortCtrl.abort();}catch(e){}}
const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;abortCtrl = ctrl;removePreviewLockBanner();overflowEl.innerHTML = '';overflowEl.hidden = true;rightCol.setAttribute('aria-busy','true');rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;font-weight:700;">⏳ Đang chọn tên hợp lá số Bửu Đình &amp; Bát Tự Ngũ Hành...</p></div>';try{const resp = await fetch('/api/chon-ten-cho-con',{method: 'POST',credentials: 'same-origin',headers: {'Content-Type': 'application/json'},body: JSON.stringify({familyName: opts.familyName,middleHint: opts.middleHint,avoidNames: opts.avoidNames,name: opts.name,gender: opts.gender,isLunar: opts.isLunar,d: opts.d,m: opts.m,y: opts.y,leap: opts.leap,hour: opts.hour,min: opts.min,bang: opts.bang,viewYear: opts.viewYear,kvlMode: opts.kvlMode}),signal: ctrl ? ctrl.signal : undefined});if(seq !== reqSeq || !isSessionUnlocked())return;const data = await resp.json().catch(()=>({}));if(resp.status === 401){if(global.VQV_AUTH_LOCK)global.VQV_AUTH_LOCK.handleUnauthorized(data);return;}
if(!resp.ok || !data || (!data.bestName && !data.chartSummary)){rightCol.innerHTML = `<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">${esc((data && data.message) || 'Không thể gợi ý tên cho con. Vui lòng kiểm tra dữ liệu nhập.')}</p></div>`;return;}
lastResult = data;currentR = computeBoardData(opts);if(currentR){ensureBoardShell();paintBoardOnly();}
renderReportUI();}catch(err){if(err && err.name === 'AbortError')return;if(seq !== reqSeq || !isSessionUnlocked())return;rightCol.innerHTML = '<div class="doso-section-card"><p class="doso-pass-error" style="margin:0;">Lỗi kết nối máy chủ gợi ý tên. Vui lòng thử lại.</p></div>';}finally{if(seq === reqSeq)rightCol.removeAttribute('aria-busy');}}
function clearWorkspace(){reqSeq+=1;if(abortCtrl){try{abortCtrl.abort();}catch(e){}abortCtrl = null;}
currentR = null;lastResult = null;previewBoardName = '';removePreviewLockBanner();const boardRoot = byId('doso-board-root');const rightCol = byId('doso-report-right');const overflowEl = byId('doso-report-overflow');if(boardRoot)boardRoot.innerHTML = '';if(rightCol)rightCol.innerHTML = '';if(overflowEl){overflowEl.innerHTML = '';overflowEl.hidden = true;}}
function initPage(){syncFormFromProfile();const formEl = byId('doso-form');if(formEl && global.VQV && typeof global.VQV.attachSampleHintForm === 'function'){try{global.VQV.attachSampleHintForm({form: formEl,fields: {'chonten-family': 'Nguyễn','doso-name': 'Bé','doso-view-year': '2026','doso-d': '5','doso-m': '8','doso-y': '2026','doso-ld': '23','doso-lm': '6','doso-ly': '2026'},selects: ['doso-hour','doso-min','doso-ltime'],selectDefaults: {'doso-hour': '11','doso-min': '0','doso-ltime': '11'}});}catch(e){}}
const sBtn = byId('doso-cal-solar');const lBtn = byId('doso-cal-lunar');if(sBtn){sBtn.addEventListener('click',function(){if(calMode !== 'solar'){const ld = toFiniteInt(readFieldOrSample(byId('doso-ld'),23));const lm = toFiniteInt(readFieldOrSample(byId('doso-lm'),6));const ly = toFiniteInt(readFieldOrSample(byId('doso-ly'),2026));const lt = toFiniteInt(readFieldOrSample(byId('doso-ltime'),11))??11;const leap = Boolean(byId('doso-leap')?.checked);if(ld && lm && ly){const calcS = convertLunarToSolarCoords(ld,lm,ly,leap,lt);if(calcS){if(byId('doso-d'))byId('doso-d').value = String(calcS.d);if(byId('doso-m'))byId('doso-m').value = String(calcS.m);if(byId('doso-y'))byId('doso-y').value = String(calcS.y);}}
setCalendarMode('solar');}});}
if(lBtn){lBtn.addEventListener('click',function(){if(calMode !== 'lunar'){const sd = toFiniteInt(readFieldOrSample(byId('doso-d'),5));const sm = toFiniteInt(readFieldOrSample(byId('doso-m'),8));const sy = toFiniteInt(readFieldOrSample(byId('doso-y'),2026));const hh = toFiniteInt(readFieldOrSample(byId('doso-hour'),11))??11;if(sd && sm && sy){const calcL = convertSolarToLunarCoords(sd,sm,sy,hh);if(calcL){if(byId('doso-ld'))byId('doso-ld').value = String(calcL.d);if(byId('doso-lm'))byId('doso-lm').value = String(calcL.m);if(byId('doso-ly'))byId('doso-ly').value = String(calcL.y);if(byId('doso-leap'))byId('doso-leap').checked = Boolean(calcL.leap);if(byId('doso-ltime'))byId('doso-ltime').value = String(hourToLtimeValue(hh));}}
setCalendarMode('lunar');}});}
const bangSel = byId('doso-bang-th');if(bangSel){bangSel.addEventListener('change',function(){if(isHydratingProfile)return;if(isSessionUnlocked())submitSuggest(true);});}
if(formEl){formEl.addEventListener('submit',function(e){e.preventDefault();if(isSessionUnlocked())submitSuggest(true);});}
global.addEventListener('storage',function(e){if(e && e.key && e.key !== 'vqv_tuvi_profile' && e.key !== 'vqv_active_chart' && e.key !== 'vqv_chart_cache')return;syncFormFromProfile();if(isSessionUnlocked())submitSuggest(false);});const leftColEl = byId('doso-left-col');if(leftColEl && typeof ResizeObserver === 'function'){try{const obs = new ResizeObserver(function(){const hNow = Math.round(leftColEl.getBoundingClientRect().height);if(Math.abs(hNow-lastObservedLeftH)>=4){scheduleOverflowRebalance();}});obs.observe(leftColEl);}catch(e){}}
global.addEventListener('resize',function(){clearTimeout(resizeTimer);resizeTimer = setTimeout(function(){const vp = byId('tv-viewport');if(vp && vp.clientWidth !== lastFitW){fitMobileViewport();}else{scheduleOverflowRebalance();}},120);});if(global.VQV_AUTH_LOCK){global.VQV_AUTH_LOCK.init({pageKey: 'chon-ten-cho-con',lockCardId: 'doso-lock-card',lockFormId: 'doso-lock-form',passInputId: 'doso-pass-input',passToggleId: 'doso-pass-toggle',unlockBtnId: 'doso-unlock-btn',errorBoxId: 'doso-pass-error',workspaceId: 'doso-workspace',lockBtnId: 'doso-lock-btn',l2MountId: 'doso-l2-mount',statusBarId: 'doso-auth-status',onPreview: function(){syncFormFromProfile();submitSuggest(false);},onUnlock: function(){removePreviewLockBanner();syncFormFromProfile();submitSuggest(false);},onLock: function(){clearWorkspace();}});}}
if(document.readyState === 'loading'){document.addEventListener('DOMContentLoaded',initPage);}else{initPage();}
document.addEventListener('vqv:doso-board-ready',function(){if(currentR && isSessionUnlocked()){ensureBoardShell();paintBoardOnly();}});})(typeof window !== 'undefined' ? window : globalThis);
