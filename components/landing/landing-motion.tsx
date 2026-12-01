"use client";

import { useEffect, useRef } from "react";
import { trackCursorAccent, trackHeroPointer, trackServiceGalleries } from "./pointer-motion";
import { animateAboutCards, animateProblemCards } from "./section-motion";

export function LandingMotion() {
  const cursor = useRef<HTMLDivElement>(null);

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

        animateProblemCards(gsap);
        animateAboutCards(gsap);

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
      media.add("(width < 900px) and (prefers-reduced-motion: no-preference)", () => {
        const steps = document.querySelector("[data-stagger]");
        if (!steps) return;
        for (const card of Array.from(steps.children)) {
          if (card.getBoundingClientRect().top <= window.innerHeight) continue;
          gsap.fromTo(card, { "--step-entry-y": "15px" }, {
            "--step-entry-y": "0px", duration: 0.55, ease: "power3.out",
            immediateRender: false, clearProps: "--step-entry-y",
            scrollTrigger: { trigger: card, start: "top 93%", once: true },
          });
        }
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
        const stopHero = hero ? trackHeroPointer(hero) : undefined;
        const stopGalleries = trackServiceGalleries(document.querySelectorAll<HTMLElement>(".service-gallery"));
        const stopCursor = cursor.current ? trackCursorAccent(cursor.current) : undefined;
        return () => {
          stopHero?.();
          stopGalleries?.();
          stopCursor?.();
        };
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

  return (
    <div className="cursor-accent" ref={cursor} aria-hidden="true">
      <span className="cursor-spark" />
      <span className="cursor-diamond" />
    </div>
  );
}
