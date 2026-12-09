"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/content";
import { Art } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";
import { setSiteLanguage, useSiteLanguage } from "@/components/use-site-language";
import { languageOptions, leadCopy } from "@/lib/lead-copy";
import type { LeadLanguage } from "@/lib/lead";
import { siteCopy } from "@/lib/site-copy";

export function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const language = useSiteLanguage();
  const copy = siteCopy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = `TadUp | ${copy.hero.kicker}`;
  }, [language, copy.hero.kicker]);

  function closeMenu() {
    setExpanded(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">{copy.skip}</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) closeMenu();
      }}>
        <div className="container header-inner">
          <a href="#top" aria-label={copy.home} onClick={() => setExpanded(false)}><Art file="vector.svg" width={126} height={52} className="wordmark" eager /></a>
          <div className="header-actions">
            <select className="site-language" aria-label={leadCopy[language].language} value={language}
              onChange={(event) => setSiteLanguage(event.target.value as LeadLanguage)}>
              {languageOptions.map(({ value, label }) => <option key={value} value={value} lang={value}>{label}</option>)}
            </select>
            <button type="button" className="menu-button" aria-expanded={expanded} aria-controls="site-navigation" ref={menuButton} onClick={() => setExpanded(!expanded)}>
              <span>{expanded ? copy.nav.close : copy.nav.menu}</span><span aria-hidden="true" className="menu-icon" />
            </button>
          </div>
          <nav id="site-navigation" className="site-navigation" data-expanded={expanded} aria-label={copy.nav.main}>
            {navigation.map((href) => <a key={href} href={href} onClick={() => setExpanded(false)}>{copy.nav.links[href]}</a>)}
            <LeadLink className="button button-yellow nav-cta" onActivate={() => setExpanded(false)}>{copy.nav.talk}</LeadLink>
          </nav>
          {expanded && <button type="button" className="menu-backdrop" aria-label={copy.nav.dismiss} tabIndex={-1} onClick={closeMenu} />}
        </div>
      </header>
    </>
  );
}
