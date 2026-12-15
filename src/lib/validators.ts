import { z } from "zod";
import { choices } from "@/content/services";
export const schema = z
  .object({
    service: z.enum(choices),
    tier: z.enum(["Starter", "Expanded"]).optional(),
    method: z.enum(["WhatsApp", "Call", "Email"]),
    name: z.string().trim().min(1).max(80),
    phone: z.string().max(24),
    email: z.string().max(180),
    summary: z.string().max(3000).optional(),
    note: z.string().max(1200),
    website: z.string().max(0),
  })
  .superRefine((v, c) => {
    if (
      v.method === "Email"
        ? !z.email().safeParse(v.email).success
        : !/^([+]91[ -]?)?[6-9](?:[ -]?\d){9}$/.test(v.phone)
    )
      c.addIssue({
        code: "custom",
        path: [v.method === "Email" ? "email" : "phone"],
        message: "Check your contact details",
      });
  });
export type Lead = z.infer<typeof schema>;
