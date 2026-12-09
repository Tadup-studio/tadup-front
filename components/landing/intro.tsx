"use client";

import { Arrow, Art } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";
import { useSiteLanguage } from "@/components/use-site-language";
import { problems, steps } from "@/lib/content";
import { siteCopy } from "@/lib/site-copy";

export function Intro() {
  const language = useSiteLanguage();
  const { hero, problem, solution } = siteCopy[language];
  const buildLetters = language === "ar" ? [solution.emphasis] : Array.from(solution.emphasis);

  return (
    <div className="container intro">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-shape hero-shape-left" aria-hidden="true">
          <span className="hero-emblem"><Art file="exclude.svg" width={77} height={78} eager /></span>
        </div>
        <div className="hero-shape hero-shape-right" aria-hidden="true">
          <span className="hero-emblem"><Art file="union.svg" width={69} height={68} eager /></span>
        </div>
        <div className="hero-content">
          <span className="eyebrow eyebrow-wide hero-kicker">{hero.kicker}</span>
          <div className="hero-headlines">
            <h1 id="hero-heading" className="hero-title">{hero.title} <span className="hero-idea">{hero.emphasis}</span></h1>
            <p className="display hero-subtitle">{hero.subtitle}</p>
          </div>
          <p className="section-copy hero-copy">{hero.intro}{" "}<br className="hero-copy-break" />{hero.detail}</p>
          <div className="hero-actions flex flex-wrap justify-center gap-4">
            <LeadLink className="button button-yellow hero-cta"><span className="hero-cta-content">{hero.start}<Arrow /></span></LeadLink>
            <a href="#services" className="button button-purple hero-secondary">{hero.browse}</a>
          </div>
        </div>
      </section>
      <section aria-labelledby="problem-heading">
        <div className="section-intro problem-intro">
          <span className="eyebrow eyebrow-wide">{problem.label}</span>
          <h2 id="problem-heading" className="display">
            {problem.start} <span className="accent-pink problem-emphasis">{problem.emphasis}</span> {problem.end}
          </h2>
        </div>
        <div className="problem-grid">
          {problems.map(({ title, icon }, index) => (
            <article className="problem-card" key={title}>
              <div className="problem-icon"><Art file={icon} width={50} height={48} /></div>
              <h3>{problem.cards[index][0]}</h3>
              <p>{problem.cards[index][1]}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="solutions" aria-labelledby="solution-heading">
        <div className="section-intro section-intro-centered">
          <span className="eyebrow eyebrow-wide">{solution.label}</span>
          <h2 id="solution-heading" className="display">
            {solution.start}{" "}
            <span className="build-word accent-yellow">
              <span className="sr-only">{solution.emphasis}</span>
              <span aria-hidden="true" data-build-letters>
                {buildLetters.map((letter, index) => <span className="build-letter" key={index}>{letter}</span>)}
              </span>
            </span>{" "}{solution.end}
          </h2>
          <p className="section-copy">{solution.description}</p>
        </div>
        <ol className="steps-grid" data-stagger>
          {steps.map(({ title, color }, index) => (
            <li className={`step-card tone-${color}`} key={title}>
              <span className="step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{solution.cards[index][0]}</h3>
              <p className="section-copy">{solution.cards[index][1]}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
