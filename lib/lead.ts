import { z } from "zod";
import { business, packs, services } from "./content";

export const interests = [
  ...services.map(({ id, title }) => ({ id, label: title })),
  ...packs.map(({ id, tag, title }) => ({ id, label: title || tag })),
  { id: "partnership", label: "Events & Partnerships" },
] as const;

export type LeadInterest = (typeof interests)[number]["id"];

export const referralSources = [
  "Friend or colleague", "University or incubator", "Social media", "Search engine", "Event or workshop", "Other",
] as const;

export const projectStages = ["Idea", "Prototype", "Already launched"] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().pipe(z.email("Enter a valid email address.").max(254)),
  phone: z.string().trim().refine((value) => !value || (/^\+?[\d ().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))), "Enter a valid phone number."),
  source: z.enum(referralSources, { error: "Select how you heard about TadUp." }),
  stage: z.union([z.literal(""), z.enum(projectStages)]),
  interest: z.string().refine((value) => !value || interests.some(({ id }) => id === value), "Select a listed service or pack."),
  description: z.string().trim().max(1500, "Keep the description under 1,500 characters."),
  newsletter: z.boolean(),
});

export type Lead = z.output<typeof leadSchema>;

export const leadPromptConfig = {
  engagedAfterMs: 12_000,
  scrollProgress: 0.3,
  fallbackAfterMs: 25_000,
  cooldownMs: 7 * 24 * 60 * 60 * 1000,
};

export function diagnosticEmail(interest?: LeadInterest) {
  const subject = interest === "partnership" ? "TadUp partnership enquiry" : "Free Idea Discovery diagnostic";
  const label = interests.find(({ id }) => id === interest)?.label;
  return `mailto:${business.email}?subject=${encodeURIComponent(label && interest !== "partnership" ? `${subject} · ${label}` : subject)}`;
}
