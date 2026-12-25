(function(global){'use strict';const PILLAR_META = [{key: 'tho',icon: '⏳',label: 'Tuổi Thọ & Sinh Lực',pct: '16%'},{key: 'taiChinh',icon: '💰',label: 'Tài Chính & Bất Động Sản',pct: '13%'},{key: 'benhTat',icon: '🩺',label: 'Sức Khỏe & Bệnh Tật',pct: '12%'},{key: 'daoDuc',icon: '⚖️',label: 'Đạo Đức & Pháp Luật',pct: '12%'},{key: 'honNhan',icon: '💞',label: 'Hôn Nhân & Gia Đạo',pct: '11%'},{key: 'conCai',icon: '👶',label: 'Con Cái & Hậu Duệ',pct: '9%'},{key: 'anNhan',icon: '🌿',label: 'An Nhàn vs Bôn Ba',pct: '9%'},{key: 'gioiTinh',icon: '🧬',label: 'Bản Dạng & Khuynh Hướng Giới',pct: '6%'},{key: 'phucDuc',icon: '🪷',label: 'Phúc Đức & Bình An Nội Tâm',pct: '6%'},{key: 'moiTruong',icon: '🤝',label: 'Môi Trường & Quý Nhân',pct: '6%'}];const VALID_LTIME_VALUES = [0,1,3,5,7,9,11,13,15,17,19,21,23];const DEFAULT_COMPARE_SLOTS = [{name: 'Lá số 1',gender: 1,isLunar: false,d: 5,m: 8,y: 1968,hour: 23,min: 35,leap: false,bang: 'luong',viewYear: 2026},{name: 'Lá số 2',gender: 1,isLunar: false,d: 13,m: 3,y: 1995,hour: 19,min: 0,leap: false,bang: 'luong',viewYear: 2026},{name: 'Lá số 3',gender: 1,isLunar: false,d: 7,m: 1,y: 1986,hour: 16,min: 0,leap: false,bang: 'luong',viewYear: 2026}];let activeMode = 'single';let calMode = 'solar';let currentView = 'all_visual';let selectedCell = 0;let showLuuState = false;let kvlModeState = false;let currentR = null;let lastSingleOpts = null;let lastSingleResult = null;let lastCompareSlots = null;let lastCompareResult = null;let activeCompareIdx = 0;let isHydratingProfile = false;let hasUserEditedForm = false;let lastHydratedUpdatedAt = 0;let formAutoSaveTimer = null;let reqSeq = 0;let abortCtrl = null;let fitTimer = null;let resizeTimer = null;let lastFitW = 0;let isRebalancing = false;let overflowRafId = 0;let lastObservedLeftH = 0;let hasCompareHandoff = false;function esc(s){return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function pad2(n){return String(n).padStart(2,'0');}
function toFiniteInt(val){if(val === null || val === undefined || val === '' || typeof val === 'boolean')return null;const n = typeof val === 'number' ? val : Number(String(val).trim());return Number.isFinite(n) ? Math.trunc(n) : null;}
function firstFiniteInt(arr){for(let i = 0;i<arr.length;i++){const p = toFiniteInt(arr[i]);if(p !== null)return p;}
return null;}
function safeNum(v,fb){return(typeof v === 'number' && Number.isFinite(v)) ? Math.round(v) : (fb !== undefined ? fb : 0);}
function isPlaceholderSubjectName(raw){if(typeof raw !== 'string')return true;const s = raw.trim();if(!s)return true;return /^(đương số|người xem|bạn|nguyễn văn a|nhật vượng)$/i.test(s);}
function hourToLtimeValue(hh){const h = Number.isFinite(hh) ? Math.max(0,Math.min(23,Math.trunc(hh))) : 23;if(h === 0)return 0;if(h === 23)return 23;return Math.floor((h+1)/2)*2-1;}
function parseLegacyChiHour(raw){if(typeof raw !== 'string')return null;const s = raw.trim().toLowerCase();if(!s)return null;if(s.includes('dạ tý') || s.includes('vãn tý'))return 23;if(s === 'tý' || s.includes('tảo tý') || s.includes('tý sớm'))return 0;const pairs = [['sửu',1],['dần',3],['mão',5],['thìn',7],['tỵ',9],['tị',9],['ngọ',11],['mùi',13],['thân',15],['dậu',17],['tuất',19],['hợi',21]];for(let i = 0;i<pairs.length;i++){if(s === pairs[i][0] || s.startsWith(pairs[i][0]+' '))return pairs[i][1];}
return null;}
function convertSolarToLunarCoords(sd,sm,sy,hh){const UI = global.DoSoBoardUI || global.TV_CORE;if(!UI || typeof UI.solar2lunar !== 'function')return null;try{let L;if(hh === 23){const nextDt = new Date(sy,sm-1,sd+1);L = UI.solar2lunar(nextDt.getDate(),nextDt.getMonth()+1,nextDt.getFullYear());}else{L = UI.solar2lunar(sd,sm,sy);}
if(L && Number.isFinite(L.d) && Number.isFinite(L.m) && Number.isFinite(L.y)){return{d: L.d,m: L.m,y: L.y,leap: Boolean(L.leap)};}}catch(e){}
return null;}
function convertLunarToSolarCoords(ld,lm,ly,leap,hh){const UI = global.DoSoBoardUI || global.TV_CORE;if(!UI || typeof UI.lunar2solar !== 'function')return null;try{let S = UI.lunar2solar(ld,lm,ly,leap ? 1 : 0);if(S && Number.isFinite(S.d) && Number.isFinite(S.m) && Number.isFinite(S.y)){if(hh === 23){const prevDt = new Date(S.y,S.m-1,S.d-1);S = {d: prevDt.getDate(),m: prevDt.getMonth()+1,y: prevDt.getFullYear()};}
return{d: S.d,m: S.m,y: S.y};}}catch(e){}
return null;}
function readFieldOrSample(el,fallback){if(!el)return fallback !== undefined ? String(fallback) : '';const v = String(el.value != null ? el.value : '').trim();if(v)return v;const smp = el.dataset && el.dataset.vqvSample ? String(el.dataset.vqvSample).trim() : '';if(smp)return smp;const ph = el.getAttribute ? String(el.getAttribute('placeholder') || el.placeholder || '').trim() : String(el.placeholder || '').trim();if(ph)return ph;return fallback !== undefined ? String(fallback) : '';}
function setSampleHintInput(el,defaultSample,realValue,useSampleHint){if(!el)return;const smp = String(defaultSample != null ? defaultSample : '');if(el.dataset)el.dataset.vqvSample = smp;el.placeholder = smp;el.value = useSampleHint ? '' : (realValue != null ? String(realValue) : '');}
function setTimeSelectDflt(isSampleDflt){['doso-hour','doso-min','doso-ltime'].forEach(id=>{const el = document.getElementById(id);if(el)el.classList.toggle('vqv-sample-dflt',Boolean(isSampleDflt));});}
function getAuthLockSession(){if(global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getSession === 'function'){return global.VQV_AUTH_LOCK.getSession() || {};}
return{};}
function isAclPreviewSession(){const sess = getAuthLockSession();const isFull = (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.isFullAccess === 'function')
? Boolean(global.VQV_AUTH_LOCK.isFullAccess())
: Boolean(sess && sess.authenticated);return Boolean(!isFull && sess && sess.previewAllowed);}
function isSessionUnlocked(){const sess = getAuthLockSession();return Boolean(sess && (sess.authenticated || sess.previewAllowed));}
function removePreviewLockBanner(){document.querySelectorAll('#vqv-preview-lock-banner, [data-vqv-preview-banner="1"]').forEach(el=>{if(el && el.parentNode)el.parentNode.removeChild(el);});document.querySelectorAll('.vqv-preview-fade').forEach(el=>el.classList.remove('vqv-preview-fade'));}
function syncPreviewBannerPlacement(){const banner = document.getElementById('vqv-preview-lock-banner');const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!banner || !rightCol || !overflowEl)return;const target = (!overflowEl.hidden && overflowEl.childElementCount>0) ? overflowEl : rightCol;if(banner.parentNode !== target || target.lastElementChild !== banner){target.appendChild(banner);}}
function mountPreviewLockBannerIfNeeded(resObj,containerEl,onUnlockedCb){const isPreview = Boolean((resObj && resObj._preview && resObj._preview.isPreview) || isAclPreviewSession());if(!isPreview || !containerEl){removePreviewLockBanner();return;}
const units = containerEl.querySelectorAll('.doso-flow-unit');const overflowEl = document.getElementById('doso-report-overflow');const ovUnits = overflowEl && !overflowEl.hidden ? overflowEl.querySelectorAll('.doso-flow-unit') : [];const lastUnit = ovUnits.length ? ovUnits[ovUnits.length-1] : (units.length ? units[units.length-1] : null);if(lastUnit)lastUnit.classList.add('vqv-preview-fade');const sess = getAuthLockSession();const freePct = (resObj && resObj._preview && Number.isFinite(Number(resObj._preview.freePercent)))
? Math.round(Number(resObj._preview.freePercent))
: (Number(sess && (sess.effectivePercent !== null && sess.effectivePercent !== undefined ? sess.effectivePercent : sess.freePercent)) || 0);const bannerApi = (global.VQV_SHARED && typeof global.VQV_SHARED.renderPreviewLockBanner === 'function')
? global.VQV_SHARED
: ((global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner === 'function')
? global.VQV_AUTH_LOCK
: null);if(bannerApi){const mountTarget = (overflowEl && !overflowEl.hidden && overflowEl.childElementCount>0) ? overflowEl : containerEl;const bannerEl = bannerApi.renderPreviewLockBanner(mountTarget,{position: 'beforeend',freePercent: freePct,effectivePercent: freePct,pagePath: '/do-so-tot-xau',onUnlocked: function(){if(typeof onUnlockedCb === 'function')onUnlockedCb();}});if(bannerEl && global.VQV_SHARED && typeof global.VQV_SHARED.bindPreviewLockBanner === 'function'){global.VQV_SHARED.bindPreviewLockBanner(bannerEl,{pagePath: '/do-so-tot-xau',onUnlocked: function(){if(typeof onUnlockedCb === 'function')onUnlockedCb();}});}}}
function normalizeUnifiedCandidate(rawInput,sourceKey,priority){if(!rawInput || typeof rawInput !== 'object')return null;let raw = rawInput;if(rawInput.payload && typeof rawInput.payload === 'object'){raw = Object.assign({},rawInput,rawInput.payload);}
const isLunar = Boolean(raw.calMode === 'lunar' || raw.cal === 'lunar' || raw.isLunar === true);let leap = Boolean((raw.lunar && raw.lunar.leap) || raw.leap || raw.lunarLeap || raw.isLeap);let ld = firstFiniteInt([raw.lunar && raw.lunar.d,raw.ld,raw.lunarDay]);let lm = firstFiniteInt([raw.lunar && raw.lunar.m,raw.lm,raw.lunarMonth]);let ly = firstFiniteInt([raw.lunar && raw.lunar.y,raw.ly,raw.lunarYear]);let sd = null;let sm = null;let sy = null;if(isLunar && ld === null && lm === null && ly === null && !raw.solar){ld = firstFiniteInt([raw.d,raw.day]);lm = firstFiniteInt([raw.m,raw.month]);ly = firstFiniteInt([raw.y,raw.year]);}else{sd = firstFiniteInt([raw.solar && raw.solar.d,raw.d,raw.day,raw.birthDay]);sm = firstFiniteInt([raw.solar && raw.solar.m,raw.m,raw.month,raw.birthMonth]);sy = firstFiniteInt([raw.solar && raw.solar.y,raw.y,raw.year,raw.birthYear]);if((sd === null || sm === null || sy === null) && typeof raw.solarDate === 'string'){const dm = raw.solarDate.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(dm){sy = parseInt(dm[1],10);sm = parseInt(dm[2],10);sd = parseInt(dm[3],10);}}}
const hasValidSolar = (sd !== null && sd>=1 && sd<=31 && sm !== null && sm>=1 && sm<=12 && sy !== null && sy>=1800 && sy<=2200);const hasValidLunar = (ld !== null && ld>=1 && ld<=30 && lm !== null && lm>=1 && lm<=12 && ly !== null && ly>=1800 && ly<=2200);if(!hasValidSolar && !hasValidLunar)return null;let hNum = firstFiniteInt([raw.solar && raw.solar.timeH,raw.timeH,raw.hour,raw.gio]);let mNum = firstFiniteInt([raw.solar && raw.solar.timeM,raw.timeM,raw.min,raw.minute]);const tRaw = (raw.solar && raw.solar.time !== undefined) ? raw.solar.time
: (raw.time !== undefined ? raw.time : raw.timeStr);if(typeof tRaw === 'string' && tRaw.trim()){const tm = tRaw.trim().match(/^(\d{1,2})\s*:\s*(\d{1,2})/);if(tm){if(hNum === null)hNum = parseInt(tm[1],10);if(mNum === null)mNum = parseInt(tm[2],10);}else if(hNum === null){const directH = toFiniteInt(tRaw);if(directH !== null && directH>=0 && directH<=23)hNum = directH;else{const chiH = parseLegacyChiHour(tRaw);if(chiH !== null)hNum = chiH;}}}
const rawLtime = firstFiniteInt([raw.lunar && raw.lunar.ltime,raw.ltime]);if(isLunar && hNum === null && rawLtime !== null){hNum = rawLtime;if(mNum === null)mNum = 0;}
const hh = hNum !== null ? Math.max(0,Math.min(23,hNum)) : 23;const mm = mNum !== null ? Math.max(0,Math.min(59,mNum)) : (hNum !== null ? 0 : 35);let ltime = hourToLtimeValue(hh);if(isLunar && rawLtime !== null){ltime = VALID_LTIME_VALUES.includes(rawLtime) ? rawLtime : hourToLtimeValue(rawLtime);}
if(hasValidSolar && !hasValidLunar){const calcL = convertSolarToLunarCoords(sd,sm,sy,hh);if(calcL){ld = calcL.d;lm = calcL.m;ly = calcL.y;leap = calcL.leap;}}else if(hasValidLunar && !hasValidSolar){const calcS = convertLunarToSolarCoords(ld,lm,ly,leap,isLunar ? ltime : hh);if(calcS){sd = calcS.d;sm = calcS.m;sy = calcS.y;}}
let gender = 1;if(raw.gender !== undefined && raw.gender !== null && raw.gender !== ''){const gLow = String(raw.gender).trim().toLowerCase();gender = (raw.gender === 0 || gLow === '0' || gLow === 'nu' || gLow === 'nữ' || gLow === 'female') ? 0 : 1;}
const rawName = typeof raw.name === 'string' ? raw.name.trim() : '';const displayName = isPlaceholderSubjectName(rawName) ? '' : rawName;const vy = firstFiniteInt([raw.viewYear,raw.nx,raw.namXem]);const viewYear = (vy !== null && vy>=1800 && vy<=2200) ? vy : 2026;const rawBang = raw.dosoBang || raw.bangTH || raw.bang;const bang = (rawBang === 'luong' || rawBang === 'pho') ? rawBang : null;const kvlMode = raw.kvlMode !== undefined ? Boolean(raw.kvlMode) : (raw.kvl !== undefined ? Boolean(raw.kvl) : null);const rawTs = (typeof rawInput.updatedAt === 'number' && Number.isFinite(rawInput.updatedAt))
? rawInput.updatedAt
: (toFiniteInt(raw.updatedAt) || 0);const matchesDefault = Boolean(displayName === '' && !isLunar && gender === 1 && viewYear === 2026 && sd === 5 && sm === 8 && sy === 1968 && hh === 23 && mm === 35);const isUserSubmitted = (raw.isUserSubmitted !== undefined) ? Boolean(raw.isUserSubmitted) : !matchesDefault;return{sourceKey,priority,updatedAt: rawTs,isUserSubmitted,isUnsubmittedDefault: !isUserSubmitted,displayName,name: displayName || 'Bạn',gender,isLunar,sd,sm,sy,hh,mm,ld,lm,ly,leap,ltime,viewYear,bang,kvlMode};}
function pickLatestUnifiedProfile(){const candidates = [];const pushFrom = (st,key,priority)=>{try{if(!st)return;const raw = st.getItem(key);if(!raw)return;const norm = normalizeUnifiedCandidate(JSON.parse(raw),key,priority);if(norm)candidates.push(norm);}catch(e){}};const ss = global.sessionStorage || null;const ls = global.localStorage || null;pushFrom(ss,'vqv_doso_quick_handoff',5);pushFrom(ss,'vqv_quick_handoff',4);pushFrom(ls,'vqv_active_chart',3);pushFrom(ls,'vqv_chart_cache',2);pushFrom(ls,'vqv_tuvi_profile',1);if(!candidates.length)return null;candidates.sort((a,b)=>{if(a.isUnsubmittedDefault !== b.isUnsubmittedDefault)return a.isUnsubmittedDefault ? 1 : -1;if(b.updatedAt !== a.updatedAt)return b.updatedAt-a.updatedAt;return b.priority-a.priority;});return candidates[0];}
function saveUnifiedProfileFromDoSo(opts,chartR,saveMeta){if(!opts || typeof opts !== 'object')return;try{const ls = global.localStorage || null;if(!ls)return;const markSubmitted = (saveMeta && saveMeta.isUserSubmitted !== undefined)
? Boolean(saveMeta.isUserSubmitted)
: (!isSampleFormState() || Boolean(hasUserEditedForm));const hh = Number.isFinite(opts.hour) ? Math.max(0,Math.min(23,Math.trunc(opts.hour))) : 0;const mm = Number.isFinite(opts.min) ? Math.max(0,Math.min(59,Math.trunc(opts.min))) : 0;const timeStr = pad2(hh)+':'+pad2(mm);const ltimeVal = hourToLtimeValue(hh);const isLunar = Boolean(opts.isLunar);let solarCoords = null;let lunarCoords = null;if(chartR && chartR.solar && chartR.lunar){solarCoords = {d: Number(chartR.solar.d) || opts.d,m: Number(chartR.solar.m) || opts.m,y: Number(chartR.solar.y) || opts.y};lunarCoords = {d: Number(chartR.lunar.d) || opts.d,m: Number(chartR.lunar.m) || opts.m,y: Number(chartR.lunar.y) || opts.y,leap: Boolean(chartR.lunar.leap)};}else if(isLunar){lunarCoords = {d: opts.d,m: opts.m,y: opts.y,leap: Boolean(opts.leap)};solarCoords = convertLunarToSolarCoords(opts.d,opts.m,opts.y,opts.leap,hh) || {d: opts.d,m: opts.m,y: opts.y};}else{solarCoords = {d: opts.d,m: opts.m,y: opts.y};lunarCoords = convertSolarToLunarCoords(opts.d,opts.m,opts.y,hh) || {d: 13,m: 7,y: opts.y,leap: false};}
const nowTs = Date.now();lastHydratedUpdatedAt = nowTs;const cleanName = isPlaceholderSubjectName(opts.name) ? '' : String(opts.name).trim();let prevActive = {};try{prevActive = JSON.parse(ls.getItem('vqv_active_chart') || '{}') || {};}catch(e){prevActive = {};}
let prevProf = {};try{prevProf = JSON.parse(ls.getItem('vqv_tuvi_profile') || '{}') || {};}catch(e){prevProf = {};}
const sharedFields = {name: cleanName,gender: opts.gender,isLunar,calMode: isLunar ? 'lunar' : 'solar',d: solarCoords.d,m: solarCoords.m,y: solarCoords.y,hour: hh,min: mm,timeStr,ld: lunarCoords.d,lm: lunarCoords.m,ly: lunarCoords.y,leap: Boolean(lunarCoords.leap),ltime: ltimeVal,viewYear: opts.viewYear,bang: opts.bang,kvlMode: Boolean(opts.kvlMode),isUserSubmitted: markSubmitted,updatedAt: nowTs};ls.setItem('vqv_active_chart',JSON.stringify(Object.assign({},prevActive,sharedFields,{dosoBang: opts.bang,solar: {d: solarCoords.d,m: solarCoords.m,y: solarCoords.y,timeH: hh,timeM: mm,time: timeStr},lunar: {d: lunarCoords.d,m: lunarCoords.m,y: lunarCoords.y,leap: Boolean(lunarCoords.leap),ltime: ltimeVal}})));ls.setItem('vqv_tuvi_profile',JSON.stringify(Object.assign({},prevProf,sharedFields,{time: timeStr,timeH: hh,timeM: mm})));ls.setItem('vqv_chart_cache',JSON.stringify(sharedFields));hasUserEditedForm = false;}catch(e){}}
function populateTimeSelects(){const hEl = document.getElementById('doso-hour');const mEl = document.getElementById('doso-min');if(hEl && !hEl.options.length){for(let i = 0;i<24;i++)hEl.add(new Option(pad2(i),String(i)));hEl.value = '23';hEl.classList.add('vqv-sample-dflt');}
if(mEl && !mEl.options.length){for(let i = 0;i<60;i++)mEl.add(new Option(pad2(i),String(i)));mEl.value = '35';mEl.classList.add('vqv-sample-dflt');}}
function setCalendarMode(mode){calMode = mode === 'lunar' ? 'lunar' : 'solar';const sBtn = document.getElementById('doso-cal-solar');const lBtn = document.getElementById('doso-cal-lunar');const sPanel = document.getElementById('doso-solar-panel');const lPanel = document.getElementById('doso-lunar-panel');if(sBtn)sBtn.classList.toggle('is-active',calMode === 'solar');if(lBtn)lBtn.classList.toggle('is-active',calMode === 'lunar');if(sPanel)sPanel.classList.toggle('is-hidden',calMode !== 'solar');if(lPanel)lPanel.classList.toggle('is-hidden',calMode !== 'lunar');}
function isSampleFormState(){const ids = ['doso-name','doso-view-year','doso-d','doso-m','doso-y','doso-ld','doso-lm','doso-ly'];for(let i = 0;i<ids.length;i++){const el = document.getElementById(ids[i]);if(el && String(el.value || '').trim() !== '')return false;}
const gEl = document.getElementById('doso-gender');const hEl = document.getElementById('doso-hour');const mEl = document.getElementById('doso-min');const ltEl = document.getElementById('doso-ltime');const leapEl = document.getElementById('doso-leap');if(gEl && gEl.value !== '1')return false;if(hEl && hEl.value !== '23')return false;if(mEl && mEl.value !== '35')return false;if(ltEl && ltEl.value !== '23')return false;if(leapEl && leapEl.checked)return false;return true;}
function wireSampleHintForm(formEl){if(!formEl || (formEl.dataset && formEl.dataset.vqvSampleWired === '1'))return;if(formEl.dataset)formEl.dataset.vqvSampleWired = '1';const sampleIds = new Set(['doso-name','doso-view-year','doso-d','doso-m','doso-y','doso-ld','doso-lm','doso-ly']);const selectIds = new Set(['doso-hour','doso-min','doso-ltime']);formEl.addEventListener('focusin',function(e){const t = e && e.target;if(!t || t.tagName !== 'INPUT' || !sampleIds.has(t.id))return;if(String(t.value || '') === ''){if(t.dataset && !t.dataset.vqvSample && t.placeholder)t.dataset.vqvSample = t.placeholder;t.placeholder = '';}});formEl.addEventListener('focusout',function(e){const t = e && e.target;if(!t || t.tagName !== 'INPUT' || !sampleIds.has(t.id))return;if(String(t.value || '').trim() === ''){t.value = '';t.placeholder = (t.dataset && t.dataset.vqvSample) ? t.dataset.vqvSample : '';}});formEl.addEventListener('change',function(e){const t = e && e.target;if(!t || isHydratingProfile)return;if(selectIds.has(t.id))t.classList.remove('vqv-sample-dflt');});if(global.VQV && typeof global.VQV.attachSampleHintForm === 'function'){try{global.VQV.attachSampleHintForm({form: formEl,fields: {'doso-name': 'Bạn','doso-view-year': '2026','doso-d': '5','doso-m': '8','doso-y': '1968','doso-ld': '13','doso-lm': '7','doso-ly': '1968'},selects: ['doso-hour','doso-min','doso-ltime'],selectDefaults: {'doso-hour': '23','doso-min': '35','doso-ltime': '23'}});}catch(e){}}}
function syncFormFromProfile(){isHydratingProfile = true;try{populateTimeSelects();const src = pickLatestUnifiedProfile();const nameEl = document.getElementById('doso-name');const genderEl = document.getElementById('doso-gender');const vYearEl = document.getElementById('doso-view-year');const bangEl = document.getElementById('doso-bang-th');const dEl = document.getElementById('doso-d');const mEl = document.getElementById('doso-m');const yEl = document.getElementById('doso-y');const hEl = document.getElementById('doso-hour');const minEl = document.getElementById('doso-min');const ldEl = document.getElementById('doso-ld');const lmEl = document.getElementById('doso-lm');const lyEl = document.getElementById('doso-ly');const leapEl = document.getElementById('doso-leap');const ltEl = document.getElementById('doso-ltime');if(!src || src.isUnsubmittedDefault){lastHydratedUpdatedAt = src ? (src.updatedAt || 0) : 0;setSampleHintInput(nameEl,'Bạn','',true);setSampleHintInput(vYearEl,'2026','',true);setSampleHintInput(dEl,'5','',true);setSampleHintInput(mEl,'8','',true);setSampleHintInput(yEl,'1968','',true);setSampleHintInput(ldEl,'13','',true);setSampleHintInput(lmEl,'7','',true);setSampleHintInput(lyEl,'1968','',true);if(genderEl)genderEl.value = (src && src.gender === 0) ? '0' : '1';if(bangEl)bangEl.value = (src && src.bang === 'pho') ? 'pho' : 'luong';if(src && src.kvlMode !== null)kvlModeState = Boolean(src.kvlMode);if(hEl)hEl.value = (src && Number.isFinite(src.hh)) ? String(src.hh) : '23';if(minEl)minEl.value = (src && Number.isFinite(src.mm)) ? String(src.mm) : '35';if(leapEl)leapEl.checked = Boolean(src && src.leap);if(ltEl)ltEl.value = (src && Number.isFinite(src.ltime)) ? String(src.ltime) : '23';setTimeSelectDflt(true);setCalendarMode((src && src.isLunar) ? 'lunar' : 'solar');hasUserEditedForm = false;return;}
lastHydratedUpdatedAt = src.updatedAt || 0;setSampleHintInput(nameEl,'Bạn',src.displayName,false);if(genderEl)genderEl.value = src.gender === 0 ? '0' : '1';setSampleHintInput(vYearEl,'2026',src.viewYear || 2026,false);if(bangEl)bangEl.value = src.bang === 'pho' ? 'pho' : 'luong';if(src.kvlMode !== null)kvlModeState = Boolean(src.kvlMode);setSampleHintInput(dEl,'5',src.sd !== null ? src.sd : '',src.sd === null);setSampleHintInput(mEl,'8',src.sm !== null ? src.sm : '',src.sm === null);setSampleHintInput(yEl,'1968',src.sy !== null ? src.sy : '',src.sy === null);if(hEl && Number.isFinite(src.hh))hEl.value = String(src.hh);if(minEl && Number.isFinite(src.mm))minEl.value = String(src.mm);setSampleHintInput(ldEl,'13',src.ld !== null ? src.ld : '',src.ld === null);setSampleHintInput(lmEl,'7',src.lm !== null ? src.lm : '',src.lm === null);setSampleHintInput(lyEl,'1968',src.ly !== null ? src.ly : '',src.ly === null);if(leapEl)leapEl.checked = Boolean(src.leap);if(ltEl && Number.isFinite(src.ltime)){ltEl.value = String(VALID_LTIME_VALUES.includes(src.ltime) ? src.ltime : hourToLtimeValue(src.ltime));}
setTimeSelectDflt(false);setCalendarMode(src.isLunar ? 'lunar' : 'solar');}finally{isHydratingProfile = false;}}
function readFormOpts(){populateTimeSelects();const nameRaw = String(document.getElementById('doso-name')?.value || '').trim();const gender = toFiniteInt(document.getElementById('doso-gender')?.value) === 0 ? 0 : 1;const rawVy = toFiniteInt(readFieldOrSample(document.getElementById('doso-view-year'),2026));const viewYear = (rawVy !== null && rawVy>=1800 && rawVy<=2200) ? rawVy : 2026;const bang = document.getElementById('doso-bang-th')?.value === 'pho' ? 'pho' : 'luong';if(calMode === 'lunar'){const rawLt = toFiniteInt(readFieldOrSample(document.getElementById('doso-ltime'),23));const ltime = rawLt !== null ? Math.max(0,Math.min(23,rawLt)) : 23;const rawLd = toFiniteInt(readFieldOrSample(document.getElementById('doso-ld'),13));const rawLm = toFiniteInt(readFieldOrSample(document.getElementById('doso-lm'),7));const rawLy = toFiniteInt(readFieldOrSample(document.getElementById('doso-ly'),1968));const d = (rawLd !== null && rawLd>=1 && rawLd<=30) ? rawLd : 13;const m = (rawLm !== null && rawLm>=1 && rawLm<=12) ? rawLm : 7;const y = (rawLy !== null && rawLy>=1800 && rawLy<=2200) ? rawLy : 1968;return{name: nameRaw || 'Bạn',gender,isLunar: true,d,m,y,day: d,month: m,year: y,leap: Boolean(document.getElementById('doso-leap')?.checked),hour: ltime,min: 0,timeStr: pad2(ltime)+':00',viewYear,bang,kvlMode: kvlModeState};}
const rawHh = toFiniteInt(readFieldOrSample(document.getElementById('doso-hour'),23));const rawMm = toFiniteInt(readFieldOrSample(document.getElementById('doso-min'),35));const hh = rawHh !== null ? Math.max(0,Math.min(23,rawHh)) : 23;const mm = rawMm !== null ? Math.max(0,Math.min(59,rawMm)) : 35;const rawSd = toFiniteInt(readFieldOrSample(document.getElementById('doso-d'),5));const rawSm = toFiniteInt(readFieldOrSample(document.getElementById('doso-m'),8));const rawSy = toFiniteInt(readFieldOrSample(document.getElementById('doso-y'),1968));const d = (rawSd !== null && rawSd>=1 && rawSd<=31) ? rawSd : 5;const m = (rawSm !== null && rawSm>=1 && rawSm<=12) ? rawSm : 8;const y = (rawSy !== null && rawSy>=1800 && rawSy<=2200) ? rawSy : 1968;return{name: nameRaw || 'Bạn',gender,isLunar: false,d,m,y,day: d,month: m,year: y,leap: false,hour: hh,min: mm,timeStr: pad2(hh)+':'+pad2(mm),viewYear,bang,kvlMode: kvlModeState};}
function computeClientChartR(opts){const core = global.TV_CORE;if(!core || typeof core.lapLaSo !== 'function')return null;try{const hh = Number.isFinite(opts.hour) ? opts.hour : 12;const mm = Number.isFinite(opts.min) ? opts.min : 0;const timeStr = opts.timeStr || (pad2(hh)+':'+pad2(mm));if(opts.isLunar){let S = core.lunar2solar(opts.d,opts.m,opts.y,opts.leap ? 1 : 0);if(hh === 23){const prevDt = new Date(S.y,S.m-1,S.d-1);S = {d: prevDt.getDate(),m: prevDt.getMonth()+1,y: prevDt.getFullYear()};}
return core.lapLaSo({name: opts.name || 'Bạn',d: S.d,m: S.m,y: S.y,lunar: {d: opts.d,m: opts.m,y: opts.y,leap: opts.leap ? 1 : 0},gio: hh,timeStr,gender: opts.gender === 0 ? 0 : 1,viewYear: opts.viewYear || 2026,bang: opts.bang === 'pho' ? 'pho' : 'luong',kvlMode: Boolean(opts.kvlMode)});}
let L;if(hh === 23){const nextDt = new Date(opts.y,opts.m-1,opts.d+1);L = core.solar2lunar(nextDt.getDate(),nextDt.getMonth()+1,nextDt.getFullYear());}else{L = core.solar2lunar(opts.d,opts.m,opts.y);}
return core.lapLaSo({name: opts.name || 'Bạn',d: opts.d,m: opts.m,y: opts.y,lunar: {d: L.d,m: L.m,y: L.y,leap: L.leap ? 1 : 0},gio: hh,timeStr,gender: opts.gender === 0 ? 0 : 1,viewYear: opts.viewYear || 2026,bang: opts.bang === 'pho' ? 'pho' : 'luong',kvlMode: Boolean(opts.kvlMode)});}catch(e){return null;}}
function rebalanceTotXauOverflow(options){if(global.VQV_DOSO_BOARD && typeof global.VQV_DOSO_BOARD.rebalanceOverflow === 'function'){try{global.VQV_DOSO_BOARD.rebalanceOverflow(Object.assign({twoCol: true},options || {}));const overflowEl = document.getElementById('doso-report-overflow');const rightCol = document.getElementById('doso-report-right');if(overflowEl && rightCol){const fullUnits = Array.from(rightCol.querySelectorAll(':scope > .doso-flow-unit--full'));if(fullUnits.length){fullUnits.forEach(u=>overflowEl.appendChild(u));overflowEl.hidden = false;}}
syncPreviewBannerPlacement();return;}catch(e){}}
if(isRebalancing)return;const leftCol = document.getElementById('doso-left-col');const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!leftCol || !rightCol || !overflowEl)return;overflowEl.classList.add('doso-overflow-wide','is-two-col');const units = Array.from(rightCol.querySelectorAll(':scope > .doso-flow-unit')).concat(Array.from(overflowEl.querySelectorAll(':scope > .doso-flow-unit')));if(!units.length){overflowEl.innerHTML = '';overflowEl.hidden = true;return;}
units.sort((a,b)=>(parseFloat(a.getAttribute('data-flow-order')) || 0)-(parseFloat(b.getAttribute('data-flow-order')) || 0));isRebalancing = true;try{units.forEach(u=>rightCol.appendChild(u));overflowEl.hidden = true;if(global.innerWidth<1024){lastObservedLeftH = 0;syncPreviewBannerPlacement();return;}
const leftH = leftCol.getBoundingClientRect().height;if(leftH<200)return;lastObservedLeftH = Math.round(leftH);const rightTop = rightCol.getBoundingClientRect().top;let splitIndex = units.length;for(let i = 1;i<units.length;i++){if(units[i].classList.contains('doso-flow-unit--full')){splitIndex = i;break;}
const prevBottom = units[i-1].getBoundingClientRect().bottom-rightTop;const curBottom = units[i].getBoundingClientRect().bottom-rightTop;if(curBottom<=leftH+115)continue;const underBefore = leftH-prevBottom;const overAfter = curBottom-leftH;if(underBefore>0 && overAfter<=150 && overAfter<underBefore)continue;splitIndex = i;break;}
if(splitIndex<units.length){for(let j = splitIndex;j<units.length;j++){overflowEl.appendChild(units[j]);}
overflowEl.hidden = false;}
syncPreviewBannerPlacement();}finally{isRebalancing = false;}}
function scheduleRebalanceOverflow(){if(typeof requestAnimationFrame !== 'function'){rebalanceTotXauOverflow({twoCol: true});return;}
if(overflowRafId)cancelAnimationFrame(overflowRafId);overflowRafId = requestAnimationFrame(function(){overflowRafId = 0;rebalanceTotXauOverflow({twoCol: true});});}
function fitMobileViewport(){const UI = global.DoSoBoardUI || global.TV_CORE;const viewport = document.getElementById('tv-viewport');const captureArea = document.getElementById('tv-capture-area');const board = document.getElementById('tv-board');if(!viewport || !captureArea || !board || !UI || !currentR)return;const BASE_WIDTH = 920;const availW = viewport.clientWidth;lastFitW = availW;if(availW>0 && availW<BASE_WIDTH){const scale = availW/BASE_WIDTH;captureArea.style.width = BASE_WIDTH+'px';captureArea.style.transform = `scale(${scale})`;viewport.style.height = Math.ceil(captureArea.offsetHeight*scale)+'px';}else{captureArea.style.width = '100%';captureArea.style.transform = 'none';viewport.style.height = 'auto';}
if(typeof UI.drawSvgOverlay === 'function'){UI.drawSvgOverlay(board,currentR,currentView,selectedCell);}
scheduleRebalanceOverflow();}
function paintBoardOnly(){const board = document.getElementById('tv-board');if(!board || !currentR)return;if(global.VQV_DOSO_BOARD && typeof global.VQV_DOSO_BOARD.render === 'function'){global.VQV_DOSO_BOARD.render(board,currentR,{viewMode: currentView,selCell: selectedCell,showLuu: showLuuState});}else{const UI = (currentView === 'buudinh' && global.TV_CORE)
? global.TV_CORE
: (global.DoSoBoardUI || global.TV_CORE);if(!UI || typeof UI.renderBoard !== 'function')return;board.innerHTML = UI.renderBoard(currentR,currentView,selectedCell,showLuuState);}
if(typeof requestAnimationFrame === 'function')requestAnimationFrame(fitMobileViewport);else setTimeout(fitMobileViewport,20);clearTimeout(fitTimer);fitTimer = setTimeout(fitMobileViewport,240);}
function ensureBoardShell(boardTitle){const boardRoot = document.getElementById('doso-board-root');if(!boardRoot)return;if(document.getElementById('tv-board')){const h3 = boardRoot.querySelector('.doso-board-head h3');if(h3 && boardTitle)h3.textContent = boardTitle;return;}
boardRoot.innerHTML = `
      <section id="doso-board-card" class="doso-board-card" aria-label="Lá Số Tử Vi 12 Cung">
        <div class="doso-board-head">
          <h3>${esc(boardTitle || '📜 Lá Số Tử Vi 12 Cung')}</h3>
          <span class="doso-board-subnote">Chọn kiểu hiển thị trường phái bên dưới</span>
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
              <button type="button" class="tv-chip${currentView === 'none' ? ' active' : ''}" data-v="none">Nam Phái</button>
              <button type="button" class="tv-chip${currentView === 'buudinh' ? ' active' : ''}" data-v="buudinh">Bửu Đình</button>
              <button type="button" class="tv-chip btn-all${currentView === 'all_visual' ? ' active' : ''}" data-v="all_visual">Lương Phái &amp; Nam Phái</button>
              <button type="button" class="tv-chip btn-kt${currentView === 'khamthien' ? ' active' : ''}" data-v="khamthien">Khâm Thiên</button>
            </div>
          </div>
          <div class="tv-viewport" id="tv-viewport">
            <div class="tv-capture-wrap" id="tv-capture-area">
              <div class="tv-board" id="tv-board"></div>
            </div>
          </div>
        </div>
      </section>
    `;boardRoot.querySelectorAll('.tv-chip').forEach(btn=>{btn.addEventListener('click',function(){currentView = this.getAttribute('data-v') || 'all_visual';boardRoot.querySelectorAll('.tv-chip').forEach(b=>b.classList.toggle('active',b === this));paintBoardOnly();});});const showLuuCb = document.getElementById('tv-show-luu');if(showLuuCb){showLuuCb.addEventListener('change',function(){showLuuState = Boolean(this.checked);paintBoardOnly();});}
const kvlCb = document.getElementById('tv-kvl-tvvn');if(kvlCb){kvlCb.addEventListener('change',function(){kvlModeState = Boolean(this.checked);if(activeMode === 'single'){hasUserEditedForm = true;saveUnifiedProfileFromDoSo(readFormOpts());if(isSessionUnlocked())runSingleEvaluation({fromUserAction: true});}else if(lastCompareSlots && lastCompareSlots[activeCompareIdx]){lastCompareSlots[activeCompareIdx].kvlMode = kvlModeState;currentR = computeClientChartR(lastCompareSlots[activeCompareIdx]);paintBoardOnly();}});}}
function renderBoardForOpts(opts,title){currentR = computeClientChartR(opts);if(!currentR)return;const menhCell = Array.isArray(currentR.cells) ? currentR.cells.find(c=>c && c.menh) : null;selectedCell = menhCell ? menhCell.idx : 0;ensureBoardShell(title || '📜 Lá Số Tử Vi 12 Cung');paintBoardOnly();}
async function fetchJsonPost(url,payload,signal){const resp = await fetch(url,{method: 'POST',credentials: 'same-origin',headers: {'Content-Type': 'application/json'},body: JSON.stringify(payload),signal});let data = {};try{const parsed = await resp.json();data = (parsed && typeof parsed === 'object') ? parsed : {};}catch(e){}
return{resp,data};}
function renderRightErrorWithRetry(rightCol,overflowEl,msg,onRetry){if(overflowEl){overflowEl.innerHTML = '';overflowEl.hidden = true;}
if(!rightCol)return;rightCol.innerHTML = `<div class="doso-section-card"><div class="doso-pass-error doso-retry-box" role="alert" style="margin:0;"><span class="doso-retry-text">${esc(msg)}</span><button type="button" class="doso-retry-btn" data-tx-retry="1">Thử lại ngay</button></div></div>`;const btn = rightCol.querySelector('[data-tx-retry="1"]');if(btn && typeof onRetry === 'function'){btn.addEventListener('click',function(){btn.disabled = true;onRetry();});}}
function clearWorkspaceData(){reqSeq+=1;if(abortCtrl){try{abortCtrl.abort();}catch(e){}
abortCtrl = null;}
currentR = null;lastSingleResult = null;lastCompareResult = null;removePreviewLockBanner();const boardRoot = document.getElementById('doso-board-root');const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(boardRoot)boardRoot.innerHTML = '';if(rightCol)rightCol.innerHTML = '';if(overflowEl){overflowEl.innerHTML = '';overflowEl.hidden = true;}}
// 7
function renderSingleResult(res,opts){const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!rightCol || !overflowEl || !res)return;removePreviewLockBanner();rightCol.innerHTML = '';overflowEl.innerHTML = '';overflowEl.hidden = true;const totalPct = safeNum(res.totalScore,50);const rawPct = safeNum(res.rawWeightedScore,totalPct);const tierCls = totalPct>=68 ? '' : (totalPct>=48 ? 'tier-mid' : 'tier-low');const ci = (res.chartInfo && typeof res.chartInfo === 'object') ? res.chartInfo : {};const sb = (res.schoolBreakdown && typeof res.schoolBreakdown === 'object') ? res.schoolBreakdown : null;const isPreview = Boolean((res._preview && res._preview.isPreview) || isAclPreviewSession());let schoolBarsHtml = '';if(sb && sb.namPhaiMoi){const npmScore = safeNum(sb.namPhaiMoi.score,totalPct);const ktScore = safeNum(sb.khamThien && sb.khamThien.score,totalPct);const ptScore = safeNum(sb.phiTinh && sb.phiTinh.score,totalPct);const subs = sb.namPhaiMoi.subSchools || {};const barColorCls = (sc,defCls)=>(sc<45 ? ' is-warn' : (sc<62 ? ' is-mid' : (defCls || '')));schoolBarsHtml = `
        <div class="tx-school-bars">
          <div class="tx-school-bars-title">⚖️ Tỷ trọng đa trường phái (80% Nam Phái Mới [4 phái] + 20% Khâm Thiên &amp; Lương Phái)</div>
          <div class="tx-bar-row">
            <div class="tx-bar-head"><span>Nam Phái Mới — 4 phái (80%)</span><span>${npmScore}%</span></div>
            <div class="tx-bar-track"><div class="tx-bar-fill${barColorCls(npmScore,'')}" style="width:${npmScore}%"></div></div>
            <div class="tx-subschool-pills">
              ${subs.namPhaiCo ? `<span class="tx-sub-pill">Nam Phái Cổ: <b>${safeNum(subs.namPhaiCo.score)}%</b></span>` : ''}
              ${subs.namPhaiTK ? `<span class="tx-sub-pill">Nam Phái TK: <b>${safeNum(subs.namPhaiTK.score)}%</b></span>` : ''}
              ${subs.buuDinh ? `<span class="tx-sub-pill">Bửu Đình: <b>${safeNum(subs.buuDinh.score)}%</b></span>` : ''}
              ${subs.hienDai ? `<span class="tx-sub-pill">Hiện Đại: <b>${safeNum(subs.hienDai.score)}%</b></span>` : ''}
            </div>
          </div>
          <div class="tx-bar-row">
            <div class="tx-bar-head"><span>Khâm Thiên Tứ Hóa (10%)</span><span>${ktScore}%</span></div>
            <div class="tx-bar-track"><div class="tx-bar-fill${barColorCls(ktScore,' is-kt')}" style="width:${ktScore}%"></div></div>
          </div>
          <div class="tx-bar-row">
            <div class="tx-bar-head"><span>Phi Tinh Lương Phái (10%)</span><span>${ptScore}%</span></div>
            <div class="tx-bar-track"><div class="tx-bar-fill${barColorCls(ptScore,' is-pt')}" style="width:${ptScore}%"></div></div>
          </div>
        </div>
      `;}else if(isPreview){schoolBarsHtml = `
        <div class="tx-school-bars">
          <div class="tx-school-bars-title">🔒 Breakdown chi tiết 4 phái Nam Phái Mới &amp; 2 phái Bắc Phái đang tạm ẩn ở chế độ xem thử.</div>
        </div>
      `;}
const heroHtml = `
      <section class="doso-score-hero doso-flow-unit" data-flow-order="0" data-flow-id="tx-score-hero">
        <div class="doso-gauge-box ${tierCls}">
          <div class="doso-gauge-label">% Tốt Tổng Hợp</div>
          <div class="doso-gauge-val">${totalPct}%</div>
          <div class="doso-gauge-tier">${esc(res.grade || '')}</div>
          ${res.vetoApplied ? `<div style="margin-top:5px;font-size:11.5px;font-weight:800;">(Thô ${rawPct}% → khóa trần ${safeNum(res.vetoCap,totalPct)}%)</div>` : ''}
        </div>
        <div class="tx-hero-wrap">
          <div>
            <span class="tx-weight-caption">80% Nam Phái Mới [4 phái] + 20% Khâm Thiên &amp; Lương Phái</span>
            <div class="doso-meta-grid">
              <div><b>Họ tên:</b> ${esc(ci.name || opts.name || 'Bạn')} (${esc(ci.amduong || '')})</div>
              <div><b>Dương lịch:</b> ${esc(ci.solarText || '')}</div>
              <div><b>Âm lịch:</b> ${esc(ci.lunarText || '')} · ${esc(ci.canChiYear || '')}</div>
              <div><b>Bản mệnh – Cục:</b> ${esc(ci.napAmMenh || '')} · ${esc(ci.cucTen || '')}</div>
              <div><b>Mệnh/Thân:</b> Mệnh ${esc(ci.menhChi || '')} · Thân cư ${esc(ci.thanCung || '')}</div>
              <div><b>Âm Dương / Cục:</b> ${esc(ci.amDuongLyText || '')} · ${esc(ci.menhCucText || '')}</div>
            </div>
            ${res.summary ? `<p class="tx-summary-note">${esc(res.summary)}</p>` : ''}
          </div>
          ${schoolBarsHtml}
          <div class="tx-quick-actions">
            <button type="button" class="tx-action-btn" id="tx-goto-naming-btn">👶 Chọn Tên Cho Con từ lá số này →</button>
          </div>
        </div>
      </section>
    `;let vetoHtml = '';if(res.vetoApplied || (Array.isArray(res.vetoReasons) && res.vetoReasons.length)){const reasonsArr = Array.isArray(res.vetoReasons) ? res.vetoReasons : [];vetoHtml = `
        <section class="doso-section-card tx-veto-card doso-flow-unit" data-flow-order="1" data-flow-id="tx-veto-alert" role="alert">
          <h3 class="tx-veto-title">🚨 CẢNH BÁO CỔNG VETO — KHÓA TRẦN % TỐT (${safeNum(res.vetoCap,totalPct)}%)</h3>
          <p class="tx-veto-note">Lá số kích hoạt Cổng Veto trọng yếu (nguy cơ thọ yểu dưới 45 tuổi, bệnh nan y nặng hoặc rủi ro pháp luật/tù tội). Theo nguyên tắc chuẩn: <b>dù tài chính giàu có hay năng lực mạnh vẫn bị khóa trần % Tốt</b> để cảnh báo sớm và ưu tiên phòng thủ, tu dưỡng.</p>
          ${reasonsArr.length ? `<ul class="tx-veto-list">${reasonsArr.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>` : ''}
        </section>
      `;}
const pillarsObj = (res.pillars && typeof res.pillars === 'object' && !Array.isArray(res.pillars)) ? res.pillars : {};const anNhanData = pillarsObj.anNhan || (Array.isArray(res.pillarsArray) ? res.pillarsArray.find(p=>p && p.key === 'anNhan') : null);let lifestyleHtml = '';if(anNhanData){const lType = anNhanData.lifestyleType || (anNhanData.score>=70 ? 'an_nhan' : (anNhanData.score<50 ? 'vat_va_bon_ba' : 'can_bang'));const isBonBa = lType === 'vat_va_bon_ba';const badgeCls = isBonBa ? 'is-bonba' : (lType === 'an_nhan' ? '' : 'is-mid');const hiArr = Array.isArray(anNhanData.highlights) ? anNhanData.highlights : [];const waArr = Array.isArray(anNhanData.warnings) ? anNhanData.warnings : [];lifestyleHtml = `
        <section class="doso-section-card tx-lifestyle-card${isBonBa ? ' is-bonba' : ''} doso-flow-unit" data-flow-order="2" data-flow-id="tx-lifestyle-card">
          <div class="tx-pillar-head">
            <h3 class="tx-pillar-title">🌿 Typ Sống: Sung Sướng An Nhàn vs Vất Vả Bôn Ba</h3>
            <span class="tx-lifestyle-badge ${badgeCls}">${esc(anNhanData.lifestyleLabel || (isBonBa ? 'Vất vả bôn ba' : 'An nhàn / Cân bằng'))} (${safeNum(anNhanData.score)}%)</span>
          </div>
          ${anNhanData.verdict ? `<p class="tx-pillar-verdict" style="margin-top:8px;">${esc(anNhanData.verdict)}</p>` : ''}
          ${(hiArr.length || waArr.length) ? `
            <ul class="tx-pillar-points" style="margin-top:6px;">
              ${hiArr.map(h=>`<li class="tx-pt-good"><b>Bằng chứng an nhàn / trợ lực:</b> ${esc(h)}</li>`).join('')}
              ${waArr.map(w=>`<li class="tx-pt-warn"><b>Bằng chứng vất vả / bôn ba:</b> ${esc(w)}</li>`).join('')}
            </ul>
          ` : ''}
        </section>
      `;}
const pillarsList = [];const arrSrc = Array.isArray(res.pillarsArray) ? res.pillarsArray : null;for(let i = 0;i<PILLAR_META.length;i++){const meta = PILLAR_META[i];let pData = pillarsObj[meta.key] || null;if(!pData && arrSrc){pData = arrSrc.find(x=>x && x.key === meta.key) || null;}
if(!pData)continue;if(isPreview && Object.keys(pillarsObj).length>0 && !Object.prototype.hasOwnProperty.call(pillarsObj,meta.key)){continue;}
pillarsList.push({meta,data: pData,order: 3+i});}
const pillarsHtml = pillarsList.map(item=>{const m = item.meta;const d = item.data;const sc = safeNum(d.score,50);const pillCls = sc>=68 ? '' : (sc>=45 ? ' is-mid' : ' is-warn');const fillCls = sc>=68 ? '' : (sc>=45 ? ' is-mid' : ' is-warn');const hi = Array.isArray(d.highlights) ? d.highlights : [];const wa = Array.isArray(d.warnings) ? d.warnings : [];let extraLine = '';if(m.key === 'taiChinh' && d.wealthTierLabel){extraLine = `<div><span class="tx-sub-pill">Bậc ${safeNum(d.wealthTier,3)}/6: <b>${esc(d.wealthTierLabel)}</b></span></div>`;}else if(m.key === 'tho' && d.longevityTier){extraLine = `<div><span class="tx-sub-pill">Khung thọ: <b>${esc(d.longevityTier)}</b></span></div>`;}else if(m.key === 'daoDuc' && d.moralLabel){extraLine = `<div><span class="tx-sub-pill">Nhân cách: <b>${esc(d.moralLabel)}</b></span></div>`;}else if(m.key === 'honNhan' && d.marriageLabel){extraLine = `<div><span class="tx-sub-pill">Xu hướng: <b>${esc(d.marriageLabel)}</b></span></div>`;}else if(m.key === 'conCai' && d.childrenLabel){extraLine = `<div><span class="tx-sub-pill">Hậu duệ: <b>${esc(d.childrenLabel)}</b></span></div>`;}else if(m.key === 'gioiTinh' && d.genderLabel){extraLine = `<div><span class="tx-sub-pill">${esc(d.genderLabel)} (${safeNum(d.lgbtSignalPct,0)}% tín hiệu đa dạng)</span></div>`;}
const subHtml = (!isPreview && Number.isFinite(Number(d.namPhaiMoiScore))) ? `
        <div class="tx-pillar-schools">
          <span class="tx-sub-pill">Nam Phái Mới (80%): <b>${safeNum(d.namPhaiMoiScore)}%</b></span>
          <span class="tx-sub-pill">Khâm Thiên (10%): <b>${safeNum(d.khamThienScore)}%</b></span>
          <span class="tx-sub-pill">Lương Phái (10%): <b>${safeNum(d.phiTinhScore)}%</b></span>
        </div>
      ` : '';return `
        <article class="doso-section-card tx-pillar-card doso-flow-unit" data-flow-order="${item.order}" data-flow-id="pillar-${esc(m.key)}">
          <div class="tx-pillar-head">
            <h3 class="tx-pillar-title">${m.icon} ${esc(m.label)}</h3>
            <div class="tx-pillar-badges">
              <span class="tx-weight-pill">Tỷ trọng ${esc(d.pctLabel || m.pct)}</span>
              <span class="tx-score-pill${pillCls}">${sc}%</span>
            </div>
          </div>
          <div class="tx-bar-track"><div class="tx-bar-fill${fillCls}" style="width:${sc}%"></div></div>
          ${extraLine}
          ${d.verdict ? `<p class="tx-pillar-verdict">${esc(d.verdict)}</p>` : ''}
          ${subHtml}
          ${(hi.length || wa.length) ? `
            <ul class="tx-pillar-points">
              ${hi.map(t=>`<li class="tx-pt-good">✓ ${esc(t)}</li>`).join('')}
              ${wa.map(t=>`<li class="tx-pt-warn">⚠ ${esc(t)}</li>`).join('')}
            </ul>
          ` : ''}
        </article>
      `;}).join('');rightCol.innerHTML = heroHtml+vetoHtml+lifestyleHtml+pillarsHtml;const gotoNamingBtn = document.getElementById('tx-goto-naming-btn');if(gotoNamingBtn){gotoNamingBtn.addEventListener('click',function(){const curOpts = lastSingleOpts || readFormOpts();saveUnifiedProfileFromDoSo(curOpts,currentR,{isUserSubmitted: true});const target = (global.location && (global.location.protocol === 'file:' || global.location.pathname.endsWith('.html')))
? 'chon-ten-cho-con.html'
: '/chon-ten-cho-con';global.location.href = target;});}
rebalanceTotXauOverflow({twoCol: true});mountPreviewLockBannerIfNeeded(res,rightCol,function(){runSingleEvaluation({fromUserAction: false,forceLoading: true});});rebalanceTotXauOverflow({twoCol: true});}
async function runSingleEvaluation(runOpts){const fromUserAction = Boolean(runOpts && runOpts.fromUserAction);const forceLoading = Boolean(runOpts && runOpts.forceLoading);const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!rightCol || !overflowEl)return;if(!isSessionUnlocked()){clearWorkspaceData();return;}
const opts = readFormOpts();lastSingleOpts = opts;if(fromUserAction)saveUnifiedProfileFromDoSo(opts);renderBoardForOpts(opts,`📜 Lá Số Tử Vi — ${opts.name || 'Bạn'}`);reqSeq+=1;const seq = reqSeq;if(abortCtrl){try{abortCtrl.abort();}catch(e){}}
const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;abortCtrl = ctrl;rightCol.setAttribute('aria-busy','true');if(!lastSingleResult || forceLoading){overflowEl.innerHTML = '';overflowEl.hidden = true;rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;font-weight:700;">⏳ Đang chấm Độ Số Tốt Xấu 10 trụ cột từ máy chủ bảo mật...</p></div>';}
try{const{resp,data} = await fetchJsonPost('/api/do-so-tot-xau',opts,ctrl ? ctrl.signal : undefined);if(seq !== reqSeq || activeMode !== 'single' || !isSessionUnlocked())return;if(resp.status === 401){if(global.VQV_AUTH_LOCK)global.VQV_AUTH_LOCK.handleUnauthorized(data);return;}
if(!resp.ok || !data || typeof data.totalScore !== 'number'){renderRightErrorWithRetry(rightCol,overflowEl,(data && data.message) || 'Không thể tải kết quả chấm Độ Số Tốt Xấu. Vui lòng thử lại.',()=>runSingleEvaluation({fromUserAction: false,forceLoading: true}));return;}
lastSingleResult = data;if(fromUserAction && currentR)saveUnifiedProfileFromDoSo(opts,currentR);renderSingleResult(data,opts);}catch(err){if(err && err.name === 'AbortError')return;if(seq !== reqSeq || activeMode !== 'single' || !isSessionUnlocked())return;renderRightErrorWithRetry(rightCol,overflowEl,'Lỗi kết nối máy chủ Độ Số Tốt Xấu. Vui lòng bấm "Thử lại ngay".',()=>runSingleEvaluation({fromUserAction: false,forceLoading: true}));}finally{if(seq === reqSeq){if(abortCtrl === ctrl)abortCtrl = null;rightCol.removeAttribute('aria-busy');}}}
function normalizeCompareSlot(raw,idx){const fb = DEFAULT_COMPARE_SLOTS[idx] || DEFAULT_COMPARE_SLOTS[0];if(!raw || typeof raw !== 'object')return Object.assign({},fb);let d = firstFiniteInt([raw.d,raw.day]);let m = firstFiniteInt([raw.m,raw.month]);let y = firstFiniteInt([raw.y,raw.year]);if((d === null || m === null || y === null) && typeof raw.solarDate === 'string'){const dm = raw.solarDate.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(dm){y = parseInt(dm[1],10);m = parseInt(dm[2],10);d = parseInt(dm[3],10);}}
const isLunar = Boolean(raw.isLunar || raw.calMode === 'lunar' || raw.cal === 'lunar');if(isLunar && d === null && raw.ld){d = toFiniteInt(raw.ld);m = toFiniteInt(raw.lm);y = toFiniteInt(raw.ly);}
let hh = firstFiniteInt([raw.hour,raw.gio,raw.timeH]);let mm = firstFiniteInt([raw.min,raw.minute,raw.timeM]);const tStr = raw.timeStr || raw.time;if(hh === null && typeof tStr === 'string' && tStr.includes(':')){const pts = tStr.split(':').map(Number);if(Number.isFinite(pts[0]))hh = pts[0];if(mm === null && Number.isFinite(pts[1]))mm = pts[1];}
const gLow = String(raw.gender !== undefined ? raw.gender : fb.gender).trim().toLowerCase();const gender = (raw.gender === 0 || gLow === '0' || gLow === 'nu' || gLow === 'nữ' || gLow === 'female') ? 0 : 1;const rawName = String(raw.label || raw.name || '').trim();const name = rawName || (raw.displayDate ? `${raw.displayDate} ${raw.timeLabel || ''}`.trim() : fb.name);return{name: name.slice(0,60),gender,isLunar,d: (d !== null && d>=1 && d<=31) ? d : fb.d,m: (m !== null && m>=1 && m<=12) ? m : fb.m,y: (y !== null && y>=1800 && y<=2200) ? y : fb.y,hour: hh !== null ? Math.max(0,Math.min(23,hh)) : fb.hour,min: mm !== null ? Math.max(0,Math.min(59,mm)) : fb.min,leap: Boolean(raw.leap || raw.isLeap),bang: raw.bang === 'pho' ? 'pho' : 'luong',viewYear: firstFiniteInt([raw.viewYear,raw.namXem]) || 2026};}
function buildHourOptionsHtml(selH){let out = '';for(let i = 0;i<24;i++){out+=`<option value="${i}"${i === selH ? ' selected' : ''}>${pad2(i)}</option>`;}
return out;}
function buildMinOptionsHtml(selM){let out = '';for(let i = 0;i<60;i++){out+=`<option value="${i}"${i === selM ? ' selected' : ''}>${pad2(i)}</option>`;}
return out;}
function renderCompareSlotsForm(slots){const grid = document.getElementById('tx-compare-slots-grid');if(!grid)return;const list = [0,1,2].map(i=>normalizeCompareSlot(slots && slots[i],i));grid.innerHTML = list.map((s,idx)=>`
      <div class="tx-slot-box" data-tx-slot="${idx}">
        <div class="tx-slot-head">
          <span class="tx-slot-title">Lá Số #${idx+1}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            ${idx === 2 ? `<label style="display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;cursor:pointer;margin:0;"><input type="checkbox" id="tx-c-enable-2" checked> Bật</label>` : ''}
            <button type="button" class="tx-copy-home-btn" data-tx-copy-home="${idx}">📋 Sao từ Trang chủ</button>
          </div>
        </div>
        <div class="tx-slot-fields">
          <div class="doso-field tx-span-2">
            <label for="tx-c-name-${idx}">Tên / Nhãn lá số #${idx+1}</label>
            <input type="text" id="tx-c-name-${idx}" value="${esc(s.name)}" placeholder="Lá số ${idx+1}">
          </div>
          <div class="doso-field">
            <label for="tx-c-gender-${idx}">Giới tính</label>
            <select id="tx-c-gender-${idx}">
              <option value="1"${s.gender === 1 ? ' selected' : ''}>Nam</option>
              <option value="0"${s.gender === 0 ? ' selected' : ''}>Nữ</option>
            </select>
          </div>
          <div class="doso-field">
            <label for="tx-c-cal-${idx}">Loại lịch</label>
            <select id="tx-c-cal-${idx}">
              <option value="solar"${!s.isLunar ? ' selected' : ''}>Dương lịch</option>
              <option value="lunar"${s.isLunar ? ' selected' : ''}>Âm lịch</option>
            </select>
          </div>
          <div class="doso-field tx-span-2">
            <label for="tx-c-d-${idx}">Ngày / Tháng / Năm</label>
            <div class="tx-slot-ymd">
              <input type="number" id="tx-c-d-${idx}" min="1" max="31" value="${s.d}" aria-label="Ngày lá ${idx+1}">
              <input type="number" id="tx-c-m-${idx}" min="1" max="12" value="${s.m}" aria-label="Tháng lá ${idx+1}">
              <input type="number" id="tx-c-y-${idx}" min="1800" max="2200" value="${s.y}" aria-label="Năm lá ${idx+1}">
            </div>
          </div>
          <div class="doso-field">
            <label for="tx-c-hour-${idx}">Giờ : Phút</label>
            <div class="doso-time-pair">
              <select id="tx-c-hour-${idx}" aria-label="Giờ lá ${idx+1}">${buildHourOptionsHtml(s.hour)}</select>
              <span>:</span>
              <select id="tx-c-min-${idx}" aria-label="Phút lá ${idx+1}">${buildMinOptionsHtml(s.min)}</select>
            </div>
          </div>
          <div class="doso-field">
            <label for="tx-c-bang-${idx}">Bảng Tứ Hóa</label>
            <select id="tx-c-bang-${idx}">
              <option value="luong"${s.bang !== 'pho' ? ' selected' : ''}>Lương Phái</option>
              <option value="pho"${s.bang === 'pho' ? ' selected' : ''}>Phổ thông</option>
            </select>
          </div>
          <div class="doso-field tx-span-2" id="tx-c-leap-wrap-${idx}"${s.isLunar ? '' : ' hidden'}>
            <label class="doso-leap-box" for="tx-c-leap-${idx}">
              <input type="checkbox" id="tx-c-leap-${idx}"${s.leap ? ' checked' : ''}>
              <span>Tháng Âm lịch nhuận</span>
            </label>
          </div>
        </div>
      </div>
    `).join('');for(let i = 0;i<3;i++){const calSel = document.getElementById(`tx-c-cal-${i}`);const leapWrap = document.getElementById(`tx-c-leap-wrap-${i}`);if(calSel && leapWrap){calSel.addEventListener('change',function(){leapWrap.hidden = this.value !== 'lunar';});}}
const en2 = document.getElementById('tx-c-enable-2');const slot2Box = grid.querySelector('[data-tx-slot="2"]');if(en2 && slot2Box){en2.addEventListener('change',function(){slot2Box.classList.toggle('is-disabled',!this.checked);});}
grid.querySelectorAll('[data-tx-copy-home]').forEach(btn=>{btn.addEventListener('click',function(){const idx = parseInt(this.getAttribute('data-tx-copy-home'),10);if(!Number.isInteger(idx) || idx<0 || idx>2)return;const prof = pickLatestUnifiedProfile();const cur = lastSingleOpts || (prof ? {name: prof.displayName || 'Bạn',gender: prof.gender,isLunar: prof.isLunar,d: prof.isLunar ? (prof.ld || 13) : (prof.sd || 5),m: prof.isLunar ? (prof.lm || 7) : (prof.sm || 8),y: prof.isLunar ? (prof.ly || 1968) : (prof.sy || 1968),hour: prof.hh,min: prof.mm,leap: prof.leap,bang: prof.bang || 'luong',viewYear: prof.viewYear || 2026} : readFormOpts());fillCompareSlotInputs(idx,cur);if(global.VQV && typeof global.VQV.showToast === 'function'){global.VQV.showToast(`Đã sao hồ sơ Trang chủ vào Lá số #${idx+1}!`);}});});}
function fillCompareSlotInputs(idx,slot){const s = normalizeCompareSlot(slot,idx);const setVal = (id,v)=>{const el = document.getElementById(id);if(el)el.value = String(v);};setVal(`tx-c-name-${idx}`,s.name);setVal(`tx-c-gender-${idx}`,s.gender === 0 ? '0' : '1');setVal(`tx-c-cal-${idx}`,s.isLunar ? 'lunar' : 'solar');setVal(`tx-c-d-${idx}`,s.d);setVal(`tx-c-m-${idx}`,s.m);setVal(`tx-c-y-${idx}`,s.y);setVal(`tx-c-hour-${idx}`,s.hour);setVal(`tx-c-min-${idx}`,s.min);setVal(`tx-c-bang-${idx}`,s.bang === 'pho' ? 'pho' : 'luong');const leapCb = document.getElementById(`tx-c-leap-${idx}`);if(leapCb)leapCb.checked = Boolean(s.leap);const leapWrap = document.getElementById(`tx-c-leap-wrap-${idx}`);if(leapWrap)leapWrap.hidden = !s.isLunar;}
function readCompareSlotsFromForm(){const slots = [];const en2 = document.getElementById('tx-c-enable-2');const count = (en2 && !en2.checked) ? 2 : 3;for(let i = 0;i<count;i++){const name = String(document.getElementById(`tx-c-name-${i}`)?.value || '').trim() || `Lá số ${i+1}`;const gender = toFiniteInt(document.getElementById(`tx-c-gender-${i}`)?.value) === 0 ? 0 : 1;const isLunar = document.getElementById(`tx-c-cal-${i}`)?.value === 'lunar';const d = Math.max(1,Math.min(isLunar ? 30 : 31,toFiniteInt(document.getElementById(`tx-c-d-${i}`)?.value) || 5));const m = Math.max(1,Math.min(12,toFiniteInt(document.getElementById(`tx-c-m-${i}`)?.value) || 8));const y = Math.max(1800,Math.min(2200,toFiniteInt(document.getElementById(`tx-c-y-${i}`)?.value) || 1968));const hour = Math.max(0,Math.min(23,toFiniteInt(document.getElementById(`tx-c-hour-${i}`)?.value)??12));const min = Math.max(0,Math.min(59,toFiniteInt(document.getElementById(`tx-c-min-${i}`)?.value)??0));const leap = Boolean(isLunar && document.getElementById(`tx-c-leap-${i}`)?.checked);const bang = document.getElementById(`tx-c-bang-${i}`)?.value === 'pho' ? 'pho' : 'luong';slots.push({label: name,name,gender,isLunar,d,m,y,day: d,month: m,year: y,hour,min,timeStr: pad2(hour)+':'+pad2(min),leap,bang,viewYear: 2026});}
return slots;}
function renderCompareResult(res,slots){const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!rightCol || !overflowEl || !res)return;removePreviewLockBanner();rightCol.innerHTML = '';overflowEl.innerHTML = '';overflowEl.hidden = true;const ranked = Array.isArray(res.ranked) && res.ranked.length
? res.ranked
: (Array.isArray(res.charts) ? res.charts.map((c,idx)=>Object.assign({rank: idx+1},c)) : []);const winner = res.winner || ranked[0] || null;const isPreview = Boolean((res._preview && res._preview.isPreview) || isAclPreviewSession());if(ranked.length){const winnerIdx = winner && typeof winner.chartIndex === 'number' ? winner.chartIndex : 0;if(!slots[activeCompareIdx])activeCompareIdx = winnerIdx;}
const reasonsArr = Array.isArray(res.comparisonReasons) ? res.comparisonReasons : [];const winnerHtml = winner ? `
      <section class="doso-section-card tx-winner-card doso-flow-unit" data-flow-order="0" data-flow-id="tx-cmp-winner">
        <h3 class="doso-section-title" style="border-bottom-color:rgba(6,78,59,0.2);">🏆 Kết Luận: Ưu Tiên Chọn Lá Số Nào</h3>
        <p class="tx-pillar-verdict" style="margin-bottom:8px;">${esc(res.recommendation || `Ưu tiên chọn #1 ${winner.label} (${safeNum(winner.result && winner.result.totalScore)}%).`)}</p>
        ${reasonsArr.length ? `<ul class="tx-pillar-points">${reasonsArr.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>` : ''}
      </section>
    ` : '';const cardsHtml = `
      <section class="doso-section-card doso-flow-unit" data-flow-order="1" data-flow-id="tx-cmp-cards">
        <h3 class="doso-section-title">📋 Chọn Lá Số Để Soi Trực Tiếp Trên Bàn Cờ (#1 / #2 / #3)</h3>
        <div class="tx-compare-cards-grid">
          ${ranked.map(entry=>{const cIdx = typeof entry.chartIndex === 'number' ? entry.chartIndex : 0;const r = entry.result || {};const ci = r.chartInfo || {};const tot = safeNum(r.totalScore,50);const isSel = cIdx === activeCompareIdx;const pillCls = tot>=68 ? '' : (tot>=48 ? ' is-mid' : ' is-warn');return `
              <button type="button" class="tx-cmp-select-card${isSel ? ' is-selected' : ''}${r.vetoApplied ? ' is-veto' : ''}" data-tx-view-chart="${cIdx}" aria-pressed="${isSel ? 'true' : 'false'}">
                <div class="tx-cmp-card-top">
                  <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="tx-rank-badge${entry.rank === 1 ? ' is-rank1' : ''}">Hạng #${safeNum(entry.rank,1)}</span>
                    <b style="font-size:14.5px;">${esc(entry.label || `Lá số #${cIdx+1}`)}</b>
                  </span>
                  <span class="tx-score-pill${pillCls}">${tot}%</span>
                </div>
                <div style="font-size:12.5px;line-height:1.45;">
                  <b>${esc(ci.amduong || '')}</b> · ${esc(ci.solarText || '')} · ${esc(ci.napAmMenh || '')} · ${esc(ci.cucTen || '')}
                </div>
                <div style="font-size:12.5px;font-weight:700;">
                  ${r.vetoApplied ? `🚨 Veto (khóa trần ${safeNum(r.vetoCap)}%): ${esc((r.vetoReasons && r.vetoReasons[0]) || r.grade)}` : `✅ ${esc(r.grade || '')}`}
                </div>
                <div style="font-size:12px;font-weight:800;color:#064E3B;">
                  ${isSel ? '👁️ Đang hiển thị trên bàn cờ 12 cung bên trái' : '👉 Nhấp để soi lá số này trên bàn cờ'}
                </div>
              </button>
            `;}).join('')}
        </div>
        <div class="tx-quick-actions" style="margin-top:10px;">
          <button type="button" class="tx-action-btn" id="tx-cmp-goto-naming-btn">👶 Chọn Tên Cho Con từ lá số đang soi →</button>
        </div>
      </section>
    `;const chartsArr = Array.isArray(res.charts) ? res.charts : [];const matrixRows = Array.isArray(res.pillarComparison) ? res.pillarComparison : [];let matrixHtml = '';if(matrixRows.length && chartsArr.length){matrixHtml = `
        <section class="doso-section-card doso-flow-unit doso-flow-unit--full" data-flow-order="2" data-flow-id="tx-cmp-matrix">
          <h3 class="doso-section-title">📊 Ma Trận So Sánh 10 Trụ Cột Giữa ${chartsArr.length} Lá Số</h3>
          <div class="doso-table-wrap">
            <table class="doso-year-table">
              <thead>
                <tr>
                  <th>Trụ Cột Đời Người</th>
                  <th>Tỷ Trọng</th>
                  ${chartsArr.map((c,idx)=>`<th>#${idx+1} ${esc(c.label || `Lá ${idx+1}`)}</th>`).join('')}
                  <th>Trội Nhất</th>
                </tr>
              </thead>
              <tbody>
                ${matrixRows.map(row=>{const rowScores = Array.isArray(row.scores) ? row.scores : [];const maxSc = rowScores.reduce((mx,s)=>Math.max(mx,safeNum(s.score,0)),0);return `
                    <tr>
                      <td><b>${esc(row.label || '')}</b></td>
                      <td>${esc(row.pctLabel || '')}</td>
                      ${chartsArr.map((c,idx)=>{const cellObj = rowScores.find(s=>s.chartIndex === c.chartIndex) || rowScores[idx];const sc = cellObj ? safeNum(cellObj.score,0) : null;const cls = sc === null ? '' : (sc === maxSc ? 'tx-matrix-best' : (sc<45 ? 'tx-matrix-low' : ''));return `<td class="${cls}">${sc !== null ? `${sc}%` : '—'}</td>`;}).join('')}
                      <td><b>${esc(row.bestLabel || '')}</b> (${safeNum(row.bestScore,0)}%)</td>
                    </tr>
                  `;}).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;}else if(isPreview){matrixHtml = `
        <section class="doso-section-card doso-flow-unit doso-flow-unit--full" data-flow-order="2" data-flow-id="tx-cmp-matrix-lock">
          <p style="margin:0;font-weight:700;">🔒 Ma trận so sánh chi tiết 10 trụ cột yêu cầu mở khóa Pass đầy đủ.</p>
        </section>
      `;}
rightCol.innerHTML = winnerHtml+cardsHtml+matrixHtml;rightCol.querySelectorAll('[data-tx-view-chart]').forEach(btn=>{btn.addEventListener('click',function(){const cIdx = parseInt(this.getAttribute('data-tx-view-chart'),10);if(!Number.isInteger(cIdx) || !slots[cIdx])return;activeCompareIdx = cIdx;rightCol.querySelectorAll('[data-tx-view-chart]').forEach(b=>{const act = parseInt(b.getAttribute('data-tx-view-chart'),10) === cIdx;b.classList.toggle('is-selected',act);b.setAttribute('aria-pressed',act ? 'true' : 'false');});renderBoardForOpts(slots[cIdx],`📜 Lá Số #${cIdx+1}: ${slots[cIdx].name || ''}`);});});const cmpNamingBtn = document.getElementById('tx-cmp-goto-naming-btn');if(cmpNamingBtn){cmpNamingBtn.addEventListener('click',function(){const chosen = slots[activeCompareIdx] || slots[0];if(chosen){const rChosen = computeClientChartR(chosen);saveUnifiedProfileFromDoSo(chosen,rChosen,{isUserSubmitted: true});}
const target = (global.location && (global.location.protocol === 'file:' || global.location.pathname.endsWith('.html')))
? 'chon-ten-cho-con.html'
: '/chon-ten-cho-con';global.location.href = target;});}
const initialIdx = (winner && typeof winner.chartIndex === 'number' && slots[winner.chartIndex]) ? winner.chartIndex : 0;activeCompareIdx = initialIdx;rightCol.querySelectorAll('[data-tx-view-chart]').forEach(b=>{const act = parseInt(b.getAttribute('data-tx-view-chart'),10) === initialIdx;b.classList.toggle('is-selected',act);b.setAttribute('aria-pressed',act ? 'true' : 'false');});if(slots[initialIdx]){renderBoardForOpts(slots[initialIdx],`📜 Lá Số #${initialIdx+1}: ${slots[initialIdx].name || ''}`);}
rebalanceTotXauOverflow({twoCol: true});mountPreviewLockBannerIfNeeded(res,rightCol,function(){runCompareEvaluation({forceLoading: true});});rebalanceTotXauOverflow({twoCol: true});}
async function runCompareEvaluation(runOpts){const forceLoading = Boolean(runOpts && runOpts.forceLoading);const rightCol = document.getElementById('doso-report-right');const overflowEl = document.getElementById('doso-report-overflow');if(!rightCol || !overflowEl)return;if(!isSessionUnlocked()){clearWorkspaceData();return;}
const slots = readCompareSlotsFromForm();lastCompareSlots = slots;if(slots[0])renderBoardForOpts(slots[0],`📜 Lá Số #1: ${slots[0].name || ''}`);reqSeq+=1;const seq = reqSeq;if(abortCtrl){try{abortCtrl.abort();}catch(e){}}
const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;abortCtrl = ctrl;rightCol.setAttribute('aria-busy','true');if(!lastCompareResult || forceLoading){overflowEl.innerHTML = '';overflowEl.hidden = true;rightCol.innerHTML = '<div class="doso-section-card"><p style="margin:0;font-weight:700;">⏳ Đang chấm và so sánh các lá số từ máy chủ bảo mật...</p></div>';}
try{const{resp,data} = await fetchJsonPost('/api/do-so-tot-xau/compare',{charts: slots},ctrl ? ctrl.signal : undefined);if(seq !== reqSeq || activeMode !== 'compare' || !isSessionUnlocked())return;if(resp.status === 401){if(global.VQV_AUTH_LOCK)global.VQV_AUTH_LOCK.handleUnauthorized(data);return;}
if(!resp.ok || !data || (!Array.isArray(data.charts) && !Array.isArray(data.ranked))){renderRightErrorWithRetry(rightCol,overflowEl,(data && data.message) || 'Không thể so sánh các lá số. Vui lòng kiểm tra dữ liệu và thử lại.',()=>runCompareEvaluation({forceLoading: true}));return;}
lastCompareResult = data;renderCompareResult(data,slots);}catch(err){if(err && err.name === 'AbortError')return;if(seq !== reqSeq || activeMode !== 'compare' || !isSessionUnlocked())return;renderRightErrorWithRetry(rightCol,overflowEl,'Lỗi kết nối máy chủ so sánh lá số. Vui lòng bấm "Thử lại ngay".',()=>runCompareEvaluation({forceLoading: true}));}finally{if(seq === reqSeq){if(abortCtrl === ctrl)abortCtrl = null;rightCol.removeAttribute('aria-busy');}}}
function setActiveMode(mode){activeMode = mode === 'compare' ? 'compare' : 'single';const tab1 = document.getElementById('tx-tab-single');const tab2 = document.getElementById('tx-tab-compare');const form1 = document.getElementById('doso-form');const panel2 = document.getElementById('tx-compare-panel');if(tab1){tab1.classList.toggle('is-active',activeMode === 'single');tab1.setAttribute('aria-selected',activeMode === 'single' ? 'true' : 'false');}
if(tab2){tab2.classList.toggle('is-active',activeMode === 'compare');tab2.setAttribute('aria-selected',activeMode === 'compare' ? 'true' : 'false');}
if(form1)form1.hidden = activeMode !== 'single';if(panel2)panel2.hidden = activeMode !== 'compare';}
function hydrateCompareSlotsFromStorageOrDefault(){let loadedSlots = null;let fromSinhMo = false;try{const raw = global.sessionStorage ? global.sessionStorage.getItem('vqv_compare_slots') : null;if(raw){const parsed = JSON.parse(raw);const arr = Array.isArray(parsed) ? parsed : (parsed && (parsed.slots || parsed.charts));if(Array.isArray(arr) && arr.length>=2){loadedSlots = [0,1,2].map(i=>normalizeCompareSlot(arr[i] || arr[arr.length-1],i));fromSinhMo = true;}}}catch(e){}
if(!loadedSlots){const prof = pickLatestUnifiedProfile();const s0 = prof ? {name: prof.displayName || 'Bạn',gender: prof.gender,isLunar: prof.isLunar,d: prof.isLunar ? (prof.ld || 13) : (prof.sd || 5),m: prof.isLunar ? (prof.lm || 7) : (prof.sm || 8),y: prof.isLunar ? (prof.ly || 1968) : (prof.sy || 1968),hour: prof.hh,min: prof.mm,leap: prof.leap,bang: prof.bang || 'luong',viewYear: prof.viewYear || 2026} : DEFAULT_COMPARE_SLOTS[0];loadedSlots = [normalizeCompareSlot(s0,0),normalizeCompareSlot(DEFAULT_COMPARE_SLOTS[1],1),normalizeCompareSlot(DEFAULT_COMPARE_SLOTS[2],2)];}
lastCompareSlots = loadedSlots;hasCompareHandoff = fromSinhMo;renderCompareSlotsForm(loadedSlots);const noteEl = document.getElementById('tx-compare-handoff-note');if(noteEl){if(fromSinhMo){noteEl.textContent = '📥 Đã nạp tự động 3 khung giờ từ trang Chọn Giờ Sinh Mổ để bạn đối chiếu trực tiếp 10 trụ cột.';noteEl.hidden = false;}else{noteEl.hidden = true;}}}
function hasCompareQueryParam(){try{const sp = new URLSearchParams(global.location ? global.location.search : '');const cmp = sp.get('compare');return cmp === '1' || cmp === 'true';}catch(e){return false;}}
function initPage(){syncFormFromProfile();hydrateCompareSlotsFromStorageOrDefault();const startCompare = hasCompareQueryParam() || hasCompareHandoff;setActiveMode(startCompare ? 'compare' : 'single');const dosoForm = document.getElementById('doso-form');const compareForm = document.getElementById('tx-compare-form');const tab1 = document.getElementById('tx-tab-single');const tab2 = document.getElementById('tx-tab-compare');const sBtn = document.getElementById('doso-cal-solar');const lBtn = document.getElementById('doso-cal-lunar');const bangSel = document.getElementById('doso-bang-th');wireSampleHintForm(dosoForm);if(tab1){tab1.addEventListener('click',function(){setActiveMode('single');if(isSessionUnlocked()){if(lastSingleResult && lastSingleOpts){renderBoardForOpts(lastSingleOpts,`📜 Lá Số Tử Vi — ${lastSingleOpts.name || 'Bạn'}`);renderSingleResult(lastSingleResult,lastSingleOpts);}else{runSingleEvaluation({fromUserAction: false});}}});}
if(tab2){tab2.addEventListener('click',function(){setActiveMode('compare');if(isSessionUnlocked()){if(lastCompareResult && lastCompareSlots){renderCompareResult(lastCompareResult,lastCompareSlots);}else{runCompareEvaluation({forceLoading: true});}}});}
if(sBtn){sBtn.addEventListener('click',function(){if(calMode !== 'solar'){const ldEl = document.getElementById('doso-ld');const lmEl = document.getElementById('doso-lm');const lyEl = document.getElementById('doso-ly');const hasVal = Boolean((ldEl && ldEl.value.trim()) || (lmEl && lmEl.value.trim()) || (lyEl && lyEl.value.trim()));const ld = toFiniteInt(readFieldOrSample(ldEl,13));const lm = toFiniteInt(readFieldOrSample(lmEl,7));const ly = toFiniteInt(readFieldOrSample(lyEl,1968));const leap = Boolean(document.getElementById('doso-leap')?.checked);const lt = toFiniteInt(readFieldOrSample(document.getElementById('doso-ltime'),23));const hh = lt !== null ? Math.max(0,Math.min(23,lt)) : 23;if(ld && lm && ly){const calcS = convertLunarToSolarCoords(ld,lm,ly,leap,hh);if(calcS){isHydratingProfile = true;try{const dEl = document.getElementById('doso-d');const mEl = document.getElementById('doso-m');const yEl = document.getElementById('doso-y');const hEl = document.getElementById('doso-hour');const minEl = document.getElementById('doso-min');if(hasVal || !isSampleFormState()){if(dEl)dEl.value = String(calcS.d);if(mEl)mEl.value = String(calcS.m);if(yEl)yEl.value = String(calcS.y);if(hEl){hEl.value = String(hh);hEl.classList.remove('vqv-sample-dflt');}
if(minEl){minEl.value = '0';minEl.classList.remove('vqv-sample-dflt');}}else{setSampleHintInput(dEl,String(calcS.d),'',true);setSampleHintInput(mEl,String(calcS.m),'',true);setSampleHintInput(yEl,String(calcS.y),'',true);}}finally{isHydratingProfile = false;}}}
setCalendarMode('solar');}});}
if(lBtn){lBtn.addEventListener('click',function(){if(calMode !== 'lunar'){const dEl = document.getElementById('doso-d');const mEl = document.getElementById('doso-m');const yEl = document.getElementById('doso-y');const hasVal = Boolean((dEl && dEl.value.trim()) || (mEl && mEl.value.trim()) || (yEl && yEl.value.trim()));const sd = toFiniteInt(readFieldOrSample(dEl,5));const sm = toFiniteInt(readFieldOrSample(mEl,8));const sy = toFiniteInt(readFieldOrSample(yEl,1968));const hh = toFiniteInt(readFieldOrSample(document.getElementById('doso-hour'),23));const safeH = hh !== null ? Math.max(0,Math.min(23,hh)) : 23;if(sd && sm && sy){const calcL = convertSolarToLunarCoords(sd,sm,sy,safeH);if(calcL){isHydratingProfile = true;try{const ldEl = document.getElementById('doso-ld');const lmEl = document.getElementById('doso-lm');const lyEl = document.getElementById('doso-ly');const leapEl = document.getElementById('doso-leap');const ltEl = document.getElementById('doso-ltime');if(hasVal || !isSampleFormState()){if(ldEl)ldEl.value = String(calcL.d);if(lmEl)lmEl.value = String(calcL.m);if(lyEl)lyEl.value = String(calcL.y);if(leapEl)leapEl.checked = Boolean(calcL.leap);if(ltEl){ltEl.value = String(hourToLtimeValue(safeH));ltEl.classList.remove('vqv-sample-dflt');}}else{setSampleHintInput(ldEl,String(calcL.d),'',true);setSampleHintInput(lmEl,String(calcL.m),'',true);setSampleHintInput(lyEl,String(calcL.y),'',true);if(leapEl)leapEl.checked = Boolean(calcL.leap);if(ltEl)ltEl.value = String(hourToLtimeValue(safeH));}}finally{isHydratingProfile = false;}}}
setCalendarMode('lunar');}});}
if(bangSel){bangSel.addEventListener('change',function(){if(isHydratingProfile)return;const isSample = isSampleFormState();hasUserEditedForm = !isSample;if(!isSample)saveUnifiedProfileFromDoSo(readFormOpts());if(isSessionUnlocked() && activeMode === 'single'){runSingleEvaluation({fromUserAction: !isSample,forceLoading: true});}});}
if(dosoForm){const scheduleAutoSave = ()=>{if(isHydratingProfile)return;hasUserEditedForm = !isSampleFormState();if(!hasUserEditedForm)return;if(formAutoSaveTimer)clearTimeout(formAutoSaveTimer);formAutoSaveTimer = setTimeout(()=>{formAutoSaveTimer = null;if(!isHydratingProfile && hasUserEditedForm && !isSampleFormState()){saveUnifiedProfileFromDoSo(readFormOpts());}},220);};dosoForm.addEventListener('input',scheduleAutoSave);dosoForm.addEventListener('change',function(e){if(e && e.target && e.target.id === 'doso-bang-th')return;scheduleAutoSave();});dosoForm.addEventListener('submit',function(e){e.preventDefault();if(formAutoSaveTimer){clearTimeout(formAutoSaveTimer);formAutoSaveTimer = null;}
const isSample = isSampleFormState();hasUserEditedForm = !isSample;if(!isSample)saveUnifiedProfileFromDoSo(readFormOpts());if(isSessionUnlocked()){runSingleEvaluation({fromUserAction: !isSample,forceLoading: true});}});}
if(compareForm){compareForm.addEventListener('submit',function(e){e.preventDefault();if(isSessionUnlocked()){runCompareEvaluation({forceLoading: true});}});}
global.addEventListener('storage',function(e){if(e && e.key && e.key !== 'vqv_active_chart' && e.key !== 'vqv_tuvi_profile' && e.key !== 'vqv_chart_cache')return;hasUserEditedForm = false;syncFormFromProfile();if(isSessionUnlocked() && activeMode === 'single'){runSingleEvaluation({fromUserAction: false,forceLoading: true});}});global.addEventListener('pageshow',function(e){const latest = pickLatestUnifiedProfile();if((e && e.persisted) || (latest && latest.updatedAt>lastHydratedUpdatedAt)){hasUserEditedForm = false;syncFormFromProfile();if(isSessionUnlocked() && activeMode === 'single'){runSingleEvaluation({fromUserAction: false,forceLoading: true});}}});const leftColEl = document.getElementById('doso-left-col');if(leftColEl && typeof ResizeObserver === 'function'){try{const obs = new ResizeObserver(function(){const hNow = Math.round(leftColEl.getBoundingClientRect().height);if(Math.abs(hNow-lastObservedLeftH)>=4)scheduleRebalanceOverflow();});obs.observe(leftColEl);}catch(e){}}
global.addEventListener('resize',function(){clearTimeout(resizeTimer);resizeTimer = setTimeout(function(){const vp = document.getElementById('tv-viewport');if(vp && vp.clientWidth !== lastFitW)fitMobileViewport();else scheduleRebalanceOverflow();},120);});if(global.VQV_AUTH_LOCK){const runCurrentMode = function(){removePreviewLockBanner();if(activeMode === 'compare'){runCompareEvaluation({forceLoading: true});}else{if(!hasUserEditedForm)syncFormFromProfile();runSingleEvaluation({fromUserAction: hasUserEditedForm,forceLoading: true});}};global.VQV_AUTH_LOCK.init({pageKey: 'do-so-tot-xau',lockCardId: 'doso-lock-card',lockFormId: 'doso-lock-form',passInputId: 'doso-pass-input',passToggleId: 'doso-pass-toggle',unlockBtnId: 'doso-unlock-btn',errorBoxId: 'doso-pass-error',workspaceId: 'doso-workspace',lockBtnId: 'doso-lock-btn',l2MountId: 'doso-l2-mount',statusBarId: 'doso-auth-status',onPreview: runCurrentMode,onUnlock: runCurrentMode,onLock: clearWorkspaceData});}}
if(document.readyState === 'loading'){document.addEventListener('DOMContentLoaded',initPage);}else{initPage();}
document.addEventListener('vqv:doso-board-ready',function(){if(currentR && isSessionUnlocked()){ensureBoardShell();paintBoardOnly();}});})(typeof window !== 'undefined' ? window : globalThis);
