// @ts-nocheck
// Home page scenes, ported from experiments/looks/site.js (the menus, the
// white-to-black fade and the monthly/yearly switch now live in
// scripts/header.ts, scripts/ink.ts and components/PlanCards.astro).
// Everything respects prefers-reduced-motion. Kept close to the original on
// purpose; each block says which section it drives.
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fm = (n) => (n < 0 ? "\u2212" : "") + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

import { initScreens } from "./screens";

export function initHome() {
initScreens();
const usd = (n) => fm(Math.round(n * 100) / 100), sgn = (v) => (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v) + "%";
const press = (list, b) => list.forEach((x) => x.setAttribute("aria-pressed", x === b));
// A slider's filled part runs from --z (its zero) to --f (its value).
const fill = (i, z = 0) => { i.style.setProperty("--f", ((i.value - i.min) / (i.max - i.min)) * 100 + "%"); i.style.setProperty("--z", z + "%"); };

// Hero: every 3.3 s the old line blurs away and the next one comes into focus, only while the hero is on screen
{ const l = $$(".hline>span"); let i = 0, seen = true; new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe($(".hero"));
  if (!still && l.length) setInterval(() => { if (!seen || document.hidden) return; const a = l[i], b = l[(i = (i + 1) % l.length)]; b.classList.add("cut"); b.classList.remove("out"); b.offsetWidth; b.classList.remove("cut"); a.classList.replace("on", "out"); setTimeout(() => b.classList.add("on"), 420); }, 3300); }

// Scroll scenes
const zoom = $(".zoom"), zf = $(".zf"), zi = $(".zi"), vs = $(".vs"), cost = $(".cost"), deck = $(".deck"), fcs = $$(".fc"), tabs = $$(".tabs a");
let step = -1, act = -1, raf = 0, held = false, V, shown;
if (cost) { V = JSON.parse(cost.dataset.v); shown = V[0]; }
function count(to) { const el = $("#num"); cancelAnimationFrame(raf); const a = shown, t0 = performance.now(); if (still) { shown = to; el.textContent = "$" + to; return; } const f = (t) => { const k = cl((t - t0) / 650), e = 1 - (1 - k) ** 3; shown = a + (to - a) * e; el.textContent = "$" + Math.round(shown); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
function setCost(i) {
  if (i === step) return; const from = step; step = i; const n = V.length, end = i === n - 1, tall = innerWidth > 900 ? "height" : "width";
  $$(".dt").forEach((d, k) => d.classList.toggle("on", k === i));
  $$(".sts button").forEach((b, k) => { b.classList.toggle("on", k <= i); b.classList.toggle("now", k === i);
    // A new column stands as tall as the last one, then the cost comes off the top
    if (!still && k && k <= i && k > from) { const A = b.style.getPropertyValue("--hi"), B = b.style.getPropertyValue("--lo"), o = { duration: 950, easing: "cubic-bezier(.3,.8,.2,1)", delay: (k - Math.max(from, 0) - 1) * 90, fill: "backwards" }; $(".lft", b).animate([{ [tall]: "0%" }, { [tall]: A, offset: 0.42 }, { [tall]: A, offset: 0.52 }, { [tall]: B }], o); $(".off1", b).animate([{ opacity: 0 }, { opacity: 0, offset: 0.42 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }], o); } });
  let left = V[0]; for (let k = 1; k <= Math.min(i, n - 2); k++) left += V[k]; count(Math.round(left * 100) / 100); $("#num").classList.toggle("k", end);
}
const deckH = () => fcs[0].offsetHeight + parseFloat(getComputedStyle(fcs[0]).marginBottom), deckTop = () => parseFloat(getComputedStyle(fcs[0]).top);
function draw() {
  const vh = innerHeight;
  if (!zoom) return;
  let r = zoom.getBoundingClientRect(); const p = cl(-r.top / (r.height - vh)); zf.style.setProperty("--p", cl((vh - r.top) / r.height)); if (!still) zi.style.setProperty("--y", -Math.max(0, zi.offsetHeight - zf.offsetHeight) * cl((p - 0.14) / 0.78));
  if (!held && !still) { r = vs.getBoundingClientRect(); setX(88 - (innerWidth < 700 ? 49 : 43) * cl((vh * 0.75 - r.top) / (vh * 0.7))); }
  r = cost.getBoundingClientRect(); setCost(cl(Math.floor(cl(-r.top / (r.height - vh)) * V.length), 0, V.length - 1));
  const h = deckH(), s = deckTop() - deck.getBoundingClientRect().top; if (!still) fcs.forEach((c, k) => c.style.setProperty("--c", k < fcs.length - 1 ? cl(s / h - k) : 0));
  const a = cl(Math.round(s / h), 0, fcs.length - 1); if (a !== act) { act = a; tabs.forEach((t, k) => (k === a ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"))); const t = tabs[a], box = t.parentNode; box.scrollTo({ left: t.offsetLeft - box.clientWidth / 2 + t.offsetWidth / 2, behavior: still ? "auto" : "smooth" }); }
}
function setX(v) { vs.style.setProperty("--x", v + "%"); $("input", vs).value = v; }
let q = 0; const ask = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("load", ask);
const glide = (top) => scrollTo({ top, behavior: still ? "auto" : "smooth" });


if (zoom) {
  const vi = $("input", vs); vi.oninput = () => { held = true; setX(vi.value); };
  $$(".sts button").forEach((b) => (b.onclick = () => glide(cost.getBoundingClientRect().top + scrollY + (cost.offsetHeight - innerHeight) * ((+b.dataset.i + 0.5) / V.length))));
  tabs.forEach((t, k) => (t.onclick = (e) => { e.preventDefault(); glide(deck.getBoundingClientRect().top + scrollY - deckTop() + k * deckH() + 2); }));
  // Trust: one stays open on wide screens; the checklist can be finished
  const ds = $$(".trs details"); ds.forEach((d) => $("summary", d).addEventListener("click", (e) => { if (d.open && innerWidth > 900) e.preventDefault(); }));
  // Stores
  const ms = $(".mst"), S = JSON.parse(ms.dataset.st), sb = $$(".st"), rate = { USD: 1, GBP: 1.27, EUR: 1.08 }; let cur = "USD", how = "s";
  const shops = () => { const on = S.map((_, i) => sb[i].getAttribute("aria-pressed") === "true"), w = (s) => (how === "e" ? 1 : s[how]), W = S.reduce((a, s, i) => a + (on[i] ? w(s) : 0), 0), c = (n, d = 2) => (n < 0 ? "\u2212" : "") + new Intl.NumberFormat("en-US", { style: "currency", currency: cur, minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(n) / rate[cur]), pt = S.map((s, i) => (on[i] ? (900 * w(s)) / W : 0)), af = S.map((s, i) => (on[i] ? s.p - pt[i] : 0)), tot = W ? af.reduce((a, b) => a + b, 0) : 0, sales = S.reduce((a, s, i) => a + (on[i] ? s.s : 0), 0), mx = Math.max(...af.map(Math.abs), 1), best = on.some(Boolean) ? S[af.indexOf(Math.max(...af.filter((_, i) => on[i])))].n : "", kept = rate[cur] * (tot / sales) * 100;
    $("#ms-t").textContent = c(tot); $("#ms-s").textContent = !W ? "Turn a store on to see a total." : `Your stores ${tot < 0 ? "lost" : "kept"} ${c(Math.abs(kept))} of every ${c(100 * rate[cur], 0)} in sales.${on.filter(Boolean).length > 1 ? " " + best + " earned the most." : ""}`;
    $$("#ms-b li").forEach((l, i) => { $(".br i", l).style.width = Math.max(0, (af[i] / mx) * 100) + "%"; $("b", l).textContent = on[i] ? c(af[i]) : "Off"; }); $$(".sc").forEach((e, i) => (e.textContent = on[i] ? "\u2212" + fm(pt[i]) + " shared costs" : "Not in the total")); $$(".flow path").forEach((p, i) => p.classList.toggle("no1", !on[i])); };
  sb.forEach((b) => (b.onclick = () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); shops(); }));
  [["#ms-c", (v) => (cur = v)], ["#ms-h", (v) => (how = v)]].forEach(([s, f]) => { const bs = $$(s + " button"); bs.forEach((b) => (b.onclick = () => { press(bs, b); f(b.dataset.v); shops(); })); }); shops();
  // Simulator: the same orders, so sales follow the price and fees follow the sales
  const B = { s: 13034.5, p: 5753, h: 1579.95, f: 528.19, a: 1904.1, o: 1899.7, k: 1369.56 }, si = $$(".sim .trk input"), so = $$(".sim .ctl output"), pb = $$(".pre button");
  const sim = () => { const [pr, co, sh, ad] = si.map((x) => +x.value), N = { s: B.s * (1 + pr / 100), p: B.p * (1 + co / 100), h: B.h * (1 + sh / 100), f: B.f * (1 + pr / 100), a: B.a * (1 + ad / 100), o: B.o }; N.k = N.s - N.p - N.h - N.f - N.a - N.o; const d = Math.round((N.k - B.k) * 100) / 100, M = Math.max(N.s, B.s); let run = 0, old = 0;
    si.forEach((x, i) => { fill(x, 50); so[i].textContent = sgn(+x.value); }); $("#s-k").textContent = usd(N.k);
    const e = $("#s-d"); e.textContent = d ? (d > 0 ? "+" : "\u2212") + usd(Math.abs(d)) : "No change"; e.className = d > 0 ? "up1" : d < 0 ? "dn1" : "";
    $$(".wf li").forEach((l) => { const k = l.dataset.k, place = (el, v, r) => { const lo = k === "s" ? 0 : k === "k" ? Math.min(0, v) : r - v; el.style.left = cl((lo / M) * 100, 0, 100) + "%"; el.style.width = (Math.abs(v) / M) * 100 + "%"; }; place($("i", l), N[k], run); place($("u", l), B[k], old); if (k === "s") { run = N.s; old = B.s; } else { run -= N[k]; old -= B[k]; } $("b", l).textContent = usd(k === "s" || k === "k" ? N[k] : -N[k]); l.classList.toggle("mv", Math.abs(N[k] - B[k]) > 0.005); });
    const each = (N.s - N.p - N.h - N.f) / 224, need = each > 0 ? (B.k + N.a + N.o) / each : Infinity, gap = Math.round((1 - need / 224) * 100);
    $("#s-x").textContent = !d ? "Move a slider, or choose a question, to see every step change." : N.k < 0 ? `This store would lose ${usd(-N.k)}. Its costs would be higher than its sales.` : d > 0 ? `You could sell ${gap}% fewer orders and still keep what you keep today.` : need === Infinity ? "Every order would lose money." : `You would need ${-gap}% more orders to keep what you keep today.`;
    const key = si.map((x) => x.value).join(); pb.forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === key)); $("#s-r").hidden = key === "0,0,0,0"; };
  si.forEach((x) => (x.oninput = sim)); $$(".sim .trk button").forEach((b) => (b.onclick = () => { const x = $("input", b.parentNode); x.value = +x.value + +b.dataset.d; sim(); })); pb.forEach((b) => (b.onclick = () => { const on = b.getAttribute("aria-pressed") === "true"; b.dataset.v.split(",").forEach((v, i) => (si[i].value = on ? 0 : v)); sim(); })); $("#s-r").onclick = () => { si.forEach((x) => (x.value = 0)); sim(); }; sim();
  // Integrations: icons swell near the pointer, and the chosen one is wired to Optifin
  const comb = $(".comb"), its = $$("button.it", comb), ch = $$(".chips button"), det = $("#hb-d"), wire = $(".wire path"), hub = $(".it.me", comb); let pick1 = its.find((i) => i.getAttribute("aria-pressed") === "true"), touched = still;
  const mid = (e) => { let x = e.offsetWidth / 2, y = $(".lo", e).offsetTop + $(".lo", e).offsetHeight / 2, n = e; while (n !== comb) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return [x, y]; };
  const join = () => { const [a, b] = mid(pick1), [c, d] = mid(hub); wire.setAttribute("d", `M${a} ${b}Q${(a + c) / 2 + (d - b) * 0.18} ${(b + d) / 2 - (c - a) * 0.18} ${c} ${d}`); };
  const show = (b) => { if (b === pick1 && det.dataset.on) return; pick1 = b; det.dataset.on = 1; press(its, b); const [ic, t] = det.children, s = b.dataset.s, txt = $(".vis", b).textContent, at = txt.lastIndexOf(". "); ic.replaceWith($(".lo", b).cloneNode(true)); t.children[0].textContent = $("b", b).textContent; t.children[1].textContent = txt.slice(at + 2, -1); t.children[1].dataset.s = s; t.children[2].textContent = txt.slice(0, at + 1); if (!still) t.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" }); join(); };
  const swell = (x, y) => [...its, hub].forEach((e) => { const [a, b] = mid(e), k = x === null ? 0 : Math.max(0, 1 - Math.hypot(a - x, b - y) / (e.offsetWidth * 2.1)); e.style.setProperty("--k", (k * k * (3 - 2 * k)).toFixed(3)); });
  const stop = () => { if (!touched) { touched = true; det.setAttribute("aria-live", "polite"); } };
  its.forEach((b) => { b.onclick = b.onfocus = () => { stop(); show(b); }; b.onpointerenter = (e) => { if (e.pointerType === "mouse") { stop(); show(b); } }; });
  if (!still) { comb.onpointermove = (e) => { if (e.pointerType !== "mouse") return; const r = comb.getBoundingClientRect(); swell(e.clientX - r.left, e.clientY - r.top); }; comb.onpointerleave = () => swell(null); }
  ch.forEach((b) => (b.onclick = () => { stop(); press(ch, b); const row = b.parentNode; row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: still ? "auto" : "smooth" }); const on = (i) => !b.dataset.c || i.dataset.c === b.dataset.c; its.forEach((i) => i.classList.toggle("dim", !on(i))); if (!on(pick1)) show(its.find(on)); }));
  // Until someone takes over, show a few tools in turn while the section is on screen
  const tour = ["Shopify Payments", "Meta Ads", "Printful", "PayPal", "ShipStation", "Gelato", "Google Ads"].map((n) => its.find((i) => $("b", i).textContent === n)); let tn = 0, seen = false;
  new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.4 }).observe(comb); const tick = setInterval(() => { if (touched) return clearInterval(tick); if (seen && !document.hidden) show(tour[tn++ % tour.length]); }, 2600);
  join(); addEventListener("resize", join); addEventListener("load", join); document.fonts?.ready.then(join);
  // Free calculators: the same formulas as the pages they open (src/pages/tools)
  const fi = ["p", "c", "s", "a"].map((k) => $("#f-" + k)), fb = $$("#f-b i"), x2 = (n) => n.toFixed(2) + "\u00d7";
  const sale = () => { const [p, c, s, a] = fi.map((i) => +i.value), f = p * 0.029 + 0.3, cm = p - c - s - f, k = cm - a, cut = cm - p * 0.1; fi.forEach((i) => { fill(i); i.closest(".ctl").querySelector("output").textContent = "$" + i.value; });
    const R = { m: ((k / p) * 100).toFixed(1).replace("-", "\u2212") + "%", cm: fm(cm), f: fm(f), u: c ? Math.round(((p - c) / c) * 100).toString().replace("-", "\u2212") + "%" : "\u2014", d: cm <= 0 ? "Loses money" : cut <= 0 ? "Not possible" : "+" + Math.round((cm / cut - 1) * 100) + "%", r: cm > 0 ? x2(p / cm) : "Not possible", o: a ? x2((p - c - s - f) / a).replace("-", "\u2212") : "No ads", l: a ? ((cm * 2) / a).toFixed(2).replace("-", "\u2212") + " : 1" : "No ads" };
    $$("[data-f]").forEach((e) => { e.textContent = R[e.dataset.f]; e.classList.toggle("long", R[e.dataset.f].length > 9); }); $("#f-w").textContent = k < 0 ? "You lose" : "You keep"; $("#f-k").textContent = fm(Math.abs(k)); $("#f-k").classList.toggle("ls1", k < 0); [c, s, f, a, Math.max(0, k)].forEach((v, i) => (fb[i].style.flex = v + " 1 0")); };
  fi.forEach((i) => (i.oninput = sale)); sale();
}
draw();
}
