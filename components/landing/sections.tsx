"use client";

import { Arrow, Art, BrandStroke } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";
import { LeadForm } from "@/components/lead/lead-form";
import { useSiteLanguage } from "@/components/use-site-language";
import { business, faqs, packs, values } from "@/lib/content";
import { diagnosticEmail } from "@/lib/lead";
import { leadCopy, translatedInterests } from "@/lib/lead-copy";
import { packDescriptions, siteCopy } from "@/lib/site-copy";
import { PackCarousel } from "./pack-carousel";
import {FiMail} from "react-icons/fi";
import { LuPhone } from "react-icons/lu";
import { LiaLinkedin } from "react-icons/lia";
import { BsInstagram } from "react-icons/bs";


export function Packs() {
  const language = useSiteLanguage();
  const copy = siteCopy[language].packs;
  const localizedPacks = language === "en" ? packs : packs.map((pack) => ({
    ...pack, tag: translatedInterests[language][pack.id], title: "", text: packDescriptions[language][pack.id],
  }));
  return (
    <section id="packs" className="packs-section" aria-labelledby="packs-heading">
      <div className="container section-intro section-intro-centered">
        <span className="eyebrow">{copy.label}</span>
        <h2 id="packs-heading" className="display">{copy.start} <span className="accent-pink">{copy.emphasis}</span></h2>
        <p className="section-copy">{copy.description}</p>
      </div>
      <PackCarousel labels={localizedPacks.map(({ tag, title }) => title || tag)}>
        {localizedPacks.map(({ id, tag, title, text, icon, color }) => (
          <li className="pack-card" key={id} dir={language === "ar" ? "rtl" : "ltr"}>
            <div className="pack-icon" aria-hidden="true">
              {icon.map((file, index) => <Art file={file} key={file} width={index ? 26 : 50} height={index ? 26 : 48} />)}
            </div>
            <div className="pack-heading">
              <h3>{tag}</h3>
              {title && <p>{title}</p>}
            </div>
            <p className="pack-description section-copy">{text}</p>
            <LeadLink interest={id} className={`button button-small button-${color}`} label={`${copy.choose} (${title || tag})`}>
              {copy.choose}<Arrow variant={id === "student" ? "student" : "pack"} />
            </LeadLink>
          </li>
        ))}
      </PackCarousel>
    </section>
  );
}

export function About() {
  const copy = siteCopy[useSiteLanguage()].about;
  return (
    <section id="about" className="container about-section" aria-labelledby="about-heading">
      <div className="section-intro">
        <span className="eyebrow">{copy.label}</span>
        <h2 id="about-heading" className="display">{copy.start} <span className="accent-yellow">{copy.emphasis}</span> {copy.end}</h2>
        <p className="section-copy">{copy.description}</p>
      </div>
      <ul className="value-list">
        {values.map(({ title, icon }, index) => (
          <li key={title}>
            <h3><Art file={icon} width={32} height={32} />{copy.cards[index][0]}</h3>
            <p className="section-copy">{copy.cards[index][1]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Partners() {
  const copy = siteCopy[useSiteLanguage()].partners;
  return (
    <section id="partners" className="container partnership" aria-labelledby="partners-heading">
      <div className="partnership-copy">
        <h2 id="partners-heading">{copy.title}</h2>
        <p className="section-copy">{copy.description}</p>
        <LeadLink interest="partnership" className="button button-glass">{copy.action}<Arrow variant="partner" /></LeadLink>
      </div>
      <Art file="frame110.webp" width={362} height={401} className="partnership-photo" alt={copy.photo} />
      <BrandStroke name="partnership" className="partnership-doodle" />
    </section>
  );
}

export function FAQ() {
  const copy = siteCopy[useSiteLanguage()].faq;
  return (
    <section id="faq" className="container faq-section" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <span className="eyebrow">{copy.label}</span>
        <h2 id="faq-heading" className="display">{copy.start}<br /><span className="accent-pink">{copy.emphasis}<br className="faq-break" /> {copy.end}</span></h2>
        <p className="section-copy">{copy.description}</p>
        <div className="faq-figure" aria-hidden="true">
          <Art file="playful-question-mark.svg" width={117} height={170} className="faq-mark" />
        </div>
      </div>
      <ol className="faq-list">
        {faqs.map(({ question }, index) => (
          <li key={question}>
            <details className="faq-item" open>
              <summary>
                <span className="faq-index" aria-hidden="true">0{index + 1}</span>
                <span>{copy.cards[index][0]}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{copy.cards[index][1]}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const copy = siteCopy[useSiteLanguage()].contact;
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-inner">
        <div className="section-intro contact-intro">
          <span className="eyebrow">{copy.label}</span>
          <h2 id="contact-heading" className="display">{copy.start} <span className="accent-pink">{copy.emphasis}</span>{copy.end}</h2>
          <p className="section-copy">{copy.description}</p>
          <Art file="vector3.svg" width={52} height={57} className="contact-spark" />
        </div>
        <div className="contact-panel"><LeadForm /></div>
      </div>
      <BrandStroke name="contact" className="contact-doodle" />
    </section>
  );
}

export function Footer() {
  const language = useSiteLanguage();
  const { home, hero, nav } = siteCopy[language];
  const lead = leadCopy[language];
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" aria-label={home}><Art file="vector4.svg" height={52} width={124} className="wordmark" /></a>
          <p>{hero.kicker}</p>
        </div>
        <nav aria-label={nav.footer}>
          {(["#services", "#packs", "#partners"] as const).map((href) => <a href={href} key={href}>{nav.links[href]}</a>)}
          <a href="#contact">{nav.contact}</a>
        </nav>
        <div className="footer-contact">
          <a href={diagnosticEmail()} aria-label={lead.emailTadUp}>
            <FiMail className="footer-icon size-6" />
          </a>
          <a href={business.phone.href} aria-label={lead.callTadUp}>
            <LuPhone className="footer-icon size-6" />
          </a>
          <a href={business.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label={business.linkedin.label}>
            <LiaLinkedin className="footer-icon size-8" />
          </a>
          <a href={business.instagrame.href} target="_blank" rel="noopener noreferrer" aria-label={business.instagrame.label}>
            <BsInstagram className="footer-icon size-6" />
          </a>
        </div>
        <small>© TadUp, 2026</small>
      </div>
    </footer>
  );
}
