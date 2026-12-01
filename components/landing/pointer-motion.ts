export function trackHeroPointer(hero: HTMLElement) {
  const cta = hero.querySelector<HTMLElement>(".hero-cta");
  let frame = 0;

  function resetCta() {
    for (const property of ["--cta-x", "--cta-y", "--cta-light-x", "--cta-light-y"]) {
      cta?.style.removeProperty(property);
    }
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const overCta = cta && event.target instanceof Node && cta.contains(event.target);
      const ctaBounds = overCta ? cta.getBoundingClientRect() : null;

      hero.style.setProperty("--hero-x", `${((event.clientX - left) / width - 0.5) * 24}px`);
      hero.style.setProperty("--hero-y", `${((event.clientY - top) / height - 0.5) * 16}px`);

      if (!cta || !ctaBounds) {
        resetCta();
        return;
      }

      const x = (event.clientX - ctaBounds.left) / ctaBounds.width;
      const y = (event.clientY - ctaBounds.top) / ctaBounds.height;
      cta.style.setProperty("--cta-x", `${(x - 0.5) * 9}px`);
      cta.style.setProperty("--cta-y", `${(y - 0.5) * 6}px`);
      cta.style.setProperty("--cta-light-x", `${x * 100}%`);
      cta.style.setProperty("--cta-light-y", `${y * 100}%`);
    });
  }

  function reset() {
    window.cancelAnimationFrame(frame);
    hero.style.removeProperty("--hero-x");
    hero.style.removeProperty("--hero-y");
    resetCta();
  }

  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", reset);
  return () => {
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    reset();
  };
}

export function trackServiceGalleries(galleries: NodeListOf<HTMLElement>) {
  if (!CSS.supports("width", "1cqw")) return;

  const cleanups = Array.from(galleries, (gallery) => {
    const count = gallery.childElementCount;
    let frame = 0;

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const { left, width } = gallery.getBoundingClientRect();
        // Use fixed pointer zones so the expanding frame cannot move its own trigger.
        const index = String(Math.min(count - 1, Math.max(0, Math.floor((event.clientX - left) / width * count))));
        if (gallery.dataset.frame !== index) gallery.dataset.frame = index;
      });
    }

    function reset() {
      window.cancelAnimationFrame(frame);
      delete gallery.dataset.frame;
    }

    gallery.addEventListener("pointermove", move, { passive: true });
    gallery.addEventListener("pointerleave", reset);
    return () => {
      gallery.removeEventListener("pointermove", move);
      gallery.removeEventListener("pointerleave", reset);
      reset();
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

export function trackCursorAccent(accent: HTMLElement) {
  let frame = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;

  function position() {
    accent.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function follow() {
    x += (targetX - x) * 0.32;
    y += (targetY - y) * 0.32;
    position();
    frame = Math.hypot(targetX - x, targetY - y) > 0.3 ? window.requestAnimationFrame(follow) : 0;
  }

  function hide() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    delete accent.dataset.cursorState;
  }

  function move(event: PointerEvent) {
    const target = event.target;
    if (event.pointerType !== "mouse" || !(target instanceof Element) ||
        !target.closest("[data-cursor-accent]") || target.closest("input, textarea, select, [contenteditable]")) {
      hide();
      return;
    }

    targetX = event.clientX + (event.clientX > window.innerWidth - 42 ? -30 : 13);
    targetY = event.clientY + (event.clientY > window.innerHeight - 42 ? -30 : 14);

    if (!accent.dataset.cursorState) {
      x = targetX;
      y = targetY;
      position();
    }

    const state = target.closest("a, button, summary") ? "action" : "visible";
    if (accent.dataset.cursorState !== state) accent.dataset.cursorState = state;
    if (!frame) frame = window.requestAnimationFrame(follow);
  }

  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);
  document.addEventListener("focusin", hide);
  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("blur", hide);
  return () => {
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", hide);
    document.removeEventListener("focusin", hide);
    window.removeEventListener("scroll", hide);
    window.removeEventListener("blur", hide);
    hide();
    accent.style.removeProperty("transform");
  };
}
