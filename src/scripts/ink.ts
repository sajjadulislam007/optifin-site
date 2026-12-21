// White to black and back (from experiments/looks/site.js). While a section
// marked data-dk covers the middle of the screen, the page turns black. Only
// the parts near the screen fade; the rest change at once, unseen, just
// before they come into view, so the fade stays cheap on long pages.
export function initInk() {
  const dk = [...document.querySelectorAll<HTMLElement>("[data-dk]")];
  if (!dk.length) return;
  const parts = [...document.querySelectorAll<HTMLElement>("body>header,main>section,body>footer")];
  const near = new Set<HTMLElement>();
  let ink = false;
  const paint = (e: HTMLElement) => e.classList.toggle("ink", ink);
  const shade = (on: boolean) => {
    if (on === ink) return;
    ink = on;
    document.body.classList.toggle("dk", on);
    near.forEach(paint);
  };
  const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
    const e = target as HTMLElement;
    if (isIntersecting) { paint(e); void e.offsetWidth; near.add(e); e.classList.remove("far"); }
    else { near.delete(e); e.classList.add("far"); }
  }), { rootMargin: "8% 0px" });
  parts.forEach((e) => { e.classList.add("far"); io.observe(e); });

  let q = 0;
  const check = () => {
    q = 0;
    const mid = innerHeight * 0.5;
    shade(dk.some((s) => { const r = s.getBoundingClientRect(); return r.top < mid && r.bottom > mid; }));
  };
  const ask = () => { if (!q) q = requestAnimationFrame(check); };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  check();
}
