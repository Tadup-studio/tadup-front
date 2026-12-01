"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { business } from "@/lib/content";
import {
  diagnosticEmail, interests, leadSchema, projectStages, referralSources,
  type Lead, type LeadInterest,
} from "@/lib/lead";
import { leadSubmissionAdapter } from "@/lib/lead-submission";

function ContactAlternatives({ interest, compact }: { interest?: LeadInterest; compact: boolean }) {
  const isPartner = interest === "partnership";
  const selected = interests.find(({ id }) => id === interest);

  return (
    <div className="contact-alternatives">
      {!compact && (
        <>
          <p className="eyebrow">Free Idea Discovery</p>
          <h3>Let’s talk about your project.</h3>
          <p>{business.diagnostic}</p>
        </>
      )}
      {selected && !isPartner && <p className="contact-interest">Interested in {selected.label}</p>}
      <a className="button button-purple" href={diagnosticEmail(interest)}>
        {isPartner ? "Email TadUp" : "Email us for a free diagnostic"}
      </a>
      <div className="contact-methods">
        <a href={diagnosticEmail(interest)}>{business.email}</a>
        <a href={business.phone.href}>{business.phone.label}</a>
      </div>
    </div>
  );
}

export function LeadForm({ interest, compact = false }: { interest?: LeadInterest; compact?: boolean }) {
  if (!leadSubmissionAdapter) return <ContactAlternatives interest={interest} compact={compact} />;
  return <DiagnosticForm interest={interest} compact={compact} adapter={leadSubmissionAdapter} />;
}

function DiagnosticForm({
  interest, compact, adapter,
}: {
  interest?: LeadInterest;
  compact: boolean;
  adapter: NonNullable<typeof leadSubmissionAdapter>;
}) {
  const id = useId();
  const pending = useRef<AbortController | null>(null);
  const [result, setResult] = useState<"demo" | "sent" | "error" | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", phone: "", stage: "", interest: interest ?? "", description: "", newsletter: false },
  });

  useEffect(() => () => pending.current?.abort(), []);

  async function submit(lead: Lead) {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setResult(null);
    try {
      const response = await adapter.submit(lead, controller.signal);
      if (controller.signal.aborted) return;
      setResult(response.status);
      reset();
    } catch {
      if (!controller.signal.aborted) setResult("error");
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  function fieldState(field: keyof Lead) {
    return { id: `${id}-${field}`, "aria-invalid": !!errors[field], "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined };
  }

  function errorMessage(field: keyof Lead) {
    return errors[field] && <span className="field-error" id={`${id}-${field}-error`} role="alert">{errors[field]?.message}</span>;
  }

  return (
    <form className={compact ? "lead-form lead-form-compact" : "lead-form"} onSubmit={(event) => void handleSubmit(submit)(event)} noValidate aria-busy={isSubmitting}>
      <div className="form-pair">
        <label className="field" htmlFor={`${id}-name`}>
          <span>Full name</span>
          <input {...register("name")} {...fieldState("name")} autoComplete="name" placeholder="Your name" required maxLength={120} />
          {errorMessage("name")}
        </label>
        <label className="field" htmlFor={`${id}-email`}>
          <span>Email address</span>
          <input {...register("email")} {...fieldState("email")} type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
          {errorMessage("email")}
        </label>
      </div>
      <div className="form-pair">
        <label className="field" htmlFor={`${id}-phone`}>
          <span>Phone number <small>(optional)</small></span>
          <input {...register("phone")} {...fieldState("phone")} type="tel" autoComplete="tel" placeholder="+213" maxLength={32} />
          {errorMessage("phone")}
        </label>
        <label className="field" htmlFor={`${id}-source`}>
          <span>How did you hear about us?</span>
          <select {...register("source")} {...fieldState("source")} defaultValue="" required>
            <option value="" disabled>Select an option</option>
            {referralSources.map((source) => <option key={source}>{source}</option>)}
          </select>
          {errorMessage("source")}
        </label>
      </div>
      {!compact && (
        <fieldset className="project-stages">
          <legend>Project stage <small>(optional)</small></legend>
          <div>
            {projectStages.map((stage) => (
              <label key={stage}><input type="radio" value={stage} {...register("stage")} /><span>{stage}</span></label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="field" htmlFor={`${id}-interest`}>
        <span>What are you interested in? <small>(optional)</small></span>
        <select {...register("interest")} {...fieldState("interest")}>
          <option value="">Select a service or pack</option>
          {interests.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </select>
        {errorMessage("interest")}
      </label>
      {!compact && (
        <label className="field" htmlFor={`${id}-description`}>
          <span>Short description <small>(optional)</small></span>
          <textarea {...register("description")} {...fieldState("description")} rows={4} maxLength={1500} />
          {errorMessage("description")}
        </label>
      )}
      <label className="newsletter">
        <input type="checkbox" {...register("newsletter")} />
        <span>I’d like to receive the TadUp newsletter. <small>(optional)</small></span>
      </label>
      <button type="submit" className="button button-purple" disabled={isSubmitting || result === "sent"}>
        {isSubmitting ? "Submitting…" : result === "sent" ? "Request sent" : interest === "partnership" ? "Send partnership enquiry" : "Request a free diagnostic"}
      </button>
      {result === "demo" && <p className="form-status" role="status">Demo validated. To reach TadUp, <a href={diagnosticEmail(interest)}>send an email</a> or <a href={business.phone.href}>call the studio</a>.</p>}
      {result === "sent" && <p className="form-status" role="status">Your request has been sent. TadUp will be in touch by email.</p>}
      {result === "error" && <p className="form-status field-error" role="alert">Submission failed. Try again or <a href={diagnosticEmail(interest)}>email TadUp</a>.</p>}
    </form>
  );
}
