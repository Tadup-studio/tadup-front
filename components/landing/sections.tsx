import { Arrow, Art, BrandStroke } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";
import { LeadForm } from "@/components/lead/lead-form";
import { business, faqs, packs, values } from "@/lib/content";
import { diagnosticEmail } from "@/lib/lead";
import { PackCarousel } from "./pack-carousel";
import {FiMail} from "react-icons/fi";
import { LuPhone } from "react-icons/lu";
import { LiaLinkedin } from "react-icons/lia";
import { BsInstagram } from "react-icons/bs";


export function Packs() {
  return (
    <section id="packs" className="packs-section" aria-labelledby="packs-heading">
      <div className="container section-intro section-intro-centered">
        <span className="eyebrow">Packs</span>
        <h2 id="packs-heading" className="display">A path for every stage of your <span className="accent-pink">project</span></h2>
        <p className="section-copy">Not sure what you need? Choose the path that matches your goal. Every pack ends with deliverables you keep.</p>
      </div>
      <PackCarousel labels={packs.map(({ tag, title }) => title || tag)}>
        {packs.map(({ id, tag, title, text, icon, color }) => (
          <li className="pack-card" key={id}>
            <div className="pack-icon" aria-hidden="true">
              {icon.map((file, index) => <Art file={file} key={file} width={index ? 26 : 50} height={index ? 26 : 48} />)}
            </div>
            <div className="pack-heading">
              <h3>{tag}</h3>
              {title && <p>{title}</p>}
            </div>
            <p className="pack-description section-copy">{text}</p>
            <LeadLink interest={id} className={`button button-small button-${color}`} label={`Choose the pack (${title || tag})`}>
              Choose the pack<Arrow variant={id === "student" ? "student" : "pack"} />
            </LeadLink>
          </li>
        ))}
      </PackCarousel>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="container about-section" aria-labelledby="about-heading">
      <div className="section-intro">
        <span className="eyebrow">About us</span>
        <h2 id="about-heading" className="display">We believe <span className="accent-yellow">ideas</span> deserve execution</h2>
        <p className="section-copy">TadUp is a studio created to support students and project owners from the first idea to a labelled startup. Our team combines strategy, business, marketing, design and development, backed by a network of talents. We keep our offers accessible and our work concrete.</p>
      </div>
      <ul className="value-list">
        {values.map(({ title, text, icon }) => (
          <li key={title}>
            <h3><Art file={icon} width={32} height={32} />{title}</h3>
            <p className="section-copy">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Partners() {
  return (
    <section id="partners" className="container partnership" aria-labelledby="partners-heading">
      <div className="partnership-copy">
        <h2 id="partners-heading">Incubators, universities and clubs: let’s build together!</h2>
        <p className="section-copy">We run workshops, competitions and support programs with incubators, universities and student clubs. Let’s design a partnership that fits your members.</p>
        <LeadLink interest="partnership" className="button button-glass">Become a partner<Arrow variant="partner" /></LeadLink>
      </div>
      <Art file="frame110.webp" width={362} height={401} className="partnership-photo" alt="Two people shaking hands across a table" />
      <BrandStroke name="partnership" className="partnership-doodle" />
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="container faq-section" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <span className="eyebrow">FAQ</span>
        <h2 id="faq-heading" className="display">Big questions.<br /><span className="accent-pink">Clear<br className="faq-break" /> answers.</span></h2>
        <p className="section-copy">A little clarity before your next big step.</p>
        <div className="faq-figure" aria-hidden="true">
          <Art file="playful-question-mark.svg" width={117} height={170} className="faq-mark" />
        </div>
      </div>
      <ol className="faq-list">
        {faqs.map(({ question, answer }, index) => (
          <li key={question}>
            <details className="faq-item" open>
              <summary>
                <span className="faq-index" aria-hidden="true">0{index + 1}</span>
                <span>{question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{answer}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-inner">
        <div className="section-intro contact-intro">
          <span className="eyebrow">Contact us</span>
          <h2 id="contact-heading" className="display">Ready to take your idea <span className="accent-pink">further</span>?</h2>
          <p className="section-copy">Tell us about your project</p>
          <Art file="vector3.svg" width={52} height={57} className="contact-spark" />
        </div>
        <div className="contact-panel"><LeadForm /></div>
      </div>
      <BrandStroke name="contact" className="contact-doodle" />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" aria-label="TadUp home"><Art file="vector4.svg" height={52} width={124} className="wordmark" /></a>
          <p>Where ideas get built</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#services">Services</a><a href="#packs">Packs</a><a href="#partners">Partners</a><a href="#contact">Contact</a>
        </nav>
        <div className="footer-contact">
          <a href={diagnosticEmail()}>
            <FiMail className="footer-icon size-6" />
          </a>
          <a href={business.phone.href}>
            <LuPhone className="footer-icon size-6" />
          </a>
          <a href={business.linkedin.href} target="_blank" rel="noopener noreferrer">
            <LiaLinkedin className="footer-icon size-8" />
          </a>
          <a href={business.instagrame.href} target="_blank" rel="noopener noreferrer">
            <BsInstagram className="footer-icon size-6" />
          </a>
        </div>
        <small>© TadUp, 2026</small>
      </div>
    </footer>
  );
}
