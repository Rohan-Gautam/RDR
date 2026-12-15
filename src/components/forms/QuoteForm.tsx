"use client";
import { useRef, useState, useEffect } from "react";
import { choices, starters, rates, inr, exclusions } from "@/content/services";
import { site } from "@/content/site";
import { track, selectService } from "@/lib/track";
import { wa } from "@/lib/whatsapp";
export default function QuoteForm({
  summary,
  initial,
  tier,
}: {
  summary?: string;
  initial?: string;
  tier?: string;
}) {
  const [chosen, pick] = useState(initial || "Website"),
    [method, setMethod] = useState("WhatsApp"),
    [state, set] = useState("idle");
  const service = summary && initial ? initial : chosen;
  const started = useRef(false);
  const plan = service === initial ? tier : undefined,
    pack = plan && (plan === "Starter" ? starters : rates)[service];
  const choice = summary || [plan, service].filter(Boolean).join(" ");
  useEffect(() => {
    if (summary) return;
    selectService(choice);
    document.querySelector("header .btn")?.setAttribute("href", "#quote");
  }, [choice, summary]);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    fields.set(method === "Email" ? "phone" : "email", "");
    const body = {
      ...Object.fromEntries(fields),
      summary,
      service,
      tier: plan,
      method,
    };
    const props = { service, tier: plan || "custom", method };
    set("busy");
    track("form_submit", props);
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(12000),
      });
      const { state: result, reference } = await r.json();
      if (!r.ok || !["logged", "accepted"].includes(result)) throw Error();
      set(result);
      track("server_accepted", { ...props, reference });
      if (summary) track("catalog_enquiry_sent", { ...props, reference });
      track("enquiry_submitted", { ...props, reference });
      track(
        result === "accepted" ? "enquiry_email_accepted" : "enquiry_logged",
        { ...props, reference },
      );
    } catch {
      set("error");
      track("enquiry_error", props);
    }
  }
  const done = state === "logged" || state === "accepted";
  return (
    <form
      id="quote"
      aria-label="Request a quote"
      onSubmit={submit}
      onInput={() => {
        if (!started.current) {
          started.current = true;
          if (summary) track("catalog_enquiry_started", { service });
          track("form_start", { service });
        }
      }}
    >
      {!done && (
        <fieldset disabled={state === "busy"}>
          <legend>Request a quote</legend>
          {summary ? (
            <p style={{ whiteSpace: "pre-line" }}>{summary}</p>
          ) : (
            <label>
              What do you need?
              <select value={service} onChange={(e) => pick(e.target.value)}>
                {choices.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          )}
          {pack && (
            <p className="terms">
              {plan} · From {inr(pack[0])}. {pack[1]} {exclusions}
            </p>
          )}
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              maxLength={80}
              required
              pattern={".*\\S.*"}
            />
          </label>
          <label>
            How should we reply?
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>WhatsApp</option>
              <option>Call</option>
              <option>Email</option>
            </select>
          </label>
          <label hidden={method === "Email"}>
            Indian mobile number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={24}
              required={method !== "Email"}
              pattern={
                method === "Email"
                  ? undefined
                  : "(\\+91[ \\-]?)?[6-9]([ \\-]?[0-9]){9}"
              }
              title="10-digit Indian mobile number, optionally starting with +91"
            />
          </label>
          <label hidden={method !== "Email"}>
            Email address
            <input
              name="email"
              type={method === "Email" ? "email" : "text"}
              autoComplete="email"
              required={method === "Email"}
              maxLength={180}
            />
          </label>
          <label>
            Project or current website (optional)
            <textarea rows={2} name="note" maxLength={1200} />
          </label>
          <input type="hidden" name="website" defaultValue="" />
          <p className="terms">
            We use these details to respond to your request.{" "}
            <a
              className="chat"
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy ↗
            </a>
          </p>
          <button className="btn">
            {state === "busy" ? "Submitting…" : "Request my quote ↗"}
          </button>
        </fieldset>
      )}
      <div role="status">
        {state === "logged" && (
          <p>
            Request recorded in our server log. Email delivery is unconfirmed.
            Please message us directly below.
          </p>
        )}
        {state === "accepted" && (
          <p>
            Our email provider accepted your request for sending. Inbox delivery
            is unconfirmed.
          </p>
        )}
        {state === "error" && (
          <p>
            We couldn’t confirm submission. Your details are still here. Retry
            or contact us directly.
          </p>
        )}
      </div>
      {(done || state === "error") && (
        <div className="links">
          <a className="btn" href={wa(choice)}>
            Continue on WhatsApp ↗
          </a>
          {site.email && (
            <a
              href={
                "mailto:" +
                site.email +
                "?subject=" +
                encodeURIComponent(choice)
              }
            >
              Email us ↗
            </a>
          )}
        </div>
      )}
    </form>
  );
}
