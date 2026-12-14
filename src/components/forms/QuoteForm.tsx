"use client";
import { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, budgets, timelines, type Lead } from "@/lib/validators";
import { track, selectService } from "@/lib/track";
import { choices, starters, rates, inr, exclusions } from "@/content/services";
import { wa } from "@/lib/whatsapp";
export default function QuoteForm({
  initial,
  tier,
}: {
  initial?: string;
  tier?: string;
}) {
  const service = initial && choices.includes(initial) ? initial : undefined;
  const [step, go] = useState(service ? 2 : 1),
    [status, set] = useState("");
  const {
    register,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<Lead>({
    resolver: zodResolver(schema),
    defaultValues: {
      service,
      tier: tier === "Expanded" || tier === "Starter" ? tier : undefined,
      budget: "Flexible",
      timeline: "Flexible",
      website: "",
      email: "",
      note: "",
    },
  });
  const values = useWatch({ control });
  const selection = values.tier
    ? values.tier + " " + values.service
    : values.service;
  const pack =
    values.tier && values.service
      ? (values.tier === "Expanded" ? rates : starters)[values.service]
      : undefined;
  useEffect(() => {
    track("form_step_view", { step: String(step) });
  }, [step]);
  useEffect(() => {
    if (selection) selectService(selection);
  }, [selection]);
  function group(
    label: string,
    key: "service" | "budget" | "timeline",
    list: string[],
  ) {
    return (
      <fieldset>
        <legend>{label}</legend>
        <div className="links">
          {list.map((x) => (
            <button
              key={x}
              type="button"
              className="outlineBtn"
              aria-pressed={values[key] === x}
              onClick={() => {
                if (key === "service" && x !== values.service)
                  setValue("tier", undefined);
                setValue(key, x);
              }}
            >
              {x}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }
  async function send(data: Lead) {
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw Error();
      const { sent } = await r.json();
      track("form_submit", {
        service: data.service,
        delivery: sent ? "accepted" : "logged",
      });
      set(
        sent
          ? "Thanks, your request has been sent."
          : "Thanks, your request was logged. Continue on WhatsApp to reach us directly.",
      );
      go(4);
    } catch {
      set("Could not send. Try again or continue on WhatsApp.");
    }
  }
  return (
    <form id="quote" onSubmit={handleSubmit(send)} noValidate>
      {step < 4 && <small>Quote request / {step} of 3</small>}
      {step < 4 && (
        <progress max={3} value={step} aria-label="Quote progress" />
      )}
      {step > 1 && step < 4 && (
        <div className="summary">
          {selection}
          {pack && (
            <>
              {" "}
              · From {inr(pack[0])}
              <div>{pack[1]}</div>
              <div>{exclusions}</div>
            </>
          )}
        </div>
      )}
      {step === 1 && group("What do you need?", "service", choices)}
      {step === 2 && (
        <>
          {group("Budget (optional)", "budget", budgets)}
          {group("Timeline (optional)", "timeline", timelines)}
        </>
      )}
      {step === 3 && (
        <>
          <h3>How can we reach you?</h3>
          <label>
            Name
            <input
              aria-invalid={!!errors.name}
              autoComplete="name"
              {...register("name")}
            />
          </label>
          <label>
            Indian mobile number
            <input
              aria-invalid={!!errors.phone}
              type="tel"
              autoComplete="tel"
              {...register("phone")}
            />
          </label>
          <label>
            Email (optional)
            <input
              aria-invalid={!!errors.email}
              type="email"
              autoComplete="email"
              {...register("email")}
            />
          </label>
          <label>
            About your business (optional)
            <textarea {...register("note")} />
          </label>
          <p>
            We use your details to discuss this request.{" "}
            <a className="underline" href="/privacy">
              Privacy
            </a>
          </p>
        </>
      )}
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      <div aria-live="polite">
        {Object.keys(errors).length > 0 && (
          <p>
            {errors.name && "Enter at least two characters for your name. "}
            {errors.phone && "Enter a 10-digit Indian mobile number. "}
            {errors.email && "Check your email address or leave it blank. "}
            {errors.note && "Keep the note under 1,201 characters."}
          </p>
        )}
        {status && <p>{status}</p>}
      </div>
      <div className="links">
        {step > 1 && step < 4 && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              set("");
              go(step - 1);
            }}
          >
            ← Back
          </button>
        )}
        {step < 3 ? (
          <button
            type="button"
            key="next"
            className="btn"
            disabled={
              step === 1 ? !values.service : !values.budget || !values.timeline
            }
            onClick={() => go(step + 1)}
          >
            Continue →
          </button>
        ) : step === 3 ? (
          <button key="send" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Request my quote ↗"}
          </button>
        ) : null}
        {status && (
          <a className="btn" href={wa(selection)}>
            Continue on WhatsApp ↗
          </a>
        )}
      </div>
    </form>
  );
}
