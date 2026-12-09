"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Art } from "@/components/art";
import { useSiteLanguage } from "@/components/use-site-language";
import { siteCopy } from "@/lib/site-copy";

const rotationDelay = 2500;

export function PackCarousel({ children, labels }: { children: ReactNode; labels: readonly string[] }) {
  const copy = siteCopy[useSiteLanguage()].packs;
  const track = useRef<HTMLUListElement>(null);
  const cardStep = useRef(0);
  const reduceMotion = useReducedMotion();
  const [position, setPosition] = useState({ start: true, end: false, active: 0 });

  useEffect(() => {
    const element = track.current!;
    function measure() {
      const start = element.scrollLeft <= 2;
      const end = element.scrollLeft >= element.scrollWidth - element.clientWidth - 2;
      const active = start || !cardStep.current ? 0 : end ? labels.length - 1 : Math.min(labels.length - 1, Math.round(element.scrollLeft / cardStep.current));
      setPosition((previous) => previous.start === start && previous.end === end && previous.active === active ? previous : { start, end, active });
    }
    function updateStep() {
      const first = element.firstElementChild;
      if (first) cardStep.current = parseFloat(getComputedStyle(first).width) + parseFloat(getComputedStyle(element).columnGap);
      measure();
    }
    const observer = new ResizeObserver(updateStep);
    observer.observe(element);
    updateStep();
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, [labels.length]);

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibilityThreshold = 0.2;
    let inView = false;
    let timer: number | undefined;

    const rotate = () => {
      const maxScroll = element.scrollWidth - element.clientWidth;
      const step = cardStep.current;
      if (step > 0 && maxScroll > 2 && !element.querySelector(":focus-visible")) {
        const current = element.scrollLeft;
        const left = current >= maxScroll - 2 ? 0 : (Math.round(current / step) + 1) * step;
        element.scrollTo({ left, behavior: "smooth" });
      }
      schedule();
    };

    function schedule() {
      window.clearTimeout(timer);
      if (inView && !document.hidden && !motionPreference.matches) {
        timer = window.setTimeout(rotate, rotationDelay);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= visibilityThreshold;
      schedule();
    }, { threshold: visibilityThreshold });
    observer.observe(element);
    element.addEventListener("scroll", schedule, { passive: true });
    element.addEventListener("pointerdown", schedule, { passive: true });
    element.addEventListener("focusout", schedule);
    document.addEventListener("visibilitychange", schedule);
    motionPreference.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      element.removeEventListener("scroll", schedule);
      element.removeEventListener("pointerdown", schedule);
      element.removeEventListener("focusout", schedule);
      document.removeEventListener("visibilitychange", schedule);
      motionPreference.removeEventListener("change", schedule);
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

  function goTo(index: number) {
    const element = track.current;
    if (!element || !cardStep.current) return;
    element.scrollTo({ left: index * cardStep.current, behavior: reduceMotion ? "instant" : "smooth" });
  }

  function advance(direction: -1 | 1) {
    const element = track.current;
    if (!element || !cardStep.current) return;
    goTo(Math.round(element.scrollLeft / cardStep.current) + direction);
  }

  return (
    <div className="pack-carousel">
      <ul className="pack-track" ref={track} id="pack-track" dir="ltr" aria-label={copy.track}>
        {children}
      </ul>
      <div className="carousel-controls container" dir="ltr">
        <div className="carousel-pages" role="group" aria-label={copy.pagination}>
          {labels.map((label, index) => (
            <button key={index} type="button" className="carousel-page" aria-label={`${copy.show} ${label}`} aria-current={position.active === index ? "true" : undefined} aria-controls="pack-track" onClick={() => goTo(index)}>
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="carousel-arrows">
          {([-1, 1] as const).map((direction) => {
            const previous = direction === -1;
            return (
              <motion.button key={direction} type="button" className="carousel-button" aria-label={previous ? copy.previous : copy.next}
                aria-controls="pack-track" disabled={previous ? position.start : position.end} onClick={() => advance(direction)}
                transition={{ type: "spring", stiffness: 460, damping: 27, mass: 0.55 }}
                whileHover={reduceMotion ? undefined : { scale: 1.07, x: direction * 3 }} whileTap={reduceMotion ? undefined : { scale: 0.94 }}>
                <Art file="akar-icons-arrow-right.svg" width={46} height={46} className={previous ? "carousel-back" : undefined} />
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
