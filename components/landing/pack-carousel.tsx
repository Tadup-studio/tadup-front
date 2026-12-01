"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Art } from "@/components/art";

export function PackCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current!;
    function measure() {
      const start = element.scrollLeft <= 2;
      const end = element.scrollLeft >= element.scrollWidth - element.clientWidth - 2;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion || !track.current) return;
    const cards = track.current.querySelectorAll<HTMLElement>(".pack-card");
    const visibilityThreshold = 0.42;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.intersectionRatio >= visibilityThreshold).forEach(({ target }, index) => {
        if (!(target instanceof HTMLElement)) return;
        target.style.setProperty("--pack-entry-delay", `${index * 65}ms`);
        target.dataset.packVisible = "";
        observer.unobserve(target);
      });
    }, { threshold: visibilityThreshold });

    cards.forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      cards.forEach((card) => {
        delete card.dataset.packVisible;
        card.style.removeProperty("--pack-entry-delay");
      });
    };
  }, [reduceMotion]);

  function advance(direction: -1 | 1) {
    const element = track.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap);
    const step = parseFloat(getComputedStyle(card).width) + gap;
    element.scrollTo({ left: (Math.round(element.scrollLeft / step) + direction) * step, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <div className="pack-carousel">
      <ul className="pack-track" ref={track} id="pack-track" aria-label="TadUp packs">
        {children}
      </ul>
      <div className="carousel-controls container">
        {([-1, 1] as const).map((direction) => {
          const previous = direction === -1;
          return (
            <motion.button key={direction} type="button" className="carousel-button" aria-label={previous ? "Previous pack" : "Next pack"}
              aria-controls="pack-track" disabled={previous ? edges.start : edges.end} onClick={() => advance(direction)}
              transition={{ type: "spring", stiffness: 460, damping: 27, mass: 0.55 }}
              whileHover={reduceMotion ? undefined : { scale: 1.07, x: direction * 3 }} whileTap={reduceMotion ? undefined : { scale: 0.94 }}>
              <Art file="akar-icons-arrow-right.svg" width={46} height={46} className={previous ? "carousel-back" : undefined} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
