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

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().pipe(z.email("Enter a valid email address.").max(254)),
  phone: z.string().trim()
    .min(1, { error: "Enter your phone number.", abort: true })
    .max(32, { error: "Enter a valid phone number.", abort: true })
    .refine((value) => /^\+?[\d ().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")), "Enter a valid phone number."),
  stage: z.union([z.literal(""), z.enum(projectStages)]),
  interest: z.string().refine((value) => !value || interests.some(({ id }) => id === value), "Select a listed service or pack."),
  description: z.string().trim().max(1500, "Keep the description under 1,500 characters."),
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
