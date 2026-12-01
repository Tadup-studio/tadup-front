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
