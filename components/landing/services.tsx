"use client";

import { Art } from "@/components/art";
import { useSiteLanguage } from "@/components/use-site-language";
import { services } from "@/lib/content";
import { serviceCopy, siteCopy } from "@/lib/site-copy";
import { ServiceIndex } from "./service-index";

export function Services() {
  const language = useSiteLanguage();
  const copy = siteCopy[language];
  const localizedServices = language === "en" ? services : services.map((service) => ({ ...service, ...serviceCopy[language][service.id] }));

  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <div className="container section-intro">
        <span className="eyebrow eyebrow-wide">{copy.hero.browse}</span>
        <h2 id="services-heading" className="display">{copy.services.title}</h2>
        <ServiceIndex links={localizedServices.map(({ id, title }) => ({ id, title }))} label={copy.services.jump} />
      </div>
      <div className="services-stack">
        {localizedServices.map(({ id, title, summary, detail, purpose, color, images }, index) => (
          <article className={`service-card tone-${color}`} id={`service-${id}`} tabIndex={-1} aria-labelledby={`service-${id}-heading`} key={id} style={{ "--card-width": `${1100 + index * 10}px` } as React.CSSProperties}>
            <div className="service-copy">
              <div className="service-heading">
                <h3 id={`service-${id}-heading`}>{title}</h3>
                <p>{summary}</p>
              </div>
              <span className="service-purpose">{purpose}</span>
            </div>
            <div className="service-gallery-row">
              <div className="service-detail">
                <p>{detail}</p>
              </div>
              <div className="service-gallery" dir="ltr" aria-hidden="true">
                {images.map((image) => (
                  <div key={image} className="service-image-frame">
                    <Art file={`rectangle${image}.webp`} width={165} height={211} className={`service-image service-image-${image}`} />
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
