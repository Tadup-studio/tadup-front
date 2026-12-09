"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef } from "react";
import { useSiteLanguage } from "@/components/use-site-language";
import { leadCopy } from "@/lib/lead-copy";
import type { LeadInterest } from "@/lib/lead";
import { LeadForm } from "./lead-form";

export default function LeadDialog({ open, interest, onDismiss, restoreFocus }: {
  open: boolean;
  interest?: LeadInterest;
  onDismiss: () => void;
  restoreFocus: () => void;
}) {
  const isPartner = interest === "partnership";
  const copy = leadCopy[useSiteLanguage()];
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    const sheet = content.current;
    if (!open || !viewport || !sheet) return;

    function update() {
      if (!viewport || !sheet) return;
      const bottom = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      sheet.style.setProperty("--sheet-viewport-height", `${viewport.height}px`);
      sheet.style.setProperty("--sheet-viewport-bottom", `${bottom}px`);
    }

    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      sheet.style.removeProperty("--sheet-viewport-height");
      sheet.style.removeProperty("--sheet-viewport-bottom");
    };
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onDismiss(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="lead-overlay" />
        <Dialog.Content
          className="lead-dialog"
          ref={content}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById("lead-dialog-title")?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
        >
          <div className="dialog-actions">
            <Dialog.Close className="dialog-close" aria-label={copy.close}>
              <span aria-hidden="true">×</span>
            </Dialog.Close>
          </div>
          <div className="lead-dialog-header">
            <Dialog.Title id="lead-dialog-title" tabIndex={-1}>
              {isPartner ? copy.partnerTitle : copy.dialogTitle}
            </Dialog.Title>
            <Dialog.Description>
              {isPartner ? copy.partnership : copy.diagnostic}
            </Dialog.Description>
          </div>
          <div className="lead-dialog-body"><LeadForm key={interest ?? "diagnostic"} interest={interest} compact /></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
