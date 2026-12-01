import type { gsap as GSAP } from "gsap";

export function animateProblemCards(gsap: typeof GSAP) {
  document.querySelectorAll(".problem-card").forEach((card, index) => {
    const icon = card.querySelector(".problem-icon");
    if (!icon || card.getBoundingClientRect().bottom <= window.innerHeight) return;

    const angle = index % 2 === 0 ? -1.5 : 1.5;
    const delay = index * 0.055;
    gsap.timeline({ scrollTrigger: { trigger: card, start: "top bottom", once: true } })
      .fromTo(card, { "--problem-entry-y": "20px", "--problem-entry-angle": `${angle}deg`, opacity: 0.67 }, {
        "--problem-entry-y": "0px", "--problem-entry-angle": "0deg", opacity: 1,
        duration: 0.57, ease: "power3.out", immediateRender: false,
        clearProps: "--problem-entry-y,--problem-entry-angle,opacity",
      }, delay)
      .fromTo(icon, { scale: 0.68, rotate: angle * 13 }, {
        scale: 1, rotate: 0, duration: 0.61, ease: "back.out(2.4)",
        immediateRender: false, clearProps: "transform",
      }, delay + 0.08);
  });
}

export function animateAboutCards(gsap: typeof GSAP) {
  document.querySelectorAll(".value-list > li").forEach((card, index) => {
    const icon = card.querySelector("img");
    if (!icon || card.getBoundingClientRect().bottom <= window.innerHeight) return;

    const fromRight = index % 2 === 0;
    const delay = index * 0.075;
    gsap.timeline({ scrollTrigger: { trigger: card, start: "top bottom", once: true } })
      .fromTo(card, { "--about-entry-x": fromRight ? "16px" : "-14px", "--about-entry-y": "11px", opacity: 0.58 }, {
        "--about-entry-x": "0px", "--about-entry-y": "0px", opacity: 1,
        duration: 0.69, ease: "power4.out", immediateRender: false,
        clearProps: "--about-entry-x,--about-entry-y,opacity",
      }, delay)
      .fromTo(icon, { "--about-icon-rotation": fromRight ? "-25deg" : "25deg", "--about-icon-scale": 0.74 }, {
        "--about-icon-rotation": "0deg", "--about-icon-scale": 1,
        duration: 0.58, ease: "back.out(2)", immediateRender: false,
        clearProps: "--about-icon-rotation,--about-icon-scale",
      }, delay + 0.12);
  });
}
