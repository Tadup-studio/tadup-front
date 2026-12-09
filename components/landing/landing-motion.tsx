"use client";

import { useEffect } from "react";
import { useSiteLanguage } from "@/components/use-site-language";
import { trackHeroPointer, trackServiceGalleries } from "./pointer-motion";
import { animateAboutCards, animateProblemCards } from "./section-motion";

export function LandingMotion() {
  const language = useSiteLanguage();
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

        const problemEmphasis = document.querySelector(".problem-emphasis");
        if (problemEmphasis) {
          gsap.timeline({
            delay: 0.15,
            scrollTrigger: { trigger: problemEmphasis, start: "top 88%", once: true },
          })
            .to(problemEmphasis, { y: -4, scale: 1.06, duration: 0.24, ease: "power2.out" })
            .to(problemEmphasis, { y: 0, scale: 1, duration: 0.38, ease: "power2.inOut", clearProps: "transform" });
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
          const trigger = stroke.ownerSVGElement;
          if (!trigger || trigger.getBoundingClientRect().top <= window.innerHeight) continue;

          gsap.timeline({
            scrollTrigger: { trigger, start: "top bottom", once: true },
          }).fromTo(stroke, { strokeDasharray: "1.035 1.09", strokeDashoffset: 1.04, autoRound: false }, {
            strokeDashoffset: 0, autoRound: false, duration: 1.25, ease: "power2.out",
            immediateRender: false, clearProps: "strokeDasharray,strokeDashoffset",
          });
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
        return () => {
          stopHero?.();
          stopGalleries?.();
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
  }, [language]);

  return null;
}
