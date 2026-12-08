/* SHOW_CV: set to true to show the "CV" links. cv.pdf stays in the repository either way. */
const SHOW_CV = false;

const PROFILE = {
  name: "Md. Alif Sheakh",
  email: "sheakhalif26@gmail.com",
  scholar: "https://scholar.google.com/citations?user=RIADH4EAAAAJ&hl=en",
  orcid: "https://orcid.org/0009-0006-5845-5210",
  researchgate: "https://www.researchgate.net/profile/Md-Alif-Sheakh",
  linkedin: "https://www.linkedin.com/in/alifsheakh/",
  ieee: "https://ieeexplore.ieee.org/author/37089849924",
  github: "https://github.com/alifsheakh"
};
const SVG = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ARROW = SVG('<path d="M5 12h14M13 6l6 6-6 6"/>');
const EXT = SVG('<path d="M7 17 17 7M8 7h9v9"/>');
const I = {
  moon: SVG('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  sun: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  menu: SVG('<path d="M4 8h16M4 16h16"/>'),
  close: SVG('<path d="M6 6l12 12M18 6 6 18"/>'),
  pause: SVG('<path d="M9 6v12M15 6v12"/>'),
  play: SVG('<path d="M8 5l11 7-11 7z"/>'),
  mail: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')
};
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const store = { get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };

/* Looping motion (ticker, rotating line) can be paused; the choice is remembered. */
const Motion = { paused: store.get("as-paused")==="1", subs: [],
  on(f){ this.subs.push(f); },
  set(p){ this.paused = p; store.set("as-paused", p?"1":"0"); root.classList.toggle("paused", p); this.subs.forEach(f => f(p)); } };
root.classList.toggle("paused", Motion.paused);

(function layout(){
  const here = (location.pathname.split("/").pop() || "index.html").replace(".html","") || "index";
  const pages = [["index","Home"],["research","Research"],["publications","Publications"],["about","About"],["contact","Contact"]];

  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to Content";

  const bar = document.createElement("header");
  bar.className = "bar";
  bar.innerHTML = `<div class="wrap">
    <a class="logo" href="index.html"><img src="assets/logo.svg" alt="" width="36" height="36"><span class="nm">Md. Alif Sheakh<small>Machine Learning · Medical AI</small></span></a>
    <nav aria-label="Main"><ul class="links" id="links">${pages.map(([h,t],i)=>`<li><a href="${h}.html"${here===h?' aria-current="page"':""}><sup aria-hidden="true">0${i+1}</sup>${t}</a></li>`).join("")}</ul></nav>
    <div class="tools">
      <button class="round theme-btn" id="theme" type="button">${I.moon.replace("<svg",'<svg class="i-moon"')}${I.sun.replace("<svg",'<svg class="i-sun"')}</button>
      ${SHOW_CV ? `<a class="pill-btn" href="cv.pdf" target="_blank" rel="noopener noreferrer">CV ${EXT}</a>` : `<a class="pill-btn" href="mailto:${PROFILE.email}">${I.mail} Email Alif</a>`}
      <button class="round menu-btn" id="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="links">${I.menu}</button>
    </div></div>`;
  const prog = document.createElement("div");
  prog.className = "progress"; prog.setAttribute("aria-hidden","true");
  document.body.prepend(skip, prog, bar);

  const foot = document.createElement("footer");
  foot.className = "foot";
  const ext = ' target="_blank" rel="noopener noreferrer"';
  foot.innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} Md. Alif Sheakh · Queensland, Australia</span>
    <button type="button" class="foot-pause" data-pause></button>
    <nav aria-label="Profiles"><a href="mailto:${PROFILE.email}">Email</a><a href="${PROFILE.scholar}"${ext}>Scholar</a><a href="${PROFILE.orcid}"${ext}>ORCID</a><a href="${PROFILE.ieee}"${ext}>IEEE Xplore</a><a href="${PROFILE.researchgate}"${ext}>ResearchGate</a><a href="${PROFILE.linkedin}"${ext}>LinkedIn</a><a href="${PROFILE.github}"${ext}>GitHub</a></nav></div>`;
  document.body.append(foot);

  if(!SHOW_CV) document.querySelectorAll(".cv-link").forEach(el => el.remove());
  document.querySelectorAll("main svg, .closing svg").forEach(s => s.setAttribute("aria-hidden","true"));

  const onScroll = () => { const h = root.scrollHeight - innerHeight; prog.style.transform = `scaleX(${h>0 ? scrollY/h : 0})`; };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();

  const links = document.getElementById("links"), menu = document.getElementById("menu");
  const setOpen = open => {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.innerHTML = open ? I.close : I.menu;
  };
  menu.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.addEventListener("click", e => { if(e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => { if(e.key==="Escape" && links.classList.contains("open")){ setOpen(false); menu.focus(); } });
  matchMedia("(min-width: 921px)").addEventListener("change", e => { if(e.matches) setOpen(false); });

  const theme = document.getElementById("theme");
  const syncTheme = () => { const light = root.getAttribute("data-theme")==="light";
    theme.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme"); theme.setAttribute("aria-pressed", String(light)); };
  syncTheme();
  theme.addEventListener("click", () => {
    const light = root.getAttribute("data-theme")==="light";
    if(light) root.removeAttribute("data-theme"); else root.setAttribute("data-theme","light");
    store.set("as-theme", light ? "dark" : "light"); syncTheme();
  });

  document.querySelectorAll("[data-pause]").forEach(b => {
    if(reduce){ b.remove(); return; }
    const paint = () => { b.innerHTML = (Motion.paused ? I.play : I.pause) + (Motion.paused ? "Play Animations" : "Pause Animations"); b.setAttribute("aria-pressed", String(Motion.paused)); };
    paint(); b.addEventListener("click", () => Motion.set(!Motion.paused)); Motion.on(paint);
  });
})();

/* reveal on scroll; anything already on screen after 1.2s is shown regardless */
function reveal(scope=document){
  const els = scope.querySelectorAll(".rv:not(.in), .gate:not(.in), .htl:not(.in)");
  if(reduce || !("IntersectionObserver" in window)){ els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:0, rootMargin:"0px 0px -8% 0px"});
  els.forEach(el => io.observe(el));
}
if(!reduce) root.classList.add("js-reveal");
reveal();
setTimeout(() => document.querySelectorAll(".rv, .gate, .htl").forEach(e => { if(e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); }), 1200);

/* odometer: each digit is a column of 0-9 that rolls to its value; screen readers get the plain number */
function countTo(el, target){
  if(target==null || !el) return;
  const txt = Number(target).toLocaleString();
  el.setAttribute("aria-label", txt); el.classList.add("od");
  if(reduce){ el.textContent = txt; return; }
  const prev = [...el.querySelectorAll(".od-c")].map(c => c.dataset.v);
  const fresh = !prev.length;
  el.innerHTML = [...txt].map((ch,i) => /\d/.test(ch)
    ? `<span class="od-d" aria-hidden="true"><span class="od-c" data-v="${ch}" style="--n:${fresh?0:(prev[i]??0)};transition-delay:${i*60}ms">${"0123456789".split("").map(d=>`<span>${d}</span>`).join("")}</span></span>`
    : `<span class="od-s" aria-hidden="true">${ch}</span>`).join("");
  requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll(".od-c").forEach(c => c.style.setProperty("--n", c.dataset.v))));
}

/* rotating "Works on" line; stops while motion is paused */
function swapper(box, every=3400){
  if(!box) return;
  const items=[...box.children]; let i=0, timer=0;
  items.forEach((s,k) => s.setAttribute("aria-hidden", String(k!==0)));
  items[0].classList.add("on");
  const run = () => { clearInterval(timer); if(reduce || Motion.paused) return;
    timer = setInterval(() => { items[i].classList.remove("on"); items[i].setAttribute("aria-hidden","true"); i=(i+1)%items.length; items[i].classList.add("on"); items[i].setAttribute("aria-hidden","false"); }, every); };
  Motion.on(run); run();
}

/* hero name enters letter by letter; screen readers get the whole name from aria-label */
document.querySelectorAll(".hero h1 .w > span").forEach((sp, li) => {
  if(reduce) return;
  const text = sp.textContent; sp.textContent = ""; sp.setAttribute("aria-hidden","true");
  [...text].forEach((ch, i) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = ch === " " ? " " : ch; s.style.animationDelay = (0.15 + li*0.35 + i*0.045) + "s"; sp.append(s); });
});

/* section headings reveal word by word */
document.querySelectorAll(".sh h2").forEach(h => {
  if(reduce) return;
  const walk = node => [...node.childNodes].forEach(n => {
    if(n.nodeType === 3){ const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => { if(!w) return; if(/^\s+$/.test(w)){ frag.append(w); return; } const s=document.createElement("span"); s.className="wd"; s.textContent=w; frag.append(s); });
      n.replaceWith(frag); }
    else if(n.nodeType === 1) walk(n);
  });
  walk(h);
  h.querySelectorAll(".wd").forEach((w,i) => w.style.transitionDelay = (i*0.06)+"s");
});
(function(){
  const heads = document.querySelectorAll(".sh");
  if(!("IntersectionObserver" in window) || reduce){ heads.forEach(h=>h.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -10% 0px"});
  heads.forEach(h => io.observe(h));
  setTimeout(() => heads.forEach(h => { if(h.getBoundingClientRect().top < innerHeight) h.classList.add("in"); }), 1200);
})();

/* mouse only: buttons lean toward the pointer, the photo tilts, cards light up under it */
if(!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches){
  document.querySelectorAll(".btn, .pill-btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r=b.getBoundingClientRect(); b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.25}px`; });
    b.addEventListener("pointerleave", () => b.style.translate="");
  });
  const t = document.querySelector(".photo-frame");
  if(t){ const host = t.closest(".hv") || t;
    host.addEventListener("pointermove", e => { const r=host.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; t.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`; });
    host.addEventListener("pointerleave", () => t.style.transform=""); }
  document.addEventListener("pointermove", e => { const c=e.target.closest && e.target.closest(".lc"); if(c){ const r=c.getBoundingClientRect(); c.style.setProperty("--mx",(e.clientX-r.left)+"px"); c.style.setProperty("--my",(e.clientY-r.top)+"px"); } }, {passive:true});
}

/* cursor ring that names the action on cards ("Read", "Open"); the system cursor stays visible */
(function cursor(){
  if(reduce || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const mk = cls => { const d=document.createElement("div"); d.className=cls; d.setAttribute("aria-hidden","true"); document.body.append(d); return d; };
  const dot=mk("cur"), ring=mk("cur-ring"), label=mk("cur-label");
  let mx=-100, my=-100, rx=mx, ry=my, raf=0;
  const loop = () => { rx+=(mx-rx)*.18; ry+=(my-ry)*.18; ring.style.transform=`translate(${rx}px,${ry}px)`; raf = (Math.abs(mx-rx)+Math.abs(my-ry) > .3) ? requestAnimationFrame(loop) : 0; };
  addEventListener("pointermove", e => {
    if(e.pointerType!=="mouse") return;
    root.classList.add("has-cursor");
    mx=e.clientX; my=e.clientY;
    dot.style.transform=`translate(${mx}px,${my}px)`; label.style.transform=`translate(${mx}px,${my}px)`;
    if(!raf) raf=requestAnimationFrame(loop);
  }, {passive:true});
  document.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
  document.addEventListener("pointerover", e => {
    const el = e.target.closest ? e.target : null; if(!el) return;
    ring.classList.toggle("hover", !!el.closest("a,button,.lc,.fp,.row,.bd,input,select"));
    const card = el.closest(".lc,.fp,.bd,.pe h3 a"), row = el.closest(".row");
    label.textContent = card ? "Read" : row ? "Open" : "";
    label.classList.toggle("show", !!(card||row));
  });
  addEventListener("pointerdown", () => ring.classList.add("down"));
  addEventListener("pointerup", () => ring.classList.remove("down"));
})();

/* topic ticker speeds up with scrolling and runs backwards when you scroll up */
(function tickerVelocity(){
  const tr = document.querySelector(".marq .tr");
  if(!tr || reduce || !tr.getAnimations) return;
  let last = scrollY, rate = 1, target = 1, raf = 0;
  const step = () => { rate += (target-rate)*.08; target += (1-target)*.05;
    const an = tr.getAnimations()[0]; if(an) an.playbackRate = rate;
    raf = Math.abs(rate-1) > .01 || Math.abs(target-1) > .01 ? requestAnimationFrame(step) : 0; };
  addEventListener("scroll", () => { const d = scrollY - last; last = scrollY; target = Math.max(-4, Math.min(5, 1 + d*.12)); if(!raf) raf = requestAnimationFrame(step); }, {passive:true});
})();

/* one tooltip shared by every chart mark, for hover and keyboard focus */
const Tip = { el:null,
  show(html, x, y){ if(!this.el){ this.el = document.createElement("div"); this.el.className = "tip"; this.el.setAttribute("aria-hidden","true"); document.body.append(this.el); }
    this.el.innerHTML = html; this.el.classList.add("on");
    const w = this.el.offsetWidth, h = this.el.offsetHeight;
    this.el.style.left = Math.max(8, Math.min(innerWidth-w-8, x-w/2)) + "px"; this.el.style.top = Math.max(8, y-h-12) + "px"; },
  hide(){ if(this.el) this.el.classList.remove("on"); } };
function bindTips(scope){
  scope.querySelectorAll("[data-tip]").forEach(el => {
    const at = e => { const r = el.getBoundingClientRect(); Tip.show(el.dataset.tip, e && e.clientX!=null ? e.clientX : r.left+r.width/2, r.top); };
    el.addEventListener("pointermove", at); el.addEventListener("focus", () => at());
    el.addEventListener("pointerleave", () => Tip.hide()); el.addEventListener("blur", () => Tip.hide());
  });
}

/* hero photo is revealed by a scan line sweeping top to bottom, like an X-ray or MRI pass;
   pointing at the photo sends one more soft scan across it (at most once every 2.5s) */
function scanReveal(frame){
  const box = frame && frame.querySelector(".photo-in");
  if(!box || reduce) return;
  const line = document.createElement("span");
  line.className = "scanline"; line.setAttribute("aria-hidden","true");
  box.append(line);
  box.classList.add("scanning");
  line.addEventListener("animationend", () => { box.classList.remove("scanning","rescan"); });
  let last = performance.now();
  box.addEventListener("pointerenter", e => {
    if(e.pointerType!=="mouse" || box.classList.contains("scanning") || box.classList.contains("rescan") || performance.now()-last < 2500) return;
    last = performance.now(); void line.offsetWidth; box.classList.add("rescan");
  });
}

/* papers orbit the photo: one dot per published paper, oldest at the top going clockwise,
   sized by citations, filled when he is first author. Arrow keys move between dots; Enter opens one. */
function paperOrbit(host, pubs){
  if(!host) return;
  const list = pubs.filter(p => p.type!=="review" && p.year).sort((a,b) => a.year-b.year || (a.date||"").localeCompare(b.date||"") || a.title.localeCompare(b.title));
  if(!list.length){ host.innerHTML = ""; return; }
  const max = Math.max(1, ...list.map(p => p.cites||0)), active = host.querySelector("a.on");
  const keep = active ? active.dataset.k : null;
  host.innerHTML = `<div class="orbit-ring">${list.map((p,i) => {
    const ang = i/list.length*360, size = p.cites!=null ? 7 + Math.sqrt((p.cites||0)/max)*13 : 9, k = p.doi||p.title;
    const tip = `<b>${esc(p.title)}</b><br>${esc(p.venue)} · ${p.year}${p.cites!=null?` · ${p.cites} citations`:""}`;
    return `<a class="pdot${isFirst(p)?" first":""}" href="${p.doi?"https://doi.org/"+p.doi:"publications.html"}" target="_blank" rel="noopener noreferrer"
      tabindex="-1" data-k="${esc(k)}" data-tip="${esc(tip)}" aria-label="${esc(p.title)}, ${p.year}${p.cites!=null?", "+p.cites+" citations":""}"
      style="--a:${ang}deg;--s:${size.toFixed(1)}px;--i:${i}"></a>`; }).join("")}</div>`;
  const dots = [...host.querySelectorAll(".pdot")];
  let cur = Math.max(0, dots.findIndex(d => d.dataset.k===keep));
  dots[cur].tabIndex = 0;
  const go = n => { dots[cur].tabIndex = -1; cur = (n+dots.length)%dots.length; dots[cur].tabIndex = 0; dots[cur].focus(); };
  host.onkeydown = e => {
    if(e.key==="ArrowRight"||e.key==="ArrowDown"){ e.preventDefault(); go(cur+1); }
    if(e.key==="ArrowLeft"||e.key==="ArrowUp"){ e.preventDefault(); go(cur-1); }
    if(e.key==="Home"){ e.preventDefault(); go(0); } if(e.key==="End"){ e.preventDefault(); go(dots.length-1); }
  };
  dots.forEach((d,i) => d.addEventListener("focus", () => { dots[cur].tabIndex=-1; cur=i; d.tabIndex=0; }));
  bindTips(host);
  requestAnimationFrame(() => host.classList.add("in"));
}

/* selected papers: on wide screens the section pins and the cards slide sideways as you scroll */
function pinCarousel(section){
  const track = section && section.querySelector(".track");
  if(!track) return;
  const mq = matchMedia("(min-width: 980px)"), bar = section.querySelector(".pin-bar i"), count = section.querySelector(".pin-count");
  let dist = 0;
  const cards = () => [...track.children];
  const measure = () => {
    if(!mq.matches || reduce){ section.style.height = ""; track.style.transform = ""; section.classList.remove("pinned"); return; }
    section.classList.add("pinned");
    dist = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
    section.style.height = (innerHeight + dist) + "px";
    update();
  };
  const update = () => {
    if(!section.classList.contains("pinned")) return;
    const top = section.getBoundingClientRect().top - 68, p = Math.max(0, Math.min(1, -top / Math.max(1, dist)));
    track.style.transform = `translate3d(${-p*dist}px,0,0)`;
    if(bar) bar.style.transform = `scaleX(${p})`;
    if(count){ const n = cards().length, k = Math.min(n, Math.round(p*(n-1))+1); count.textContent = `${String(k).padStart(2,"0")} / ${String(n).padStart(2,"0")}`; }
  };
  // keyboard: focusing a card scrolls the page so that card slides into view
  track.addEventListener("focusin", e => {
    if(!section.classList.contains("pinned")) return;
    const c = e.target.closest(".pc"); if(!c) return;
    const want = Math.max(0, Math.min(dist, c.offsetLeft - 32));
    scrollTo({top: section.offsetTop - 68 + want, behavior: "instant"});
  });
  addEventListener("scroll", update, {passive:true});
  addEventListener("resize", measure);
  mq.addEventListener("change", measure);
  measure();
  return measure;
}

/* hovering (or focusing) a paper title shows a small card with venue, year, citations and authorship */
const Preview = { el:null, t:0,
  show(p, x, y){
    if(!this.el){ this.el = document.createElement("div"); this.el.className = "pv"; this.el.setAttribute("aria-hidden","true"); document.body.append(this.el); }
    const abs = p.abstract ? esc(p.abstract.slice(0,170)) + (p.abstract.length>170?"…":"") : "";
    this.el.innerHTML = `<div class="pv-k"><span>${p.year} · ${LABEL[p.type]||""}</span>${p.cites!=null?`<span class="pv-c"><b>${p.cites}</b>Citations</span>`:""}</div>
      <div class="pv-v">${esc(p.venue||"")}</div>${isFirst(p)&&p.type!=="review"?'<div class="pv-f">First Author</div>':""}${abs?`<p>${abs}</p>`:""}`;
    this.move(x, y); this.el.classList.add("on");
  },
  move(x, y){ if(!this.el) return; const w = this.el.offsetWidth, h = this.el.offsetHeight;
    this.el.style.left = Math.min(innerWidth-w-12, x+18)+"px"; this.el.style.top = (y+h+24 > innerHeight ? y-h-14 : y+18)+"px"; },
  hide(){ clearTimeout(this.t); if(this.el) this.el.classList.remove("on"); }
};
function bindPreviews(scope, pubs){
  const byHref = new Map(pubs.filter(p=>p.doi).map(p => ["https://doi.org/"+p.doi, p]));
  scope.querySelectorAll("a[href^='https://doi.org/']").forEach(a => {
    if(a.dataset.pv || a.closest(".orbit-ring,.pc,.lc") || a.classList.contains("ab")) return;
    const p = byHref.get(a.getAttribute("href")); if(!p) return;
    a.dataset.pv = "1";
    a.addEventListener("pointerenter", e => { if(e.pointerType!=="mouse") return; clearTimeout(Preview.t); Preview.t = setTimeout(() => Preview.show(p, e.clientX, e.clientY), 120); });
    a.addEventListener("pointermove", e => Preview.move(e.clientX, e.clientY));
    a.addEventListener("pointerleave", () => Preview.hide());
    a.addEventListener("focus", () => { const r = a.getBoundingClientRect(); Preview.show(p, r.left, r.bottom); });
    a.addEventListener("blur", () => Preview.hide());
  });
}
