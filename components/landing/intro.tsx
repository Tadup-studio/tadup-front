import { Arrow, Art, BrandStroke } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";
import { problems, steps } from "@/lib/content";

const buildWord = "Build";

export function Intro() {
  return (
    <div className="container intro">
      <section className="hero" aria-labelledby="hero-heading" data-cursor-accent>
        <div className="hero-shape hero-shape-left" aria-hidden="true">
          <span className="hero-emblem"><Art file="exclude.svg" width={77} height={78} eager /></span>
        </div>
        <div className="hero-shape hero-shape-right" aria-hidden="true">
          <span className="hero-emblem"><Art file="union.svg" width={69} height={68} eager /></span>
        </div>
        <div className="hero-content">
          <span className="eyebrow eyebrow-wide hero-kicker">From Idea to Startup</span>
          <div className="hero-headlines">
            <h1 id="hero-heading" className="hero-title">You have the <span className="hero-idea">idea&nbsp;?</span></h1>
            <p className="display hero-subtitle">Let’s build what comes next</p>
          </div>
          <p className="section-copy hero-copy">TadUp is a studio for students and project founders. We turn your idea into a{" "}<br className="hero-copy-break" />business plan, a brand, a prototype and a pitch, with a team that builds alongside you.</p>
          <div className="hero-actions flex flex-wrap justify-center gap-4">
            <LeadLink className="button button-yellow hero-cta"><span className="hero-cta-content">Start your project<Arrow /></span></LeadLink>
            <a href="#services" className="button button-purple hero-secondary">Our services</a>
          </div>
        </div>
      </section>
      <section aria-labelledby="problem-heading" data-cursor-accent>
        <div className="section-intro problem-intro">
          <span className="eyebrow eyebrow-wide">The problem</span>
          <h2 id="problem-heading" className="display">
            Most great ideas <span className="accent-pink negation">Never<BrandStroke name="negation" className="negation-stroke" /></span> leave the notebook
          </h2>
        </div>
        <div className="problem-grid">
          {problems.map(({ title, text, icon }) => (
            <article className="problem-card" key={title}>
              <div className="problem-icon"><Art file={icon} width={50} height={48} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="solutions" aria-labelledby="solution-heading">
        <div className="section-intro section-intro-centered">
          <span className="eyebrow eyebrow-wide">The solution</span>
          <h2 id="solution-heading" className="display">
            We don’t just guide you. We{" "}
            <span className="build-word accent-yellow">
              <span className="sr-only">{buildWord}</span>
              <span aria-hidden="true" data-build-letters>
                {Array.from(buildWord, (letter, index) => <span className="build-letter" key={index}>{letter}</span>)}
              </span>
            </span>{" "}with you
          </h2>
          <p className="section-copy">TadUp steps in where thinking has to become doing. We work with you step by step, and every step ends with something real in your hands.</p>
        </div>
        <ol className="steps-grid" data-stagger>
          {steps.map(({ title, text, color }, index) => (
            <li className={`step-card tone-${color}`} key={title}>
              <span className="step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p className="section-copy">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
