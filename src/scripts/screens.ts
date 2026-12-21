// @ts-nocheck
// App screen mock-ups (components/screens): the switches inside a screen,
// cohort colours, chart tooltips, the profit goal slider and the data
// checklist. Used by the home page and the feature pages. Ported from
// experiments/looks/site.js.
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fm = (n) => (n < 0 ? "\u2212" : "") + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const press = (list, b) => list.forEach((x) => x.setAttribute("aria-pressed", x === b));
// A slider's filled part runs from --z (its zero) to --f (its value).
const fill = (i, z = 0) => { i.style.setProperty("--f", ((i.value - i.min) / (i.max - i.min)) * 100 + "%"); i.style.setProperty("--z", z + "%"); };

export function initScreens() {
// Any "this or that" switch inside an app screen
$$(".ui .sg").forEach((g) => { const bs = $$("button", g), box = g.closest("[data-scope]"); bs.forEach((b) => (b.onclick = () => { press(bs, b); const v = b.dataset.v, fn = g.dataset.fn; if (fn) return FN[fn](v, box); const own = bs.map((x) => x.dataset.v); $$("[data-on]", box).forEach((e) => { if (own.includes(e.dataset.on)) e.hidden = e.dataset.on !== v; }); })); });
const FN = {
  loss: (v, b) => { const l = $$("details", b); l.forEach((d) => { d.hidden = v === "loss" && d.dataset.loss !== "1"; d.open = false; }); const f = l.find((d) => !d.hidden); if (f) f.open = true; },
  sort: (v, b) => { const box = $(".srt", b), l = $$(":scope>div", box), from = new Map(l.map((e) => [e, e.offsetTop])); l.sort((x, y) => y.dataset[v] - x.dataset[v]).forEach((e, i) => { box.append(e); $(".rk", e).textContent = i + 1; $(".br i", e).style.width = JSON.parse(e.dataset.x)["psm".indexOf(v)] + "%"; $(".vl", e).textContent = v === "m" ? e.dataset.m + "%" : fm(+e.dataset[v]); }); if (!still) l.forEach((e) => e.animate([{ transform: `translateY(${from.get(e) - e.offsetTop}px)` }, { transform: "none" }], { duration: 500, easing: "cubic-bezier(.2,.8,.2,1)" })); },
  coh: (v, b) => $$(".c", b).forEach((c) => heat(c, v === "r" ? 1 : 0)),
  pct: (v, b) => $$("[data-t]", b).forEach((c) => (c.textContent = c.dataset.t.split("|")[v === "p" ? 1 : 0])),
};
function heat(c, k) { const h = c.dataset.h.split("|")[k]; c.style.setProperty("--h", h); c.classList.toggle("lt", h > 0.62); c.textContent = c.dataset.t.split("|")[k]; }
$$(".coh .c").forEach((c) => heat(c, 0));
// Charts: a line and the figures under the pointer
$$(".ch").forEach((c) => { const d = JSON.parse(c.dataset.ch), pl = $(".pl", c), g = $(".gd", c), t = $(".tt", c), n = d.l.length, bars = !!$("rect", c); pl.onpointermove = (e) => { const r = pl.getBoundingClientRect(), f = cl((e.clientX - r.left) / r.width), i = bars ? Math.min(n - 1, Math.floor(f * n)) : Math.round(f * (n - 1)), x = bars ? (i + 0.5) / n : i / (n - 1); g.style.left = x * 100 + "%"; t.hidden = false; t.innerHTML = `<b>${d.l[i]}</b>` + d.s.map((s) => `<span>${s[0]}<b>${fm(s[1][i])}</b></span>`).join(""); t.style.left = x > 0.6 ? "auto" : `calc(${x * 100}% + 12px)`; t.style.right = x > 0.6 ? `calc(${100 - x * 100}% + 12px)` : "auto"; }; pl.onpointerleave = () => (t.hidden = true); });
  if ($("#g-i")) {
  // Profit goal
  const gi = $("#g-i"), goal = () => { const g = +gi.value, so = 1246, p = Math.min(100, Math.round((so / g) * 100)), d = Math.ceil(19 + (g - so) / (so / 19)); fill(gi); $("#g-p").textContent = p + "%"; $("#g-o").textContent = "$" + g.toLocaleString("en-US"); $(".ring .a").setAttribute("stroke-dasharray", p + " 100"); $("#g-s").textContent = g > so ? "$" + Math.round((g - so) / 0.1424).toLocaleString("en-US") : "None"; $("#g-t").textContent = g <= so ? "You have already passed this goal." : d <= 31 ? `You will pass this goal around December ${d}.` : `At this pace you end $${(g - 2033).toLocaleString("en-US")} short. Test a price or cut a cost.`; }; gi.oninput = goal; goal();
  }
  $$(".ck button").forEach((b) => (b.onclick = () => { b.closest(".ck").classList.add("ok"); $(".mu", b.parentNode).textContent = "Done"; b.remove(); const n = $$(".ck.ok").length, e = $("#ck-n"); e.textContent = n === 6 ? "Complete" : n + " of 6 complete"; e.classList.toggle("ok", n === 6); e.classList.toggle("wn", n < 6); }));
}
