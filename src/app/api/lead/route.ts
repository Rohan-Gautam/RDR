import { schema } from "@/lib/validators";
import { site } from "@/content/site";

const attempts = new Map<string, number[]>();

export async function POST(req: Request) {
    const reference = crypto.randomUUID();

    const reply = (
        status: number,
        state: "rejected" | "logged" | "accepted" = "rejected",
    ) => Response.json({ state, reference }, { status });

    // Validate content type
    if (!req.headers.get("content-type")?.includes("application/json")) {
        return reply(415);
    }

    // Validate request size
    const raw = await req.text();

    if (raw.length > 8000) {
        return reply(413);
    }

    // Parse JSON
    let input;

    try {
        input = JSON.parse(raw);
    } catch {
        return reply(400);
    }

    // Validate lead
    const lead = schema.safeParse(input);

    if (!lead.success) {
        console.error("[Lead] Validation failed:", lead.error.issues);
        return reply(400);
    }

    // Rate limiting
    const ip =
        req.headers.get("x-real-ip") ||
        req.headers.get("x-forwarded-for")?.split(",")[0] ||
        "local";

    const now = Date.now();

    const times = (attempts.get(ip) || []).filter(
        (t) => now - t < 60000,
    );

    if (times.length >= 5) {
        console.warn("[Lead] Rate limit exceeded");
        return reply(429);
    }

    if (attempts.size > 5000) {
        attempts.clear();
    }

    attempts.set(ip, [...times, now]);

    // Resend configuration
    const key = process.env.RESEND_API_KEY?.trim();
    const from = process.env.LEAD_FROM?.trim();
    const to = process.env.LEAD_TO?.trim() || site.email;

    console.info("[Resend] Configuration:", {
        apiKeyPresent: Boolean(key),
        from: from || "MISSING",
        to: to || "MISSING",
        reference,
    });

    // Send enquiry email
    if (key && from && to) {
        try {
            console.info("[Resend] Sending email...");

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
                        site.name +
                        " " +
                        reference +
                        " enquiry — " +
                        lead.data.service,

                    ...(lead.data.email && {
                        reply_to: lead.data.email,
                    }),

                    text: Object.entries(lead.data)
                        .filter(([, value]) => value)
                        .map(([label, value]) => label + ": " + value)
                        .join("\n"),
                }),

                signal: AbortSignal.timeout(7000),
            });

            const result = await r.json();

            console.info("[Resend] HTTP status:", r.status);

            // Successful email submission
            if (r.ok && result.id) {
                console.info("[Resend] Email accepted successfully:", {
                    emailId: result.id,
                    reference,
                });

                return reply(202, "accepted");
            }

            // Resend rejected the request
            console.error("[Resend] API rejected request:", {
                status: r.status,
                response: result,
                reference,
            });
        } catch (error) {
            // Network, timeout or unexpected errors
            console.error("[Resend] Request failed:", error);
        }
    } else {
        console.error("[Resend] Missing configuration:", {
            RESEND_API_KEY: key ? "SET" : "MISSING",
            LEAD_FROM: from ? "SET" : "MISSING",
            LEAD_TO: to ? "SET" : "MISSING",
        });
    }

    // Fallback logging
    console.warn("[Lead] Email not accepted. Logging enquiry locally.");

    if (process.env.NODE_ENV === "development") {
        console.info("Lead", reference, lead.data);
    } else {
        console.info("Lead email failed:", reference);
    }

    return reply(200, "logged");
}