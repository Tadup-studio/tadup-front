"use client";

import { useEffect } from "react";

export function LandingMotion() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function install() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const buildLetters = document.querySelector("[data-build-letters]");
        const solutionHeading = buildLetters?.closest("h2");
        if (buildLetters && solutionHeading && solutionHeading.getBoundingClientRect().top >= window.innerHeight) {
          gsap.fromTo(buildLetters.children, { opacity: 0, y: "0.28em", rotate: -5, scale: 0.85 }, {
            opacity: 1, y: 0, rotate: 0, scale: 1,
            delay: 0.16, stagger: 0.14, duration: 0.42, ease: "back.out(1.65)",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: solutionHeading, start: "top 88%", once: true },
          });
        }

        const steps = document.querySelector("[data-stagger]");
        if (steps && steps.getBoundingClientRect().top > window.innerHeight) {
          gsap.fromTo(steps.children, { "--step-entry-y": "22px", opacity: 0.72 }, {
            "--step-entry-y": "0px", opacity: 1, stagger: 0.085, duration: 0.65, ease: "power2.out",
            clearProps: "--step-entry-y,opacity",
            scrollTrigger: { trigger: steps, start: "top 90%", once: true },
          });
        }

        for (const gallery of document.querySelectorAll(".service-gallery")) {
          if (gallery.getBoundingClientRect().top <= window.innerHeight) continue;
          gsap.fromTo(gallery.children, { y: 14, clipPath: "inset(9% 0% 0% 0%)" }, {
            y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 0.65, stagger: 0.07, ease: "power3.out",
            immediateRender: false, clearProps: "transform,clipPath",
            scrollTrigger: { trigger: gallery, start: "top bottom", once: true },
          });
        }

        const faqFigure = document.querySelector(".faq-figure");
        if (faqFigure && faqFigure.getBoundingClientRect().top > window.innerHeight) {
          gsap.timeline({ scrollTrigger: { trigger: faqFigure, start: "top bottom", once: true } })
            .fromTo(faqFigure, { y: 15, rotate: -13, scale: 0.89, opacity: 0.5 }, {
              y: 0, rotate: 6, scale: 1.04, opacity: 1, duration: 0.58, ease: "power3.out",
              immediateRender: false, transformOrigin: "50% 85%",
            })
            .to(faqFigure, { rotate: 0, scale: 1, duration: 0.36, ease: "power2.inOut", clearProps: "transform,transformOrigin,opacity" });
        }

        for (const stroke of document.querySelectorAll<SVGUseElement>("[data-brand-stroke]")) {
          const isNegation = stroke.dataset.brandStroke === "negation";
          const trigger = isNegation ? stroke.closest("h2") : stroke.ownerSVGElement;
          if (!trigger) continue;

          const bounds = trigger.getBoundingClientRect();
          if (isNegation ? bounds.bottom <= 0 : bounds.top <= window.innerHeight) continue;

          gsap.timeline({
            scrollTrigger: { trigger, start: isNegation ? "top 88%" : "top bottom", once: true },
          }).fromTo(stroke, { strokeDasharray: "1.035 1.09", strokeDashoffset: 1.04, autoRound: false }, {
            strokeDashoffset: 0, autoRound: false, duration: isNegation ? 0.56 : 1.25, ease: "power2.out",
            immediateRender: isNegation, clearProps: "strokeDasharray,strokeDashoffset",
          }, isNegation ? 0.5 : 0);
        }

        const faq = document.getElementById("faq");
        let refreshTimer: number | undefined;
        function refreshAfterToggle() {
          window.clearTimeout(refreshTimer);
          // Recalculate trigger positions after the answer finishes resizing.
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 340);
        }
        faq?.addEventListener("toggle", refreshAfterToggle, true);
        return () => {
          faq?.removeEventListener("toggle", refreshAfterToggle, true);
          window.clearTimeout(refreshTimer);
        };
      });
      media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-shape-left img", {
          y: -36, rotate: -16, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top 12%", end: "bottom 15%", scrub: true },
        });
        gsap.to(".hero-shape-right img", {
          y: 32, rotate: 13, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top 12%", end: "bottom 15%", scrub: true },
        });
        gsap.fromTo(".partnership-doodle", { y: 20 }, {
          y: 0, ease: "none", scrollTrigger: { trigger: ".partnership", start: "top bottom", end: "center center", scrub: true },
        });
      });
      media.add("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const hero = document.querySelector<HTMLElement>(".hero");
        if (hero) return trackHeroPointer(hero);
      });
      cleanup = () => media.revert();
    }

    function enable() {
      if (query.matches && !cleanup) {
        query.removeEventListener("change", enable);
        void install();
      }
    }

    query.addEventListener("change", enable);
    enable();
    return () => {
      disposed = true;
      cleanup?.();
      query.removeEventListener("change", enable);
    };
  }, []);

  return null;
}

function trackHeroPointer(hero: HTMLElement) {
  let frame = 0;

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      hero.style.setProperty("--hero-x", `${((event.clientX - left) / width - 0.5) * 24}px`);
      hero.style.setProperty("--hero-y", `${((event.clientY - top) / height - 0.5) * 16}px`);
    });
  }

  function reset() {
    window.cancelAnimationFrame(frame);
    hero.style.removeProperty("--hero-x");
    hero.style.removeProperty("--hero-y");
  }

  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", reset);
  return () => {
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    reset();
  };
}
