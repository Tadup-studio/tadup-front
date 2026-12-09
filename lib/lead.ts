import { z } from "zod";
import { business, packs } from "./content";

export const serviceInterests = [
  { id: "partnership", label: "Events & Partnerships" },
  { id: "startup-consulting", label: "Startup Consulting" },
  { id: "business-model-canvas", label: "Business Model Canvas" },
  { id: "market-research", label: "Market Research" },
  { id: "financial-forecast", label: "Business Model & Financial Forecast" },
  { id: "brand-kit", label: "Complete Brand Kit" },
  { id: "pitch-deck", label: "Pitch Deck" },
  { id: "marketing-strategy", label: "Marketing Strategy" },
  { id: "landing-page", label: "Landing Page" },
  { id: "ui-ux-prototype", label: "Clickable UI/UX Prototype" },
  { id: "web-mobile-mvp", label: "Web or Mobile MVP" },
] as const;

export const packInterests = packs.map(({ id, tag, title }) => ({ id, label: title || tag }));
const interests = [...serviceInterests, ...packInterests];

export type LeadInterest = (typeof interests)[number]["id"];

export const projectStages = ["Idea", "Prototype", "Already launched"] as const;

export const leadLanguages = { en: "English", fr: "French", ar: "Arabic" } as const;
export type LeadLanguage = keyof typeof leadLanguages;

function normalizePhoneDigits(phone: string) {
  return phone.replace(/[٠-٩۰-۹]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10));
}

function isValidPhone(phone: string) {
  const number = phone.replace(/[\s().-]/g, "").replace(/^00/, "+");
  const national = /^(?:\+213|0)(.*)$/.exec(number);
  // Algerian mobile and non-geographic numbers have nine digits after the prefix.
  // Geographic landlines have eight.
  if (national) return /^(?:[5-9]\d{8}|[234]\d{7})$/.test(national[1]);
  return /^\+[1-9]\d{6,14}$/.test(number);
}

export const leadSchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(120, "nameTooLong"),
  email: z.string().trim().pipe(z.email("emailInvalid").max(254, "emailInvalid")),
  phone: z.string().trim()
    .min(1, { error: "phoneRequired", abort: true })
    .max(32, { error: "phoneInvalid", abort: true })
    .transform(normalizePhoneDigits)
    .refine(isValidPhone, "phoneInvalid"),
  stage: z.union([z.literal(""), z.enum(projectStages)]),
  interest: z.string().refine((value) => !value || interests.some(({ id }) => id === value), "interestInvalid"),
  description: z.string().trim().max(1500, "descriptionTooLong"),
  newsletter: z.boolean(),
});

export type Lead = z.output<typeof leadSchema>;

export const leadSubmissionSchema = z.object({
  lead: leadSchema,
  source: z.enum(["Contact form", "Popup"]),
});

export type LeadSubmission = z.output<typeof leadSubmissionSchema>;

export const leadPromptConfig = {
  engagedAfterMs: 12_000,
  scrollProgress: 0.3,
  fallbackAfterMs: 25_000,
  cooldownMs: 7 * 24 * 60 * 60 * 1000,
};

export function diagnosticEmail(interest?: LeadInterest) {
  const subject = interest === "partnership" ? "TadUp partnership enquiry" : "Free Idea Discovery diagnostic";
  const label = interest ? leadInterestLabel(interest) : "";
  return `mailto:${business.email}?subject=${encodeURIComponent(label && interest !== "partnership" ? `${subject} · ${label}` : subject)}`;
}

export function leadInterestLabel(interest: string) {
  return interests.find(({ id }) => id === interest)?.label ?? "";
}
