"use client";

import { useRef, useState } from "react";
import { navigation } from "@/lib/content";
import { Art } from "@/components/art";
import { LeadLink } from "@/components/lead/lead-provider";

export function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setExpanded(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && expanded) {
        closeMenu();
      }
    }}>
      <div className="container header-inner">
        <a href="#top" aria-label="TadUp home" onClick={() => setExpanded(false)}><Art file="vector.svg" width={126} height={52} className="wordmark" eager /></a>
        <button type="button" className="menu-button" aria-expanded={expanded} aria-controls="site-navigation" ref={menuButton} onClick={() => setExpanded(!expanded)}>
          <span>{expanded ? "Close" : "Menu"}</span><span aria-hidden="true" className="menu-icon" />
        </button>
        <nav id="site-navigation" className="site-navigation" data-expanded={expanded} aria-label="Main navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href} onClick={() => setExpanded(false)}>{label}</a>)}
          <LeadLink className="button button-yellow nav-cta" onActivate={() => setExpanded(false)}>Let’s talk</LeadLink>
        </nav>
        {expanded && <button type="button" className="menu-backdrop" aria-label="Dismiss navigation" tabIndex={-1} onClick={closeMenu} />}
      </div>
    </header>
  );
}
