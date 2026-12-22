// Header menus (from experiments/looks/site.js): click, hover with a mouse,
// Escape, click outside, and a scroll of more than 60px closes them. The
// burger opens the full-screen phone menu and locks the page behind it.
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const $$ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => [...r.querySelectorAll<T>(q)];

export function initHeader() {
  const mms = $$(".bar .mm");
  const setM = (m: HTMLElement | null, open: boolean) =>
    mms.forEach((x) => {
      const on = open && x === m;
      $("button", x).setAttribute("aria-expanded", String(on));
      $(".mp", x).hidden = !on;
    });
  const isOpen = (b: Element) => b.getAttribute("aria-expanded") === "true";

  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  mms.forEach((m) => {
    const b = $("button", m);
    let t = 0, hovered = 0;
    // A click right after hover opened it keeps it open instead of closing it.
    b.onclick = () => setM(m, Date.now() - hovered < 500 || !isOpen(b));
    if (fine) {
      m.onmouseenter = () => { clearTimeout(t); if (!isOpen(b)) { hovered = Date.now(); setM(m, true); } };
      m.onmouseleave = () => { t = window.setTimeout(() => { if (isOpen(b)) setM(m, false); }, 200); };
    }
    m.addEventListener("focusout", (e) => { const to = e.relatedTarget as Node | null; if (to && !m.contains(to)) setM(m, false); });
  });

  const bur = $<HTMLButtonElement>(".burger"), mob = $(".mob");
  const toggleMob = () => {
    const o = mob.hidden;
    mob.hidden = !o;
    bur.setAttribute("aria-expanded", String(o));
    bur.setAttribute("aria-label", o ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = o ? "hidden" : "";
  };
  bur.onclick = toggleMob;
  $$("a", mob).forEach((a) => a.addEventListener("click", () => { if (!mob.hidden) toggleMob(); }));

  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const b = document.querySelector<HTMLElement>(".bar .mm [aria-expanded=true]");
    setM(null, false);
    b?.focus();
    if (!mob.hidden) toggleMob();
  });
  document.addEventListener("click", (e) => { if (!(e.target as Element).closest(".mm")) setM(null, false); });
  let sy = scrollY;
  addEventListener("scroll", () => {
    if (document.querySelector(".bar .mm [aria-expanded=true]")) { if (Math.abs(scrollY - sy) > 60) setM(null, false); }
    else sy = scrollY;
  }, { passive: true });
}

// iOS Safari only shows :active press styles when a touch listener exists.
document.addEventListener("touchstart", () => {}, { passive: true });
