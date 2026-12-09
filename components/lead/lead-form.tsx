"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { useSiteLanguage } from "@/components/use-site-language";
import { business } from "@/lib/content";
import { leadCopy, translatedInterests } from "@/lib/lead-copy";
import {
  diagnosticEmail, leadSchema, packInterests, projectStages, serviceInterests,
  type Lead, type LeadInterest,
} from "@/lib/lead";
import { leadSubmissionAdapter } from "@/lib/lead-submission";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function LeadForm({ interest, compact = false }: { interest?: LeadInterest; compact?: boolean }) {
  const language = useSiteLanguage();
  const copy = leadCopy[language];
  // Wait until the browser can handle validation and submission.
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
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
      const response = await leadSubmissionAdapter.submit({ lead, source: compact ? "Popup" : "Contact form" }, controller.signal);
      if (controller.signal.aborted) return;
      setResult(response.status);
      reset();
    } catch {
      if (!controller.signal.aborted) setResult("error");
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  function fieldState(field: keyof Lead, hint?: string) {
    const describedBy = [hint, errors[field] ? `${id}-${field}-error` : undefined].filter(Boolean).join(" ");
    return { id: `${id}-${field}`, "aria-invalid": !!errors[field], "aria-describedby": describedBy || undefined };
  }

  function errorMessage(field: keyof Lead) {
    if (!errors[field]) return null;
    const key = errors[field]?.message as keyof typeof copy.validation;
    return <span className="field-error" id={`${id}-${field}-error`} role="alert">{copy.validation[key] ?? copy.validation.invalidField}</span>;
  }

  return (
    <form className={compact ? "lead-form lead-form-compact" : "lead-form"} onSubmit={(event) => void handleSubmit(submit)(event)} noValidate aria-busy={isSubmitting}>
      <div className="form-pair">
        <label className="field" htmlFor={`${id}-name`}>
          <span>{copy.name}</span>
          <input {...register("name")} {...fieldState("name")} autoComplete="name" placeholder={copy.namePlaceholder} required maxLength={120} />
          {errorMessage("name")}
        </label>
        <label className="field" htmlFor={`${id}-email`}>
          <span>{copy.email}</span>
          <input {...register("email")} {...fieldState("email")} type="email" dir="ltr" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
          {errorMessage("email")}
        </label>
      </div>
      <div className="form-pair">
        <label className="field" htmlFor={`${id}-phone`}>
          <span>{copy.phone}</span>
          <input {...register("phone")} {...fieldState("phone", `${id}-phone-hint`)} type="tel" dir="ltr" autoComplete="tel" required maxLength={32} />
          <small id={`${id}-phone-hint`}>{copy.phoneExample} <bdi dir="ltr">0550 00 00 00 / +213 550 00 00 00</bdi></small>
          {errorMessage("phone")}
        </label>
      </div>
      {!compact && (
        <fieldset className="project-stages">
          <legend>{copy.stage}</legend>
          <div>
            {projectStages.map((stage) => (
              <label key={stage}><input type="radio" value={stage} {...register("stage")} /><span>{copy.stages[stage]}</span></label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="field" htmlFor={`${id}-interest`}>
        <span>{copy.interest} <small>{copy.optional}</small></span>
        <select {...register("interest")} {...fieldState("interest")}>
          <option value="">{copy.interestPlaceholder}</option>
          {serviceInterests.map(({ id, label }) => <option value={id} key={id}>{language === "en" ? label : translatedInterests[language][id]}</option>)}
          <optgroup label={copy.packs}>
            {packInterests.map(({ id, label }) => <option value={id} key={id}>{language === "en" ? label : translatedInterests[language][id]}</option>)}
          </optgroup>
        </select>
        {errorMessage("interest")}
      </label>
      {!compact && (
        <label className="field" htmlFor={`${id}-description`}>
          <span>{copy.description} <small>{copy.optional}</small></span>
          <textarea {...register("description")} {...fieldState("description")} rows={4} maxLength={1500} />
          {errorMessage("description")}
        </label>
      )}
      <label className="newsletter">
        <input type="checkbox" {...register("newsletter")} />
        <span>{copy.newsletter}</span>
      </label>
      <button type="submit" className="button button-purple" disabled={!hydrated || isSubmitting || result === "sent"}>
        {isSubmitting ? copy.submitting : result === "sent" ? copy.sent : interest === "partnership" ? copy.submitPartner : copy.submit}
      </button>
      {result === "demo" && (
        <p className="form-status form-status-demo" role="status">
          {copy.demo} <a href={diagnosticEmail(interest)}>{copy.emailTadUp}</a> · <a href={business.phone.href}>{copy.callTadUp}</a>
        </p>
      )}
      {result === "sent" && <p className="form-status form-status-success" role="status">{copy.success}</p>}
      {result === "error" && (
        <p className="form-status form-status-error" role="alert">
          {copy.error} <a href={diagnosticEmail(interest)}>{copy.emailTadUp}</a>
        </p>
      )}
    </form>
  );
}
