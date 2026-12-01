// Site motion, Apple-style: few effects, all cheap.
//
// 1. Reveals: [data-reveal] fades and rises once when it scrolls into view;
//    the children of [data-reveal-group] follow one after another. Driven by
//    IntersectionObserver plus CSS transitions (motion.css), no animation
//    library and no work while nothing is entering the screen.
// 2. Scroll-linked sections: any [data-scroll] element gets a --p custom
//    property from 0 to 1 as it moves through the viewport, and the CSS does
//    the rest (zooming screenshots, words lighting up, sticky scenes).
//    One passive scroll listener, one requestAnimationFrame per frame at
//    most, and only elements near the screen are measured.
//    data-scroll="sticky": progress across a tall section with a sticky child.
//    data-scroll (any other value): progress while the element crosses the screen.
// Optional per-element hooks (for numbers that must be text) register with
// onScrollProgress().
//
// Reduced motion: everything is shown immediately and nothing is linked to scroll.

type Hook = (p: number) => void;
const hooks = new Map<Element, Hook[]>();

export function onScrollProgress(el: Element, fn: Hook) {
  const list = hooks.get(el) ?? [];
  list.push(fn);
  hooks.set(el, list);
}

export function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- reveals ---------------------------------------------------------------
  const revealables = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-group]");
  revealables.forEach((el) => {
    if (el.hasAttribute("data-reveal-group")) {
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
    }
  });
  if (reduce || !("IntersectionObserver" in window)) {
    revealables.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    revealables.forEach((el) => io.observe(el));
  }

  // ---- scroll-linked progress -----------------------------------------------------
  const linked = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
  if (!linked.length) return;
  if (reduce) {
    linked.forEach((el) => { el.style.setProperty("--p", "1"); hooks.get(el)?.forEach((fn) => fn(1)); });
    return;
  }

  const near = new Set<HTMLElement>();
  const watch = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement);
      schedule();
    },
    { rootMargin: "25% 0px 25% 0px" },
  );
  linked.forEach((el) => watch.observe(el));

  const last = new WeakMap<HTMLElement, number>();
  let queued = false;
  const update = () => {
    queued = false;
    const vh = window.innerHeight;
    for (const el of near) {
      const r = el.getBoundingClientRect();
      let p: number;
      if (el.dataset.scroll === "sticky") {
        // 0 when the section's top reaches the top of the screen, 1 when its
        // bottom reaches the bottom: the time its sticky child is pinned.
        const travel = Math.max(1, r.height - vh);
        p = -r.top / travel;
      } else {
        // 0 when the element's top enters at the bottom, 1 when its bottom
        // leaves at the top.
        p = (vh - r.top) / (vh + r.height);
      }
      p = Math.min(1, Math.max(0, p));
      if (Math.abs((last.get(el) ?? -1) - p) < 0.001) continue;
      last.set(el, p);
      el.style.setProperty("--p", p.toFixed(4));
      hooks.get(el)?.forEach((fn) => fn(p));
    }
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  schedule();
}
