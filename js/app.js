(function(){
"use strict";
const KEY = "rahnegasht-health-demo-v2";
const clone = o => JSON.parse(JSON.stringify(o));
let S;
function load(){ try{ const r = localStorage.getItem(KEY); S = r ? JSON.parse(r) : clone(SEED); }catch(e){ S = clone(SEED); } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
load();

/* ---------- helpers ---------- */
const FA = "۰۱۲۳۴۵۶۷۸۹";
const fa = v => String(v).replace(/\d/g, d => FA[d]).replace(/\./g, "٫");
const $ = s => document.querySelector(s);
const view = $("#view"), nav = $("#nav"), dock = $("#dock"), overlay = $("#overlay");
const P = id => S.patients.find(p => p.id === id);
const me = () => P(S.me);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const last = a => a[a.length-1];
const nowFa = () => { const d = new Date(); return fa(String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")); };
const honor = p => (p.gender === "m" ? "آقای " : "خانم ") + p.name;

const I = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6 6 0 0 1 3.5 6"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  chart:'<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
  spark:'<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  warn:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  back:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  more:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
  chev:'<path d="m15 6-6 6 6 6"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  msg:'<path d="M4 5h16v11H8l-4 4z"/>',
  pause:'<path d="M9 5v14M15 5v14"/>',
  play:'<path d="M7 4l13 8-13 8z"/>',
  send:'<path d="m21 3-9 18-2-8-8-2z"/><path d="m21 3-11 10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  activity:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  apple:'<path d="M12 7c-2-2-7-1.5-7 4 0 4 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-5 5-9 0-5.5-5-6-7-4z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  download:'<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
  moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'
};
const ic = (n, s) => `<svg class="icon" viewBox="0 0 24 24" ${s?`style="width:${s}px;height:${s}px"`:""}>${I[n]||""}</svg>`;
const av = (p, cls="") => `<div class="avatar ${cls}" style="background:radial-gradient(circle at 30% 30%,${p.color}cc,${p.color})">${p.initial}</div>`;

function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2300); }

function sheet(html, onMount){
  overlay.innerHTML = `<div class="ov-bg"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  overlay.querySelector(".ov-bg").onclick = closeSheet;
  onMount && onMount(overlay.querySelector(".sheet"));
}
function closeSheet(){ overlay.innerHTML = ""; }

function topbar(title, sub, opts={}){
  return `<div class="top">
    <button class="icon-btn" data-back>${ic("back")}</button>
    <div class="ttl"><h2>${title}</h2>${sub?`<p>${sub}</p>`:""}</div>
    ${opts.right || `<button class="icon-btn" data-more>${ic("more")}</button>`}
  </div>`;
}

/* ---------- navigation ---------- */
const NAVS = {
  d:[ ["home","خانه","home"], ["patients","بیماران","users"], ["visit","ویزیت","mic"], ["reports","گزارش‌ها","chart"] ],
  p:[ ["home","خانه","home"], ["coach","مربی","spark"], ["plan","برنامه","clip"], ["profile","پرونده","user"] ]
};
const SIDE = {
  d:[ ["home","داشبورد"],["visit","دستیار ویزیت"],["draft/p1","پیش‌نویس هوشمند"],["patient/p1","پرونده بیمار"],["patients","فهرست بیماران"],["reports","گزارش‌ها"],["alerts","هشدارها"],["forms","پرسشنامه‌ها"] ],
  p:[ ["home","خانه بیمار"],["coach","مربی هوشمند"],["plan","برنامه هفتگی"],["profile","پرونده من"] ]
};
function renderNav(role, active){
  nav.innerHTML = NAVS[role].map(([k,l,i]) => `<a href="#/${role}/${k}" class="${k===active?"on":""}">${ic(i)}<span>${l}</span></a>`).join("");
}
function renderSide(role, path){
  document.querySelectorAll("#roleSwitch button").forEach(b => b.classList.toggle("on", b.dataset.role === role));
  $("#sideLinks").innerHTML = SIDE[role].map(([k,l]) => `<a href="#/${role}/${k}" class="${path===k?"on":""}">${l}</a>`).join("");
}
document.querySelectorAll("#roleSwitch button").forEach(b => b.onclick = () => location.hash = `#/${b.dataset.role}/home`);
$("#resetBtn").onclick = () => { try{ localStorage.removeItem(KEY); }catch(e){} load(); toast("داده‌های نمونه بازنشانی شد"); route(); };

let cleanup = null;
function route(){
  if (cleanup) { cleanup(); cleanup = null; }
  closeSheet();
  const h = location.hash.replace(/^#\/?/, "") || "d/home";
  const [role, page, arg] = h.split("/");
  const r = role === "p" ? "p" : "d";
  dock.innerHTML = ""; view.classList.remove("has-dock");
  const fn = (r === "d" ? D : PT)[page] || (r === "d" ? D.home : PT.home);
  const navKey = fn.nav || page;
  renderNav(r, navKey);
  nav.style.display = fn.noNav ? "none" : "";
  renderSide(r, arg ? page+"/"+arg : page);
  view.innerHTML = "";
  view.scrollTop = 0;
  fn(arg);
  view.querySelectorAll("[data-back]").forEach(b => b.onclick = () => history.length > 1 ? history.back() : (location.hash = `#/${r}/home`));
  view.querySelectorAll("[data-more]").forEach(b => b.onclick = () => moreMenu(r));
}
window.addEventListener("hashchange", route);

function moreMenu(r){
  sheet(`<h3>گزینه‌ها</h3>
    <div class="list glass" style="padding:0 14px">
      <a class="li" href="#/${r==="d"?"p":"d"}/home">${ic("users")}<div class="grow"><h4>رفتن به نمای ${r==="d"?"بیمار":"پزشک"}</h4></div></a>
      <a class="li" href="motion.html">${ic("play")}<div class="grow"><h4>شبیه‌سازی موشن ویزیت با AI</h4><p>از صدای بیمار تا داشبورد پزشک</p></div></a>
      <a class="li" href="https://products.rahnegasht.com/#home" target="_blank" rel="noopener">${ic("spark")}<div class="grow"><h4>محصولات رهنگاشت</h4><p>products.rahnegasht.com</p></div></a>
      <a class="li" id="mReset">${ic("logout")}<div class="grow"><h4>بازنشانی داده‌های نمونه</h4></div></a>
    </div>`, s => { s.querySelector("#mReset").onclick = () => $("#resetBtn").click(); s.querySelectorAll("a[href^='#'],a[href$='.html']").forEach(a => a.onclick = closeSheet); });
}

/* ---------- charts ---------- */
function lineChart(vals, labels, opts={}){
  const W = 320, H = 130, pad = 10;
  const mn = Math.min(...vals) - (opts.padMin||2), mx = Math.max(...vals) + (opts.padMax||2);
  const x = i => pad + i * (W - pad*2) / (vals.length - 1);
  const y = v => H - pad - (v - mn) / (mx - mn) * (H - pad*2);
  let d = `M${x(0)},${y(vals[0])}`;
  for (let i = 1; i < vals.length; i++){ const cx = (x(i-1)+x(i))/2; d += ` C${cx},${y(vals[i-1])} ${cx},${y(vals[i])} ${x(i)},${y(vals[i])}`; }
  const area = d + ` L${x(vals.length-1)},${H} L${x(0)},${H} Z`;
  const grid = [0.33,0.66].map(f => `<line x1="0" x2="${W}" y1="${H*f}" y2="${H*f}" stroke="#d9d6ea" stroke-width="1"/>`).join("");
  const second = opts.second ? (() => {
    const v2 = opts.second; let d2 = `M${x(0)},${y(v2[0])}`;
    for (let i = 1; i < v2.length; i++){ const cx = (x(i-1)+x(i))/2; d2 += ` C${cx},${y(v2[i-1])} ${cx},${y(v2[i])} ${x(i)},${y(v2[i])}`; }
    return `<path d="${d2}" fill="none" stroke="#38b6c6" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  })() : "";
  const lx = x(vals.length-1), ly = y(last(vals));
  const lbls = labels.map((l,i) => i % 2 === 0 ? `<span>${l}</span>` : "").join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="overflow:visible" preserveAspectRatio="none">
    <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8b7cf6" stop-opacity=".35"/><stop offset="1" stop-color="#8b7cf6" stop-opacity="0"/></linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#lg)"/><path d="${d}" fill="none" stroke="#6d5ce6" stroke-width="2.5"/>${second}
    <circle cx="${lx}" cy="${ly}" r="6" fill="#fff" stroke="#6d5ce6" stroke-width="2.5"/></svg>
    <div class="row between tiny muted" style="margin-top:8px;direction:ltr">${labels.filter((_,i)=>i%2===0).map(l=>`<span>${l}</span>`).join("")}</div>`;
}
function ring(pct, size=76, stroke=8, color="#fff", track="rgba(255,255,255,.25)"){
  const r = (size - stroke)/2, c = 2*Math.PI*r;
  return `<svg width="${size}" height="${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c*pct/100} ${c}"/></svg>`;
}
function donut(parts){
  const size = 130, stroke = 22, r = (size-stroke)/2, c = 2*Math.PI*r;
  const total = parts.reduce((a,b) => a + b.v, 0); let off = 0;
  const segs = parts.map(p => { const len = c * p.v / total; const s = `<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${stroke}" stroke-dasharray="${len-2} ${c}" stroke-dashoffset="${-off}"/>`; off += len; return s; }).join("");
  return `<div style="position:relative;width:${size}px;height:${size}px;flex-shrink:0"><svg width="${size}" height="${size}" style="transform:rotate(-90deg)">${segs}</svg><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b style="font-size:20px">${fa(S.patients.length*31)}</b><div class="tiny muted">بیمار فعال</div></div></div></div>`;
}

/* ================= DOCTOR ================= */
const D = {};

D.home = function(){
  const st = S.todayStats; const pct = Math.round(st.done/st.total*100);
  const follow = ["p1","p2","p3","p6"].map(P);
  const newForms = S.forms.filter(f => f.isNew).length;
  const urgent = S.alerts.filter(a => a.level === "bad").length;
  view.innerHTML = `
  <div class="top">
    <div class="greet">${`<div class="avatar" style="background:radial-gradient(circle at 30% 30%,#4a4580,#25214d)">${S.doctor.initial}</div>`}<div><p>صبح بخیر،</p><h2>${S.doctor.name}</h2></div></div>
    <div class="row"><button class="icon-btn" id="srch">${ic("search")}</button><button class="icon-btn" id="ntf">${ic("bell")}<span class="dot"></span></button></div>
  </div>
  <div class="hero">
    <div class="row between"><b style="font-size:15px">ویزیت‌های امروز</b><span class="pill-w">${S.doctor.today}</span></div>
    <div class="row" style="margin-top:14px;align-items:baseline"><span class="big">${fa(st.done)}</span><span style="opacity:.9">از ${fa(st.total)} ویزیت انجام شد</span></div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="row between"><span class="row" style="gap:6px;font-size:13px">${ic("spark",16)} ${fa(st.pendingSummaries)} خلاصه‌ی ویزیت منتظر تأیید</span><button class="btn-w" id="review">بررسی</button></div>
  </div>
  <div class="sec-title"><h3>دسترسی سریع</h3></div>
  <div class="quick">
    <a class="glass q" href="#/d/visit"><div class="qi purple">${ic("mic")}</div><div><h4>شروع ویزیت</h4><p>ضبط و خلاصه</p></div></a>
    <a class="glass q" href="#/d/patients"><div class="qi teal">${ic("file")}</div><div><h4>پرونده‌ها</h4><p>${fa(246)} بیمار</p></div></a>
    <a class="glass q" href="#/d/forms"><div class="qi green">${ic("clip")}</div><div><h4>پرسشنامه‌ها</h4><p>${fa(newForms)} پاسخ جدید</p></div></a>
    <a class="glass q" href="#/d/alerts"><div class="qi orange">${ic("warn")}</div><div><h4>هشدارها</h4><p>${fa(urgent)} مورد فوری</p></div></a>
  </div>
  <div class="sec-title"><h3>بیماران نیازمند پیگیری</h3><a href="#/d/patients">مشاهده همه</a></div>
  <div class="glass list">${follow.map(p => `
    <a class="li" href="#/d/patient/${p.id}">${av(p)}<div class="grow"><h4>${p.short} – ${fa(p.age)} ساله</h4><p>${p.flagNote}</p></div><span class="tag ${p.flag.tag}">${p.flag.text}</span><span class="chev">${ic("chev",18)}</span></a>`).join("")}
  </div>
  <div class="sec-title"><h3>نوبت‌های بعدی امروز</h3></div>
  <div class="glass list">${[["۱۴:۳۰","p4"],["۱۵:۰۰","p7"],["۱۵:۴۰","p5"]].map(([t,id]) => { const p = P(id); return `
    <div class="li"><div class="tag t-human" style="font-size:12px">${t}</div><div class="grow"><h4>${p.name}</h4><p>${p.conditions.join("، ")}</p></div><a class="btn btn-sm btn-glass" href="#/d/visit/${p.id}">${ic("mic",16)} شروع</a></div>`; }).join("")}
  </div>`;
  $("#review").onclick = () => reviewSheet();
  $("#srch").onclick = () => { location.hash = "#/d/patients"; setTimeout(() => { const i = $("#pSearch"); i && i.focus(); }, 60); };
  $("#ntf").onclick = () => sheet(`<h3>اعلان‌ها</h3><div class="glass list">${S.notifications.map(n => `<div class="li"><div class="qi purple" style="width:36px;height:36px;border-radius:12px;display:grid;place-items:center">${ic("bell",18)}</div><div class="grow"><h4 style="font-size:13px">${n.t}</h4><p>${n.s} · ${n.time}</p></div></div>`).join("")}</div>`);
};
function reviewSheet(){
  const pend = ["p1","p3","p5"].slice(0, S.todayStats.pendingSummaries).map(P);
  sheet(`<h3>خلاصه‌های منتظر تأیید</h3>${pend.length ? `<div class="glass list">${pend.map(p => `<a class="li" href="#/d/draft/${p.id}">${av(p)}<div class="grow"><h4>${p.short} – ${fa(p.age)} ساله</h4><p>پیش‌نویس هوشمند آماده است</p></div><span class="tag t-ai">AI</span></a>`).join("")}</div>` : `<div class="empty">همه‌ی خلاصه‌ها تأیید شده‌اند ✓</div>`}`,
    s => s.querySelectorAll("a").forEach(a => a.onclick = closeSheet));
}

/* patients list */
D.patients = function(){
  let filter = "all", q = "";
  view.innerHTML = `${topbar("بیماران", `${fa(246)} پرونده · ${fa(S.patients.length)} نمونه`)}
  <div class="glass search">${ic("search",18)}<input id="pSearch" placeholder="جست‌وجوی نام، شرایط یا شماره..."></div>
  <div class="filters" id="flt">
    <button data-f="all" class="on">همه</button><button data-f="t-bad">فوری</button><button data-f="t-warn">نیاز به پیگیری</button><button data-f="t-ok">در مسیر</button>
  </div>
  <div class="glass list" id="plist"></div>`;
  const draw = () => {
    const rows = S.patients.filter(p => (filter === "all" || p.statusTag === filter) && (!q || (p.name + p.conditions.join(" ") + p.job).includes(q)));
    $("#plist").innerHTML = rows.length ? rows.map(p => `<a class="li" href="#/d/patient/${p.id}">${av(p)}<div class="grow"><h4>${p.name}</h4><p>${fa(p.age)} ساله · ${p.conditions.join("، ")}</p></div><span class="tag ${p.statusTag}">${p.status}</span><span class="chev">${ic("chev",18)}</span></a>`).join("") : `<div class="empty">بیماری یافت نشد</div>`;
  };
  draw();
  $("#pSearch").oninput = e => { q = e.target.value.trim(); draw(); };
  $("#flt").onclick = e => { const b = e.target.closest("button"); if (!b) return; filter = b.dataset.f; $("#flt").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
};

/* patient record */
D.patient = function(id){
  const p = P(id) || P("p1");
  let metric = "weight";
  const M = {
    weight:{ label:"وزن", unit:"کیلو", vals:p.weight },
    bp:{ label:"فشار خون", unit:"mmHg", vals:p.sys, second:p.dia },
    waist:{ label:"دور شکم", unit:"سانتی‌متر", vals:p.waist }
  };
  view.innerHTML = `${topbar("پرونده بیمار")}
  <div class="glass card">
    <div class="row">${av(p,"av-lg")}<div class="grow"><h2 style="font-size:19px;font-weight:800">${p.call || p.name}</h2><p class="small muted">${fa(p.age)} ساله – ${p.job} – عضو از ${p.since}</p><span class="tag ${p.statusTag}" style="margin-top:6px">${p.status}</span></div></div>
    <div class="row" style="margin-top:14px;gap:8px">
      <a class="btn btn-sm btn-primary" style="flex:1.1" href="#/d/visit/${p.id}">${ic("mic",16)} ویزیت جدید</a>
      <button class="btn btn-sm btn-glass" style="flex:1" id="msgBtn">${ic("msg",16)} پیام</button>
      <button class="btn btn-sm btn-glass" style="flex:1" id="callBtn">${ic("phone",16)} تماس</button>
    </div>
  </div>
  <div class="glass card">
    <div class="seg" id="mseg"><button data-m="weight" class="on">وزن</button><button data-m="bp">فشار خون</button><button data-m="waist">دور شکم</button></div>
    <div id="mchart"></div>
  </div>
  <div class="glass card">
    <div class="row between"><h3 style="font-size:15px;font-weight:800">پایبندی این هفته</h3><b style="color:var(--p2)">${fa(p.adherence.total)}٪</b></div>
    <div class="stack"><i style="flex:${p.adherence.nutrition};background:var(--ok)"></i><i style="flex:${p.adherence.sleep};background:#38c3d3"></i><i style="flex:${p.adherence.activity};background:#e3893c"></i></div>
    ${[["تغذیه",p.adherence.nutrition,"var(--ok)"],["خواب",p.adherence.sleep,"#38c3d3"],["فعالیت",p.adherence.activity,"#e3893c"]].map(([n,v,c]) => `<div class="row between" style="padding:10px 0;border-bottom:1px solid rgba(120,110,170,.1)"><span class="row" style="gap:8px"><i class="dotc" style="background:${c}"></i><b style="font-size:14px">${n}</b></span><span class="small b">${fa(v)}٪</span></div>`).join("")}
  </div>
  <div class="glass card">
    <h3 style="font-size:15px;font-weight:800;margin-bottom:8px">شرایط و داروها</h3>
    <div class="chips">${p.conditions.map(c => `<span class="tag t-human">${c}</span>`).join("")}${p.meds.map(m => `<span class="tag t-gray">💊 ${m}</span>`).join("")}</div>
    <div class="row between small" style="margin-top:12px"><span class="muted">آخرین ویزیت</span><b>${p.lastVisit}</b></div>
    <div class="row between small" style="margin-top:6px"><span class="muted">ویزیت بعدی</span><b>${p.nextVisit}</b></div>
  </div>
  <div class="sec-title"><h3>سابقه‌ی ویزیت‌ها</h3><span class="tag t-gray">${fa(p.visits.length)} ویزیت</span></div>
  ${p.visits.map(v => `<div class="glass card"><div class="row between"><b style="font-size:14px">${v.type}</b><span class="tiny muted">${v.date}</span></div><p class="small" style="line-height:1.9;margin:8px 0">${v.summary}</p><span class="tag t-ok">${ic("check",12)} ${v.by}</span></div>`).join("")}`;
  const draw = () => {
    const m = M[metric], v = last(m.vals), first = m.vals[m.vals.length-4];
    const diff = metric === "bp" ? `${fa(last(p.sys))}/${fa(last(p.dia))}` : fa(v);
    const delta = v - first;
    $("#mchart").innerHTML = `<div class="row between" style="margin-bottom:6px"><div class="row" style="align-items:baseline;gap:6px"><b style="font-size:30px">${diff}</b><span class="small muted">${m.unit}</span></div><span class="tag ${delta>0?"t-bad":"t-ok"}">${delta>0?"+":"−"}${fa(Math.abs(Math.round(delta*10)/10))} نسبت به ۳ ماه پیش</span></div>${lineChart(m.vals, S.months, { second:m.second })}`;
  };
  draw();
  $("#mseg").onclick = e => { const b = e.target.closest("button"); if (!b) return; metric = b.dataset.m; $("#mseg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#callBtn").onclick = () => toast(`تماس با ${p.name} – ${p.phone} (نمونه)`);
  $("#msgBtn").onclick = () => sheet(`<h3>پیام به ${p.name}</h3><div class="field"><textarea id="mtxt">سلام ${p.first} عزیز، لطفاً این هفته فشار خون صبحگاهی را ثبت کنید.</textarea></div><button class="btn btn-primary btn-block" id="msend">${ic("send",18)} ارسال پیام</button>`,
    s => s.querySelector("#msend").onclick = () => { if (p.id === S.me){ S.doctorMsg = { text:s.querySelector("#mtxt").value, time:"امروز – " + nowFa() }; save(); } closeSheet(); toast("پیام برای بیمار ارسال شد"); });
};
D.patient.nav = "patients";

/* visit picker / live */
D.visit = function(id){
  if (!id){
    view.innerHTML = `${topbar("شروع ویزیت", "بیمار را انتخاب کنید")}
    <div class="banner"><div class="bi">${ic("shield",18)}</div><div>ضبط صدا فقط با رضایت بیمار انجام می‌شود و فایل صوتی پس از تأیید خلاصه حذف می‌شود.</div></div>
    <div class="glass list">${S.patients.map(p => `<a class="li" href="#/d/visit/${p.id}">${av(p)}<div class="grow"><h4>${p.name}</h4><p>${p.conditions.join("، ")}</p></div><span class="chev">${ic("mic",18)}</span></a>`).join("")}</div>`;
    return;
  }
  live(P(id) || P("p1"));
};
function live(p){
  nav.style.display = "none"; view.classList.add("has-dock");
  const script = S.transcript;
  let sec = 108, idx = 0, paused = false, ended = false;
  const bars = Array.from({length:34}, (_,i) => `<i style="height:${16+Math.round(Math.abs(Math.sin(i*1.7))*38)}px;animation-delay:${(i%7)*.09}s" class="${i>23?"dim":""}"></i>`).join("");
  view.innerHTML = `${topbar("دستیار ویزیت", `${p.short} – ویزیت پیگیری`)}
  <div class="glass card">
    <div class="row between"><span class="row" style="gap:8px"><span class="rec-dot" id="rdot"></span><b id="rstate">در حال ضبط</b></span><span class="timer" id="tmr">۰۱:۴۸</span></div>
    <div class="wave" id="wave">${bars}</div>
    <p class="tiny muted row" style="gap:6px">${ic("shield",14)} با رضایت بیمار – فایل صوتی پس از تأیید خلاصه حذف می‌شود</p>
  </div>
  <div class="chips"><span class="chip t-ok">${ic("check",13)} گفتار به متن</span><span class="chip t-ok">${ic("check",13)} تفکیک گوینده</span><span class="chip t-ai" id="extract">استخراج…</span></div>
  <div class="sec-title"><h3>متن زنده‌ی گفت‌وگو</h3><span class="small muted" id="cnt">۰ پیام</span></div>
  <div id="tx"></div><div id="typing"></div>`;
  dock.innerHTML = `<div class="dock"><button class="round" id="pz">${ic("pause")}</button><button class="btn btn-primary grow" id="endV">پایان ویزیت و ساخت خلاصه</button></div>`;
  const tx = $("#tx");
  const push = () => {
    if (idx >= script.length) { $("#typing").innerHTML = ""; $("#extract").innerHTML = `${ic("check",13)} ۳ یافته‌ی کلیدی`; $("#extract").className = "chip t-ok"; return; }
    const m = script[idx++];
    tx.insertAdjacentHTML("beforeend", `<div class="bubble ${m.who==="doc"?"b-doc":"b-pat"}"><div class="who">${m.who==="doc"?"پزشک":"بیمار"}<span>${fa(m.t)}</span></div>${m.text}</div>`);
    $("#cnt").textContent = fa(idx) + " پیام";
    view.scrollTo({ top: view.scrollHeight, behavior:"smooth" });
  };
  for (let i = 0; i < 4; i++) push();
  const t1 = setInterval(() => { if (!paused && !ended){ sec++; $("#tmr").textContent = fa(String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")); } }, 1000);
  const t2 = setInterval(() => { if (!paused && !ended){ $("#typing").innerHTML = idx < script.length ? `<div class="bubble ${script[idx].who==="doc"?"b-doc":"b-pat"}" style="width:70px"><div class="typing"><i></i><i></i><i></i></div></div>` : ""; setTimeout(() => { if (!paused) push(); }, 900); } }, 3200);
  cleanup = () => { clearInterval(t1); clearInterval(t2); };
  $("#pz").onclick = () => {
    paused = !paused;
    $("#pz").innerHTML = ic(paused ? "play" : "pause");
    $("#rdot").classList.toggle("paused", paused); $("#wave").classList.toggle("paused", paused);
    $("#rstate").textContent = paused ? "متوقف شده" : "در حال ضبط";
    toast(paused ? "ضبط متوقف شد" : "ضبط ادامه یافت");
  };
  $("#endV").onclick = () => {
    ended = true;
    $("#endV").innerHTML = `<span class="typing" style="padding:0"><i style="background:#fff"></i><i style="background:#fff"></i><i style="background:#fff"></i></span> در حال ساخت خلاصه…`;
    setTimeout(() => location.hash = `#/d/draft/${p.id}`, 1300);
  };
}
D.visit.noNav = false;

/* smart draft */
D.draft = function(id){
  const p = P(id) || P("p1");
  nav.style.display = "none"; view.classList.add("has-dock");
  const dr = S.draft;
  const rows = [["وزن (کیلو)", p.weight[p.weight.length-4], last(p.weight)], ["دور شکم (سانتی‌متر)", p.waist[p.waist.length-4], last(p.waist)], ["فشار خون", `${p.sys[p.sys.length-4]}/${p.dia[p.dia.length-4]}`, `${last(p.sys)}/${last(p.dia)}`]];
  const worse = (a,b) => parseFloat(b) > parseFloat(a);
  view.innerHTML = `${topbar("پیش‌نویس ویزیت", `${p.short} – ${fa(p.age)} ساله`)}
  <div class="banner"><div class="bi">${ic("shield",18)}</div><b>هیچ موردی بدون تأیید شما در پرونده ثبت نمی‌شود.</b></div>
  <div class="glass card"><div class="row between"><h3 style="font-size:15px;font-weight:800">شکایت اصلی</h3><span class="tag t-ok">از گفت‌وگو</span></div><p id="cc" style="font-size:14px;line-height:2;margin-top:8px">${dr.complaint}</p></div>
  <div class="glass card"><h3 style="font-size:15px;font-weight:800;margin-bottom:6px">مقایسه با ویزیت قبل</h3>
    <table class="tbl"><tr><th>شاخص</th><th>۳ ماه پیش</th><th>امروز</th></tr>
    ${rows.map(([n,a,b]) => `<tr><td>${n}</td><td>${fa(a)}</td><td class="${worse(a,b)?"up-bad":"down-ok"}">${fa(b)} ${worse(a,b)?"↑":"↓"}</td></tr>`).join("")}</table></div>
  <div class="glass card"><div class="row between"><h3 style="font-size:15px;font-weight:800">تشخیص‌های افتراقی پیشنهادی</h3><span class="tag t-ai">پیشنهاد AI</span></div>
    ${dr.differentials.map(d => `<div class="dx"><span class="bul"></span><div><h5>${d.name}</h5><p>${d.why}</p></div></div>`).join("")}</div>
  <div class="glass card"><div class="row between"><h3 style="font-size:15px;font-weight:800">برنامه‌ی پیشنهادی</h3><span class="tag t-human">قابل ویرایش</span></div>
    <div id="planList">${dr.plan.map((x,i) => `<label class="check"><input type="checkbox" data-i="${i}" ${x.on?"checked":""}><span class="box"></span><span>${x.t}</span></label>`).join("")}</div></div>
  <div class="glass card"><div class="row between"><h3 style="font-size:15px;font-weight:800">پیام خودکار به بیمار</h3><span class="tag t-auto t-gray">خودکار پس از تأیید</span></div><p class="small" style="line-height:1.9;margin-top:6px">«${p.first} عزیز، خلاصه‌ی ویزیت امروز و برنامه‌ی جدید در اپلیکیشن قابل مشاهده است. لطفاً آزمایش‌ها را تا پایان هفته انجام دهید.»</p></div>`;
  dock.innerHTML = `<div class="dock"><button class="btn btn-glass" style="flex:1" id="editB">ویرایش</button><button class="btn btn-primary" style="flex:1.3" id="okB">تأیید و ثبت در پرونده</button></div>`;
  $("#editB").onclick = () => {
    const cc = $("#cc"); const on = cc.isContentEditable;
    cc.contentEditable = on ? "false" : "true";
    if (!on){ cc.focus(); $("#editB").textContent = "پایان ویرایش"; toast("متن شکایت اصلی قابل ویرایش است"); }
    else { dr.complaint = cc.textContent.trim(); save(); $("#editB").textContent = "ویرایش"; toast("تغییرات ذخیره شد"); }
  };
  $("#okB").onclick = () => {
    const planTxt = [...view.querySelectorAll("#planList input")].filter(c => c.checked).map(c => dr.plan[c.dataset.i].t);
    dr.complaint = $("#cc").textContent.trim();
    p.visits.unshift({ date:"۲ آذر ۱۴۰۵", type:"ویزیت پیگیری", summary:`${dr.complaint} برنامه: ${planTxt.join("؛ ")}.`, by:"تأییدشده توسط پزشک" });
    p.lastVisit = "۲ آذر ۱۴۰۵";
    S.todayStats.pendingSummaries = Math.max(0, S.todayStats.pendingSummaries - 1);
    if (S.todayStats.done < S.todayStats.total) S.todayStats.done++;
    save(); toast("خلاصه تأیید و در پرونده ثبت شد ✓");
    setTimeout(() => location.hash = `#/d/patient/${p.id}`, 900);
  };
};
D.draft.nav = "visit";

/* alerts */
D.alerts = function(){
  view.innerHTML = `${topbar("هشدارها", "پایش خودکار بیماران")}
  ${S.alerts.length ? S.alerts.map(a => { const p = P(a.pid); return `
  <div class="glass card"><div class="row">${av(p)}<div class="grow"><div class="row between"><h4 style="font-size:14px;font-weight:800">${a.title}</h4><span class="tag ${a.level==="bad"?"t-bad":"t-warn"}">${a.level==="bad"?"فوری":"پیگیری"}</span></div><p class="small muted">${p.name} · ${a.time}</p></div></div>
    <p class="small" style="margin:10px 0;line-height:1.8">${a.note}</p>
    <div class="row" style="gap:8px"><a class="btn btn-sm btn-primary" style="flex:1" href="#/d/patient/${p.id}">مشاهده پرونده</a><button class="btn btn-sm btn-glass" style="flex:1" data-done="${a.id}">بررسی شد</button></div></div>`; }).join("") : `<div class="empty">هشدار فعالی وجود ندارد ✓</div>`}`;
  view.querySelectorAll("[data-done]").forEach(b => b.onclick = () => { S.alerts = S.alerts.filter(a => a.id !== b.dataset.done); save(); toast("هشدار بایگانی شد"); D.alerts(); bindBack(); });
};
D.alerts.nav = "home";
function bindBack(){ view.querySelectorAll("[data-back]").forEach(b => b.onclick = () => history.back()); view.querySelectorAll("[data-more]").forEach(b => b.onclick = () => moreMenu("d")); }

/* forms */
D.forms = function(){
  view.innerHTML = `${topbar("پرسشنامه‌ها", "پاسخ‌های بیماران با تحلیل خودکار")}
  <div class="sec-title" style="margin-top:4px"><h3>پاسخ‌های جدید</h3><span class="tag t-human">${fa(S.forms.filter(f=>f.isNew).length)} جدید</span></div>
  <div class="glass list">${S.forms.map(f => { const p = P(f.pid); return `<div class="li" data-f="${f.id}">${av(p)}<div class="grow"><h4>${f.name}</h4><p>${p.name} · ${f.time} · امتیاز ${f.score}</p></div><span class="tag ${f.tag}">${f.tagText}</span></div>`; }).join("")}</div>
  <div class="sec-title"><h3>ارسال پرسشنامه</h3></div>
  <div class="glass card"><div class="field"><label>بیمار</label><select id="fp">${S.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join("")}</select></div>
  <div class="field"><label>پرسشنامه</label><select id="fn"><option>PHQ-9 (افسردگی)</option><option>پرسشنامه‌ی خواب (PSQI)</option><option>پرسشنامه‌ی تغذیه</option><option>فعالیت بدنی (IPAQ)</option><option>پرسشنامه‌ی استرس (PSS)</option></select></div>
  <button class="btn btn-primary btn-block" id="fsend">${ic("send",18)} ارسال برای بیمار</button></div>`;
  $("#fsend").onclick = () => toast(`«${$("#fn").value}» برای ${P($("#fp").value).name} ارسال شد`);
  view.querySelectorAll("[data-f]").forEach(el => el.onclick = () => {
    const f = S.forms.find(x => x.id === el.dataset.f); const p = P(f.pid); f.isNew = false; save();
    sheet(`<h3>${f.name}</h3><div class="row" style="margin-bottom:12px">${av(p)}<div><b>${p.name}</b><p class="small muted">${f.time}</p></div></div>
      <div class="glass card"><div class="row between"><span class="muted small">امتیاز</span><b style="font-size:20px">${f.score}</b></div><div class="row between" style="margin-top:8px"><span class="muted small">تفسیر</span><span class="tag ${f.tag}">${f.tagText}</span></div></div>
      <div class="banner"><div class="bi">${ic("spark",18)}</div><div>تحلیل AI: ${f.tag==="t-bad"?"امتیاز بالاتر از آستانه‌ی ارجاع است؛ پیشنهاد می‌شود ویزیت زودتر برنامه‌ریزی شود.":"نتیجه در محدوده‌ی قابل‌قبول است؛ در ویزیت بعدی مرور شود."}</div></div>
      <a class="btn btn-primary btn-block" href="#/d/patient/${p.id}">مشاهده پرونده‌ی بیمار</a>`, s => s.querySelector("a").onclick = closeSheet);
  });
};
D.forms.nav = "home";

/* reports */
D.reports = function(){
  let period = "week";
  view.innerHTML = `${topbar("گزارش‌ها", "عملکرد کلینیک و نتایج سلامت", { right:`<button class="icon-btn" id="exp">${ic("download")}</button>` })}
  <div class="seg" id="pseg"><button data-p="week" class="on">هفته</button><button data-p="month">ماه</button><button data-p="season">فصل</button></div>
  <div id="rep"></div>`;
  const draw = () => {
    const R = S.reports[period]; const mx = Math.max(...R.visits, 1);
    const aiShare = R.visits.map(v => Math.round(v * R.accepted / 100));
    $("#rep").innerHTML = `
    <div class="hero" style="margin-bottom:14px">
      <div class="row between"><b>خلاصه‌ی ${R.label}</b><span class="pill-w">به‌روز: امروز ۰۷:۰۰</span></div>
      <div class="row" style="margin-top:12px;align-items:baseline;gap:8px"><span class="big">${fa(R.total)}</span><span>ویزیت انجام‌شده</span><span class="pill-w" style="margin-inline-start:auto">${R.totalDelta}</span></div>
      <p style="font-size:12.5px;opacity:.9;margin-top:10px;line-height:1.9">${ic("spark",14)} دستیار هوشمند در این بازه حدود ${fa(R.aiSaved)} ${R.aiSavedUnit} از زمان مستندسازی شما را صرفه‌جویی کرد.</p>
    </div>
    <div class="kpis">
      <div class="glass kpi"><p>میانگین زمان ویزیت</p><h3>${fa(R.avgMin)}<small style="font-size:12px;font-weight:500"> دقیقه</small></h3><span class="delta" style="color:var(--ok)">${R.avgMinDelta}</span></div>
      <div class="glass kpi"><p>پایبندی میانگین بیماران</p><h3>${fa(R.adherence)}٪</h3><span class="delta" style="color:var(--ok)">${R.adherenceDelta}</span></div>
      <div class="glass kpi"><p>خلاصه‌های تأییدشده بدون ویرایش</p><h3>${fa(R.accepted)}٪</h3><span class="delta" style="color:var(--ai)">دقت دستیار AI</span></div>
      <div class="glass kpi"><p>بیماران جدید</p><h3>${fa(R.newPatients)}</h3><span class="delta" style="color:var(--p2)">عضو برنامه شدند</span></div>
    </div>
    <div class="glass card">
      <div class="row between"><h3 style="font-size:15px;font-weight:800">روند ویزیت‌ها</h3><div class="row tiny muted" style="gap:10px"><span class="row" style="gap:4px"><i class="dotc" style="background:var(--p2)"></i>کل</span><span class="row" style="gap:4px"><i class="dotc" style="background:var(--ai)"></i>با خلاصه‌ی AI</span></div></div>
      <div class="bars">${R.visits.map((v,i) => `<div class="bc"><b>${fa(v)}</b><div style="display:flex;gap:3px;align-items:flex-end;height:100%;width:100%;justify-content:center"><i style="height:${v/mx*100}%"></i><i class="ai" style="height:${aiShare[i]/mx*100}%"></i></div><span>${R.labels[i]}</span></div>`).join("")}</div>
    </div>
    <div class="glass card">
      <h3 style="font-size:15px;font-weight:800;margin-bottom:12px">توزیع سطح خطر بیماران</h3>
      <div class="row" style="gap:18px">${donut(S.risk)}<div class="legend">${S.risk.map(r => `<div><i class="dotc" style="background:${r.c}"></i><span class="grow">${r.label}</span><b>${fa(r.v)}٪</b></div>`).join("")}</div></div>
    </div>
    <div class="glass card">
      <h3 style="font-size:15px;font-weight:800">شایع‌ترین تشخیص‌ها</h3>
      ${S.diagnoses.map((d,i) => `<div class="hbar"><div class="hl"><span>${d.n}</span><b>${fa(d.v)}٪</b></div><div class="ht"><i style="width:${d.v/S.diagnoses[0].v*100}%;background:${["#6d5ce6","#8b7cf6","#38b6c6","#e3a33c","#2e8b57"][i]}"></i></div></div>`).join("")}
    </div>
    <div class="glass card">
      <h3 style="font-size:15px;font-weight:800;margin-bottom:4px">نتایج سلامت</h3>
      ${S.outcomes.map(o => `<div class="row between" style="padding:11px 0;border-bottom:1px solid rgba(120,110,170,.1)"><span class="small">${o.n}</span><span class="tag ${o.tag}" style="font-size:12px">${o.v}</span></div>`).join("")}
    </div>
    <div class="glass card">
      <h3 style="font-size:15px;font-weight:800;margin-bottom:6px">پایبندی بیماران فعال</h3>
      ${S.patients.slice().sort((a,b) => b.adherence.total - a.adherence.total).map(p => `<div class="hbar"><div class="hl"><span>${p.name}</span><b>${fa(p.adherence.total)}٪</b></div><div class="ht"><i style="width:${p.adherence.total}%;background:${p.adherence.total>=70?"var(--ok)":p.adherence.total>=50?"#e3a33c":"var(--bad)"}"></i></div></div>`).join("")}
    </div>
    <div class="row" style="gap:10px"><button class="btn btn-glass" style="flex:1" id="csv">${ic("download",18)} خروجی CSV</button><button class="btn btn-primary" style="flex:1" id="prt">${ic("print",18)} چاپ / PDF</button></div>`;
    $("#csv").onclick = exportCSV; $("#prt").onclick = () => printReport(R);
  };
  draw();
  $("#pseg").onclick = e => { const b = e.target.closest("button"); if (!b) return; period = b.dataset.p; $("#pseg").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#exp").onclick = exportCSV;
};
function exportCSV(){
  const rows = [["نام","سن","وضعیت","شرایط","وزن","فشار خون","دور شکم","پایبندی٪","آخرین ویزیت"]].concat(
    S.patients.map(p => [p.name, p.age, p.status, p.conditions.join(" / "), last(p.weight), `${last(p.sys)}/${last(p.dia)}`, last(p.waist), p.adherence.total, p.lastVisit]));
  const csv = "﻿" + rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type:"text/csv;charset=utf-8" })); a.download = "arbabi-report-sample.csv"; a.click();
  toast("فایل CSV گزارش دانلود شد");
}
function printReport(R){
  let el = document.getElementById("printArea"); if (el) el.remove();
  el = document.createElement("div"); el.id = "printArea"; el.dir = "rtl";
  el.innerHTML = `<h2>گزارش ${R.label} – ${S.doctor.name}</h2><p>کل ویزیت‌ها: ${fa(R.total)} · میانگین زمان: ${fa(R.avgMin)} دقیقه · پایبندی: ${fa(R.adherence)}٪ · دقت AI: ${fa(R.accepted)}٪</p><br><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%;font-size:12px"><tr><th>بیمار</th><th>وضعیت</th><th>وزن</th><th>فشار</th><th>پایبندی</th></tr>${S.patients.map(p => `<tr><td>${p.name}</td><td>${p.status}</td><td>${fa(last(p.weight))}</td><td>${fa(last(p.sys))}/${fa(last(p.dia))}</td><td>${fa(p.adherence.total)}٪</td></tr>`).join("")}</table><p style="margin-top:20px;font-size:11px;color:#888">داده‌ها نمونه است – گروه مشاوره مارکتینگ رهنگاشت</p>`;
  document.body.appendChild(el); window.print(); setTimeout(() => el.remove(), 500);
}

/* ================= PATIENT ================= */
const PT = {};

PT.home = function(){
  const p = me(); const done = S.goals.filter(g => g.done).length; const pct = Math.round(done / S.goals.length * 100);
  view.innerHTML = `
  <div class="top"><div class="greet">${av(p)}<div><p>سلام ${p.first}،</p><h2>امروز چطورید؟</h2></div></div><button class="icon-btn" id="pn">${ic("bell")}<span class="dot"></span></button></div>
  <div class="hero">
    <div class="row between"><div><p style="font-size:13px;opacity:.9">برنامه‌ی امروز</p><h3 style="font-size:21px;font-weight:800;margin-top:6px">${fa(done)} از ${fa(S.goals.length)} هدف انجام شد</h3></div><div class="ring">${ring(pct)}<span>${fa(pct)}٪</span></div></div>
    <div class="pill-w row" style="margin-top:16px;padding:10px 14px;border-radius:14px;gap:8px;font-size:12.5px">${ic("cal",16)} ویزیت بعدی: ${p.nextVisit} – ${S.doctor.name}</div>
  </div>
  <div class="sec-title"><h3>اهداف امروز</h3></div>
  <div class="glass list" id="goals"></div>
  <div class="glass card" style="margin-top:14px">
    <div class="row between"><div class="row"><div class="avatar" style="width:36px;height:36px;font-size:15px;background:radial-gradient(circle at 30% 30%,#4a4580,#25214d)">${S.doctor.initial}</div><div><b style="font-size:14px">پیام ${S.doctor.name}</b><p class="tiny muted">${S.doctorMsg.time}</p></div></div><span class="tag t-human">از طرف پزشک</span></div>
    <p style="font-size:14px;line-height:2;margin-top:10px">${esc(S.doctorMsg.text)}</p>
  </div>
  <div class="glass card"><div class="row between"><b>آخرین شاخص‌ها</b><a class="small" style="color:var(--p2);text-decoration:none;font-weight:600" href="#/p/profile">جزئیات</a></div>
    <div class="row" style="margin-top:12px;text-align:center">${[["وزن",fa(last(p.weight)),"کیلو"],["فشار",`${fa(last(p.sys))}/${fa(last(p.dia))}`,"mmHg"],["دور شکم",fa(last(p.waist)),"سانتی‌متر"]].map(([a,b,c]) => `<div class="grow"><p class="tiny muted">${a}</p><b style="font-size:18px">${b}</b><p class="tiny muted">${c}</p></div>`).join("")}</div></div>`;
  drawGoals();
  $("#pn").onclick = () => sheet(`<h3>اعلان‌ها</h3><div class="glass list"><div class="li">${ic("heart",20)}<div class="grow"><h4 style="font-size:13px">یادآوری ثبت فشار خون صبحگاهی</h4><p>امروز ۰۸:۰۰</p></div></div><div class="li">${ic("msg",20)}<div class="grow"><h4 style="font-size:13px">پیام جدید از ${S.doctor.name}</h4><p>${S.doctorMsg.time}</p></div></div><div class="li">${ic("cal",20)}<div class="grow"><h4 style="font-size:13px">ویزیت بعدی: ${p.nextVisit}</h4><p>یادآوری</p></div></div></div>`);
};
function drawGoals(){
  const el = $("#goals"); if (!el) return;
  el.innerHTML = S.goals.map(g => `<div class="goal"><div class="gi qi ${g.color}">${ic(g.icon)}</div><div class="grow"><h4>${g.title}</h4><p style="color:${g.done?"var(--ok)":"var(--muted)"}">${g.note}</p></div>${g.done ? `<div class="done-c" data-g="${g.id}">${ic("check",16)}</div>` : g.action === "bp" ? `<button class="btn btn-sm btn-primary" data-bp>${ic("plus",16)} ثبت</button>` : `<div class="todo-c" data-g="${g.id}"></div>`}</div>`).join("");
  el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const g = S.goals.find(x => x.id === b.dataset.g); g.done = !g.done; g.note = g.done ? "انجام شد" : "هنوز انجام نشده"; save(); PT.home(); bindBack(); });
  el.querySelectorAll("[data-bp]").forEach(b => b.onclick = bpSheet);
}
function bpSheet(after){
  sheet(`<h3>ثبت فشار خون صبحگاهی</h3><p class="small muted" style="margin-bottom:12px">پنج دقیقه آرام بنشینید و سپس اندازه بگیرید.</p>
    <div class="two"><div class="field"><label>سیستولیک (بالا)</label><input id="bs" type="number" inputmode="numeric" value="138"></div><div class="field"><label>دیاستولیک (پایین)</label><input id="bd" type="number" inputmode="numeric" value="88"></div></div>
    <div class="field"><label>ضربان قلب (اختیاری)</label><input id="bh" type="number" inputmode="numeric" placeholder="مثلاً ۷۴"></div>
    <button class="btn btn-primary btn-block" id="bsave">ذخیره</button>`, s => s.querySelector("#bsave").onclick = () => {
      const sy = +s.querySelector("#bs").value, di = +s.querySelector("#bd").value; if (!sy || !di) return toast("مقادیر را وارد کنید");
      const p = me(); p.sys[p.sys.length-1] = sy; p.dia[p.dia.length-1] = di;
      const g = S.goals.find(x => x.action === "bp"); if (g){ g.done = true; g.note = `ثبت شد – ${fa(sy)}/${fa(di)}`; }
      save(); closeSheet();
      toast(sy >= 140 || di >= 90 ? "ثبت شد – مقدار بالاتر از هدف است و به پزشک اطلاع داده شد" : "فشار خون ثبت شد ✓");
      if (typeof after === "function") after(sy, di); else { PT.home(); bindBack(); }
    });
}

/* coach chat */
const RED = ["قفسه سینه","قفسه‌ی سینه","درد سینه","تنگی نفس","نفسم","بی‌حسی","غش","بیهوش","سردرد شدید","خونریزی"];
function reply(t){
  if (RED.some(k => t.includes(k))) return { alert:true, text:"این علامت ممکن است جدی باشد. لطفاً همین حالا با اورژانس یا مطب تماس بگیرید. این مورد برای دکتر ره نگاشت هم ثبت شد." };
  if (/فشار/.test(t)) return { text:"عالی! برای ثبت فشار روی دکمه‌ی «ثبت فشار خون» بزنید. بهتر است صبح، قبل از قهوه و بعد از ۵ دقیقه استراحت اندازه بگیرید.", bp:true };
  if (/سردرد/.test(t)) return { text:"ممنون که گفتید. سردرد صبحگاهی را برای دکتر ره نگاشت در پرونده ثبت کردم. لطفاً همین حالا فشارتان را اندازه بگیرید.", bp:true };
  if (/بهتر/.test(t)) return { text:"خیلی خوشحالم! اگر دوباره تکرار شد حتماً به من بگویید. یادتان نرود امروز ۲۰ دقیقه پیاده‌روی بعد از ناهار." };
  if (/خواب|خسته/.test(t)) return { text:"برای خواب بهتر: امشب نمایشگرها را ساعت ۲۲:۳۰ خاموش کنید و بعد از ساعت ۴ عصر کافئین نخورید. می‌خواهید یادآوری تنظیم کنم؟" };
  if (/غذا|شام|ناهار|صبحانه|خوردم|رژیم/.test(t)) return { text:"پیشنهاد امروز: نصف بشقاب سبزی، یک‌چهارم پروتئین و یک‌چهارم برنج یا نان. شام را قبل از ساعت ۸ بخورید." };
  if (/پیاده|ورزش|قدم/.test(t)) return { text:"آفرین! پیاده‌روی بعد از غذا به کنترل قند کمک زیادی می‌کند. هدف این هفته: ۲۰ تا ۳۰ دقیقه در روز." };
  if (/دارو|قرص|دوز/.test(t)) return { text:"من دارو تجویز یا دوز آن را تغییر نمی‌دهم. سؤال شما را برای دکتر ره نگاشت می‌فرستم تا پاسخ دهند." };
  return { text:"متوجه شدم. این را در یادداشت‌های شما برای ویزیت بعدی ثبت کردم. سؤال دیگری دارید؟" };
}
PT.coach = function(){
  nav.style.display = "none"; view.classList.add("has-dock");
  view.innerHTML = `<div class="top"><button class="icon-btn" data-back>${ic("back")}</button>
    <div class="row grow" style="justify-content:flex-start;gap:10px"><div class="avatar" style="background:radial-gradient(circle at 30% 30%,#2b8fa0,#1d2c58)">${ic("spark",20)}</div><div><h2 style="font-size:17px;font-weight:800">مربی سلامت</h2><p class="tiny muted row" style="gap:4px"><i class="dotc" style="background:var(--ok);width:7px;height:7px"></i> زیر نظر دکتر ره نگاشت</p></div></div>
    <button class="icon-btn" data-more>${ic("more")}</button></div>
  <div class="banner" style="background:rgba(255,255,255,.6);border-color:#fff;color:var(--ink)"><div class="bi" style="color:var(--ai)">${ic("shield",18)}</div><div class="small">مربی تشخیص نمی‌دهد و دارو تجویز نمی‌کند؛ موارد مهم به پزشک شما ارجاع می‌شود.</div></div>
  <div style="text-align:center;margin-bottom:12px"><span class="tag t-gray">امروز</span></div>
  <div id="chat"></div><div id="ctyp"></div>
  <div class="qr" id="qr"><button>ثبت فشار خون</button><button>سردردم بهتر است</button><button>دیشب بد خوابیدم</button><button>برای شام چی بخورم؟</button><button>امروز ۳۰ دقیقه پیاده‌روی کردم</button></div>`;
  dock.innerHTML = `<div class="dock"><input class="chat-input" id="cin" placeholder="پیام خود را بنویسید..."><button class="round" id="cmic" style="color:var(--p2)">${ic("mic")}</button><button class="send" id="csend">${ic("send",20)}</button></div>`;
  const chat = $("#chat");
  const bubble = m => {
    if (m.alert) return `<div class="alertc"><h4>${ic("warn",18)} علائم هشدار</h4><p>${m.text}</p><div class="row" style="gap:8px"><button class="btn btn-sm btn-primary" style="flex:1.2" data-call="مطب">${ic("phone",16)} تماس با مطب</button><button class="btn btn-sm btn-glass" style="flex:1;color:var(--bad)" data-call="اورژانس ۱۱۵">اورژانس ۱۱۵</button></div></div>`;
    return `<div class="bubble ${m.who==="me"?"b-me":"b-bot"}">${esc(m.text)}<div class="b-time">${m.time}</div></div>${m.bp ? `<div style="margin:-4px 0 12px"><button class="btn btn-sm btn-glass" data-bpc>${ic("heart",16)} ثبت فشار خون</button></div>` : ""}`;
  };
  const drawAll = () => {
    if (S.chat.length === 1) S.chat.push(
      { who:"me", text:"هنوز نه. راستش امروز صبح کمی سردرد داشتم.", time:"۰۸:۱۴" },
      { who:"bot", text:"ممنون که گفتید. سردرد صبحگاهی را برای دکتر ره نگاشت در پرونده ثبت کردم. لطفاً همین حالا فشارتان را اندازه بگیرید.", time:"۰۸:۱۴" },
      { who:"bot", alert:true, text:"اگر درد قفسه‌ی سینه، تنگی نفس یا سردرد ناگهانی و شدید دارید، منتظر نمانید.", time:"۰۸:۱۴" });
    chat.innerHTML = S.chat.map(bubble).join("");
    bindChat(); setTimeout(() => view.scrollTop = view.scrollHeight, 30);
  };
  const bindChat = () => {
    chat.querySelectorAll("[data-call]").forEach(b => b.onclick = () => toast(`تماس با ${b.dataset.call} (نمونه)`));
    chat.querySelectorAll("[data-bpc]").forEach(b => b.onclick = () => bpSheet((sy,di) => { addMsg({ who:"me", text:`فشارم ${fa(sy)} روی ${fa(di)} بود.`, time:nowFa() }); botSay(sy >= 140 || di >= 90 ? { text:`ممنون. ${fa(sy)}/${fa(di)} کمی بالاتر از هدف است و برای دکتر ره نگاشت علامت‌گذاری شد. فردا صبح دوباره اندازه بگیرید.` } : { text:`عالی! ${fa(sy)}/${fa(di)} در محدوده‌ی خوبی است. ثبت شد ✓` }); }));
  };
  const addMsg = m => { S.chat.push(m); save(); chat.insertAdjacentHTML("beforeend", bubble(m)); bindChat(); view.scrollTo({ top:view.scrollHeight, behavior:"smooth" }); };
  const botSay = r => {
    $("#ctyp").innerHTML = `<div class="bubble b-bot" style="width:70px"><div class="typing"><i></i><i></i><i></i></div></div>`;
    view.scrollTo({ top:view.scrollHeight, behavior:"smooth" });
    setTimeout(() => { $("#ctyp").innerHTML = ""; addMsg(Object.assign({ who:"bot", time:nowFa() }, r)); }, 1100);
  };
  const send = t => {
    t = (t || "").trim(); if (!t) return;
    if (t === "ثبت فشار خون") return bpSheet((sy,di) => { addMsg({ who:"me", text:`فشارم ${fa(sy)} روی ${fa(di)} بود.`, time:nowFa() }); botSay(sy >= 140 || di >= 90 ? { text:`${fa(sy)}/${fa(di)} کمی بالاتر از هدف است و برای دکتر ره نگاشت علامت‌گذاری شد.` } : { text:`عالی! ${fa(sy)}/${fa(di)} در محدوده‌ی خوبی است ✓` }); });
    addMsg({ who:"me", text:t, time:nowFa() }); $("#cin").value = ""; botSay(reply(t));
  };
  drawAll();
  $("#csend").onclick = () => send($("#cin").value);
  $("#cin").onkeydown = e => { if (e.key === "Enter") send(e.target.value); };
  $("#qr").onclick = e => { const b = e.target.closest("button"); if (b) send(b.textContent); };
  $("#cmic").onclick = () => toast("ورودی صوتی در نسخه‌ی نمونه شبیه‌سازی شده است");
};

/* weekly plan */
PT.plan = function(){
  const pl = S.plan; let day = pl.today; let tab = "activity";
  const key = d => "plan-" + d;
  S.planDone = S.planDone || {};
  view.innerHTML = `${topbar("برنامه‌ی هفتگی", "تنظیم‌شده توسط دکتر ره نگاشت")}
  <div class="glass card" style="padding:8px"><div class="row" style="gap:4px" id="days">${pl.days.map((d,i) => `<div class="day ${i===day?"on":""}" data-d="${i}">${d.slice(0,1)}<b>${fa(i+1)}</b></div>`).join("")}</div></div>
  <div class="seg" id="tabs">${Object.entries(pl.sections).map(([k,v]) => `<button data-t="${k}" class="${k===tab?"on":""}">${v.title}</button>`).join("")}</div>
  <div class="glass card" id="items"></div>
  <div class="glass card"><div class="row between"><b>پیشرفت هفته</b><span class="tag t-ai">هدف: ۸۰٪</span></div><div class="bars" style="height:110px">${pl.days.map((d,i) => { const h = i < pl.today ? [72,64,80,58,66,70,75][i] : i === pl.today ? 45 : 6; return `<div class="bc"><i style="height:${h}%;${i>day?"background:#dcd9ec":""}"></i><span>${d.slice(0,1)}</span></div>`; }).join("")}</div></div>`;
  const draw = () => {
    const sec = pl.sections[tab]; const k = key(day) + tab; const done = S.planDone[k] || [];
    $("#items").innerHTML = `<div class="row between" style="margin-bottom:6px"><b style="color:${sec.color}">${sec.title} · ${pl.days[day]}</b><span class="tiny muted">${fa(done.length)} از ${fa(sec.items.length)}</span></div>` +
      sec.items.map((t,i) => `<label class="check"><input type="checkbox" data-i="${i}" ${done.includes(i)?"checked":""}><span class="box"></span><span>${t}</span></label>`).join("");
    $("#items").querySelectorAll("input").forEach(c => c.onchange = () => {
      const arr = S.planDone[k] = S.planDone[k] || []; const i = +c.dataset.i;
      c.checked ? arr.push(i) : arr.splice(arr.indexOf(i), 1); save(); draw();
      if (arr.length === sec.items.length) toast("همه‌ی موارد این بخش انجام شد 👏");
    });
  };
  draw();
  $("#days").onclick = e => { const b = e.target.closest(".day"); if (!b) return; day = +b.dataset.d; $("#days").querySelectorAll(".day").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.t; $("#tabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
};

/* patient profile */
PT.profile = function(){
  const p = me(); let metric = "weight";
  const M = { weight:{ label:"وزن", unit:"کیلو", vals:p.weight }, bp:{ label:"فشار", unit:"mmHg", vals:p.sys, second:p.dia }, waist:{ label:"دور شکم", unit:"سانتی‌متر", vals:p.waist } };
  view.innerHTML = `${topbar("پرونده‌ی من")}
  <div class="glass card"><div class="row">${av(p,"av-lg")}<div class="grow"><h2 style="font-size:19px;font-weight:800">${p.name}</h2><p class="small muted">${fa(p.age)} ساله · عضو از ${p.since}</p><span class="tag t-human" style="margin-top:6px">پزشک: ${S.doctor.name}</span></div></div></div>
  <div class="glass card"><div class="seg" id="ms"><button data-m="weight" class="on">وزن</button><button data-m="bp">فشار خون</button><button data-m="waist">دور شکم</button></div><div id="mc"></div></div>
  <div class="sec-title"><h3>خلاصه‌ی ویزیت‌ها</h3></div>
  ${p.visits.map(v => `<div class="glass card"><div class="row between"><b style="font-size:14px">${v.type}</b><span class="tiny muted">${v.date}</span></div><p class="small" style="line-height:1.9;margin-top:8px">${v.summary}</p></div>`).join("")}
  <div class="sec-title"><h3>آزمایش‌ها</h3></div>
  <div class="glass list">${[["قند ناشتا","۱۱۲ mg/dL","t-warn","بالاتر از نرمال"],["HbA1c","۵٫۹٪","t-warn","محدوده‌ی پیش‌دیابت"],["تری‌گلیسرید","۱۸۰ mg/dL","t-warn","بالا"],["کلسترول HDL","۴۲ mg/dL","t-ok","قابل‌قبول"]].map(([a,b,c,d]) => `<div class="li"><div class="grow"><h4>${a}</h4><p>شهریور ۱۴۰۵</p></div><b class="small">${b}</b><span class="tag ${c}">${d}</span></div>`).join("")}</div>
  <div class="sec-title"><h3>حریم خصوصی و رضایت‌ها</h3></div>
  <div class="glass card">
    <label class="check"><input type="checkbox" checked><span class="box"></span><span>اجازه‌ی ضبط صدای ویزیت برای ساخت خلاصه</span></label>
    <label class="check"><input type="checkbox" checked><span class="box"></span><span>اشتراک داده‌های ثبت‌شده با پزشک</span></label>
    <label class="check"><input type="checkbox"><span class="box"></span><span>استفاده‌ی ناشناس از داده‌ها برای پژوهش</span></label>
    <p class="tiny muted row" style="gap:6px;margin-top:6px">${ic("lock",14)} داده‌های شما رمزنگاری‌شده نگهداری می‌شوند.</p>
  </div>
  <a class="btn btn-glass btn-block" href="#/d/home">${ic("users",18)} رفتن به نمای پزشک</a>
  <a class="btn btn-block" style="margin-top:10px;background:linear-gradient(135deg,#1d2c58,#1d8fa0);color:#fff" href="https://products.rahnegasht.com/#home" target="_blank" rel="noopener">${ic("spark",18)} محصولات رهنگاشت</a>`;
  const draw = () => { const m = M[metric]; $("#mc").innerHTML = `<div class="row" style="align-items:baseline;gap:6px;margin-bottom:6px"><b style="font-size:28px">${metric==="bp"?`${fa(last(p.sys))}/${fa(last(p.dia))}`:fa(last(m.vals))}</b><span class="small muted">${m.unit}</span></div>${lineChart(m.vals, S.months, { second:m.second })}`; };
  draw();
  $("#ms").onclick = e => { const b = e.target.closest("button"); if (!b) return; metric = b.dataset.m; $("#ms").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
};

/* clock */
const tick = () => { const c = $("#clock"); if (c) c.textContent = nowFa().replace(/^۰/, ""); };
tick(); setInterval(tick, 30000);

if (!location.hash) location.hash = "#/d/home"; else route();
})();
