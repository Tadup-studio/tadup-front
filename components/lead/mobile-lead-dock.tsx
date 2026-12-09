"use client";

import { useEffect, useState } from "react";
import { Arrow } from "@/components/art";
import { useSiteLanguage } from "@/components/use-site-language";
import { siteCopy } from "@/lib/site-copy";
import { LeadLink } from "./lead-provider";

export function MobileLeadDock() {
  const [visible, setVisible] = useState(false);
  const copy = siteCopy[useSiteLanguage()].hero;

  useEffect(() => {
    const hero = document.querySelector(".hero-actions");
    const contact = document.getElementById("contact");
    const header = document.querySelector(".site-header");
    if (!hero || !contact || !header) return;

    const mobile = window.matchMedia("(max-width: 760px) and (min-height: 421px)");
    const heroActions = hero;
    const contactSection = contact;
    const siteHeader = header;

    function update() {
      setVisible(
        mobile.matches &&
        heroActions.getBoundingClientRect().bottom <= siteHeader.getBoundingClientRect().bottom &&
        contactSection.getBoundingClientRect().top > window.innerHeight,
      );
    }

    let heroObserver: IntersectionObserver | undefined;
    const headerObserver = new ResizeObserver(() => {
      heroObserver?.disconnect();
      heroObserver = new IntersectionObserver(update, { rootMargin: `-${siteHeader.getBoundingClientRect().height}px 0px 0px 0px` });
      heroObserver.observe(heroActions);
      update();
    });
    const contactObserver = new IntersectionObserver(update);
    headerObserver.observe(siteHeader);
    contactObserver.observe(contactSection);
    mobile.addEventListener("change", update);
    window.addEventListener("resize", update);
    update();

    return () => {
      heroObserver?.disconnect();
      headerObserver.disconnect();
      contactObserver.disconnect();
      mobile.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="mobile-lead-dock" data-visible={visible}>
      <LeadLink className="button button-yellow mobile-lead-link">{copy.diagnostic}<Arrow /></LeadLink>
    </div>
  );
}
