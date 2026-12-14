import { schema } from "@/lib/validators";
import { site } from "@/content/site";
const attempts = new Map<string, number[]>();
export async function POST(req: Request) {
  const reference = crypto.randomUUID();
  const reply = (
    status: number,
    state: "rejected" | "logged" | "accepted" = "rejected",
  ) => Response.json({ state, reference }, { status });
  if (!req.headers.get("content-type")?.includes("application/json"))
    return reply(415);
  const raw = await req.text();
  if (raw.length > 8000) return reply(413);
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  const lead = schema.safeParse(input);
  if (!lead.success) return reply(400);
  const ip =
      req.headers.get("x-real-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "local",
    now = Date.now();
  const times = (attempts.get(ip) || []).filter((t) => now - t < 60000);
  if (times.length >= 5) return reply(429);
  if (attempts.size > 5000) attempts.clear();
  attempts.set(ip, [...times, now]);
  const { RESEND_API_KEY: key, LEAD_FROM: from } = process.env;
  const to = process.env.LEAD_TO?.trim() || site.email;
  if (key && from && to)
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to,
          subject:
            site.name + " " + reference + " enquiry — " + lead.data.service,
          ...(lead.data.email && { reply_to: lead.data.email }),
          text: Object.entries(lead.data)
            .filter(([, value]) => value)
            .map(([label, value]) => label + ": " + value)
            .join("\n"),
        }),
        signal: AbortSignal.timeout(7000),
      });
      if (r.ok && (await r.json()).id) return reply(202, "accepted");
    } catch {}
  console.info("Lead", reference, lead.data);
  return reply(200, "logged");
}
