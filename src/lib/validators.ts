import { z } from "zod";
import { choices } from "@/content/services";
export const budgets = [
  "Under ₹25,000",
  "₹25,000–₹75,000",
  "Above ₹75,000",
  "Flexible",
];
export const timelines = [
  "As soon as possible",
  "Within a month",
  "Later",
  "Flexible",
];
export const schema = z.object({
  service: z.enum(choices),
  tier: z.enum(["Starter", "Expanded"]).optional(),
  budget: z.enum(budgets),
  timeline: z.enum(timelines),
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^([+]91[ -]?)?[6-9](?:[ -]?\d){9}$/),
  email: z.union([z.literal(""), z.email().max(180)]),
  note: z.string().max(1200),
  website: z.string().max(0),
});
export type Lead = z.infer<typeof schema>;
