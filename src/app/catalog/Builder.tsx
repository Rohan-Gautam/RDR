"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  catalog,
  volume,
  bands,
  nudgeText,
  requestText,
  type Plan,
  estimate,
  removeFeature,
  inr,
  exclusions,
  type Basket,
  type Group,
} from "@/content/pricing";
import { wa } from "@/lib/whatsapp";
import { track } from "@/lib/track";
import QuoteForm from "@/components/forms/QuoteForm";
import ServiceIcon from "@/components/layout/ServiceIcon";
import { initialChoice, steps } from "./navigation";

const titles = [
  "What do you need?",
  "Choose a package",
  "Add extra features",
  "Review your estimate",
];
const hints = [
  "Choose the service closest to your needs.",
  "Compare the packages and pick a starting point.",
  "Open a group and tick features. Required items are added automatically.",
  "Check the totals, then choose who to message or use the quote form.",
];
const groups = [
  ["Pages and contact", "web", "chat call motion pages form"],
  ["Products and editing", "erp", "products edit stock"],
  ["Orders and payments", "store", "orders pay track login shop"],
  ["Setup and care", "security", "setup seo profile care"],
  ["Team and reports", "crm", "roles reports users views"],
  ["Sales and accounts", "erp", "buy sell books gst"],
  ["Messages and tasks", "ai", "follow sync faq reply extract flow"],
  ["Upgrades", "dashboard", "upgrade fix"],
];
const previews: Record<string, string> = { web: "maven", store: "geoco" };
export default function Builder() {
  const [g, choose] = useState(catalog[0]);
  const [basket, set] = useState<Basket>({});
  const [step, progress] = useState(0);
  const [plan, pick] = useState("Basic");
  const [opened, expand] = useState("");
  const [tour, guide] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const depth = useRef(0);
  const { required, selected, rows, summary, once, monthly } = estimate(
    g,
    basket,
    plan as Plan,
  );
  const extras = rows.filter((f) => f.id !== "base" && f.price > 0);
  function nudge(key: Parameters<typeof nudgeText>[0], count = 0) {
    const text = nudgeText(key, count);
    return text ? (
      <a
        className="quoteNote"
        href={wa(summary + "\n" + requestText)}
        onClick={() =>
          track("personalised_quote_clicked", {
            placement: key,
            category: g.id,
            plan,
          })
        }
      >
        {text}
      </a>
    ) : null;
  }
  function start() {
    guide(0);
    track("tour_started");
  }
  useEffect(() => {
    const init = initialChoice(location.search, catalog);
    const timer = setTimeout(() => {
      choose(init.group);
      pick(init.plan);
      set({});
      progress(init.step);
      try {
        if (!localStorage.getItem("catalog-tour")) start();
      } catch {
        start();
      }
    }, 0);
    function back(e: PopStateEvent) {
      if (location.hash === "#quote") return;
      depth.current = e.state?.catalogDepth || 0;
      const index = steps.indexOf(location.hash.slice(1));
      progress(index < 0 ? init.step : index);
    }
    function formLink(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (a?.closest(".picker") && a.hash === "#quote") {
        e.preventDefault();
        if (location.hash !== "#review")
          history.pushState({ catalogDepth: ++depth.current }, "", "#review");
        progress(3);
        requestAnimationFrame(() => {
          const details =
            document.querySelector<HTMLDetailsElement>("#receipt details");
          if (details) {
            details.open = true;
            details.querySelector("input")?.focus();
          }
        });
      }
    }
    const observer = new ResizeObserver(() =>
      document.documentElement.style.setProperty(
        "--catalog-space",
        (bar.current?.offsetHeight || 130) + 16 + "px",
      ),
    );
    observer.observe(bar.current!);
    window.addEventListener("popstate", back);
    document.addEventListener("click", formLink);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("popstate", back);
      document.removeEventListener("click", formLink);
      observer.disconnect();
      document.documentElement.style.removeProperty("--catalog-space");
    };
  }, []);
  useEffect(() => {
    if (tour >= 0) dialog.current?.showModal();
  }, [tour]);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, [step]);
  function go(index: number) {
    if (index < step) {
      if (depth.current > 0) history.back();
      else {
        // A direct link can start past the first step without prior wizard history.
        history.replaceState({ catalogDepth: 0 }, "", "#" + steps[index]);
        progress(index);
      }
      return;
    }
    history.pushState(
      { catalogDepth: ++depth.current },
      "",
      "#" + steps[index],
    );
    progress(index);
  }
  function finish(skip: boolean) {
    track(skip ? "tour_skipped" : "tour_completed");
    try {
      localStorage.setItem("catalog-tour", "done");
    } catch {}
    dialog.current?.close();
    guide(-1);
  }
  function change(id: string, n: number) {
    const next = n
      ? estimate(g, { ...selected, [id]: n }, plan as Plan).selected
      : removeFeature(g, selected, id);
    const lost = g.extras.filter(
      (f) => f.id !== id && selected[f.id] && !next[f.id],
    );
    if (
      lost.length &&
      !confirm("Also remove " + lost.map((f) => f.label).join(", ") + "?")
    )
      return;
    for (const f of g.extras)
      if (next[f.id] !== selected[f.id])
        track(
          (next[f.id] || 0) > (selected[f.id] || 0)
            ? "feature_added"
            : "feature_removed",
          { category: g.id, feature: f.id },
        );
    set(
      Object.fromEntries(
        Object.entries(next).filter(([key, n]) => n > (required[key] || 0)),
      ),
    );
  }
  function select(group: Group) {
    if (g !== group) {
      choose(group);
      pick("Basic");
      set({});
      expand("");
    }
    track("category_selected", { category: group.id });
    go(1);
  }
  return (
    <section className="catalog">
      <div className="wizardTop">
        <span>Step {step + 1} of 4</span>
        <button onClick={start}>Show me how</button>
      </div>
      <progress max={4} value={step + 1} aria-label="Package progress" />
      <div key={step} className="stage">
        <h1 ref={heading} tabIndex={-1}>
          {titles[step]}
        </h1>
        {step === 0 && nudge("intro")}
        {step > 0 && (
          <p className="chosen">
            {g.name}
            {step > 1 ? " · " + plan + " starting package" : ""}
          </p>
        )}
        {step === 0 && (
          <div className="choices">
            {catalog.map((c) => (
              <button
                key={c.id}
                onClick={() => select(c)}
                aria-pressed={g === c}
              >
                <ServiceIcon id={c.id} />
                <span>
                  {c.name}
                  <b>From {inr(c.base.price)}</b>
                </span>
              </button>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="plans">
            {Object.entries(g.presets).map(([name, items], index) => {
              const price = estimate(g, { ...items, ...basket }, name as Plan);
              const benefits = price.rows.filter(
                (f) => f.price > 0 && (index === 0 || f.id !== "base"),
              );
              return (
                <article key={name}>
                  <button
                    aria-pressed={plan === name}
                    onClick={() => {
                      pick(name);
                      track("package_chosen", { category: g.id, name });
                    }}
                  >
                    <ServiceIcon id={g.id} />
                    <b>{name}</b>
                    <span>
                      {inr(price.once)}
                      {price.monthly ? " + " + inr(price.monthly) + "/mo" : ""}
                    </span>
                  </button>
                  <ul>
                    {benefits.slice(-2).map((f) => (
                      <li key={f.id}>
                        {f.count > 1 ? f.count + " × " : ""}
                        {f.label}
                      </li>
                    ))}
                  </ul>
                  <details>
                    <summary>See full details</summary>
                    {index === 0 && previews[g.id] && (
                      <Image
                        unoptimized
                        src={"/work/" + previews[g.id] + "/thumb.webp"}
                        width={360}
                        height={225}
                        alt={previews[g.id] + " project preview"}
                      />
                    )}
                    {g.extras
                      .filter(
                        (f) =>
                          (name === "Basic" ||
                            f.prices[name as Plan] !== f.price) &&
                          !price.selected[f.id],
                      )
                      .map((f) => (
                        <p key={f.id}>
                          {f.label}: {inr(f.prices[name as Plan])}
                          {f.monthly ? "/month" : ""} extra
                        </p>
                      ))}
                    {price.rows.map((f) => (
                      <p key={f.id}>
                        <b>
                          {f.label} × {f.count}
                        </b>{" "}
                        {f.price === 0
                          ? "Included in " + name + " package (" + inr(0) + ")"
                          : inr(f.amount) + (f.monthly ? "/month" : "")}{" "}
                        {f.calculation} {f.detail}
                      </p>
                    ))}
                    <p>{exclusions}</p>
                  </details>
                </article>
              );
            })}
          </div>
        )}
        {step === 2 && (
          <div className="featureGroups">
            {nudge("several", extras.length)}
            {rows.some((f) => !f.price) && (
              <p>
                {rows
                  .filter((f) => !f.price)
                  .map((f) => f.label)
                  .join(", ")}{" "}
                · Included in {plan}
              </p>
            )}
            {groups.map(([name, icon, ids]) => {
              const list = g.extras.filter((f) =>
                ids.split(" ").includes(f.id),
              );
              if (!list.length) return null;
              return (
                <div key={name}>
                  <button
                    aria-expanded={opened === name}
                    onClick={() => expand(opened === name ? "" : name)}
                  >
                    <ServiceIcon id={icon} />
                    <span>{name}</span>
                    <span>
                      {list.filter((f) => selected[f.id]).length} selected
                    </span>
                    {opened === name ? "−" : "+"}
                  </button>
                  {opened === name && (
                    <div className="stage">
                      {list.map((f) => (
                        <div className="feature" key={f.id}>
                          <label>
                            <input
                              type="checkbox"
                              disabled={!!required[f.id]}
                              checked={!!selected[f.id]}
                              onChange={(e) =>
                                change(f.id, e.target.checked ? 1 : 0)
                              }
                            />
                            <span>
                              <b>{f.label}</b> ·{" "}
                              {f.max > 1
                                ? volume(f.id, selected[f.id] || 1).schedule
                                : f.prices[plan as Plan] === 0
                                  ? inr(0) +
                                    " · Included in " +
                                    plan +
                                    " package"
                                  : inr(f.prices[plan as Plan]) +
                                    (f.monthly ? "/month" : "") +
                                    (required[f.id]
                                      ? " · Part of package total"
                                      : "")}
                              <br />
                              {f.detail}
                              {!!f.needs.length && (
                                <em>
                                  Requires{" "}
                                  {f.needs
                                    .map(
                                      (k) =>
                                        g.extras.find((x) => x.id === k)?.label,
                                    )
                                    .join(", ")}
                                </em>
                              )}
                            </span>
                          </label>
                          {f.max > 1 && selected[f.id] > 0 && (
                            <>
                              <label>
                                Quantity
                                <select
                                  value={selected[f.id]}
                                  onChange={(e) =>
                                    change(f.id, Number(e.target.value))
                                  }
                                >
                                  {Array.from(
                                    {
                                      length: f.max - (required[f.id] || 1) + 1,
                                    },
                                    (_, i) => (
                                      <option key={i}>
                                        {i + (required[f.id] || 1)}
                                      </option>
                                    ),
                                  )}
                                </select>
                              </label>
                              <p>
                                {selected[f.id]}{" "}
                                {bands[f.id].unit.toLowerCase()}:{" "}
                                {volume(f.id, selected[f.id]).calculation} ={" "}
                                {inr(volume(f.id, selected[f.id]).amount)}.
                                Current unit:{" "}
                                {inr(volume(f.id, selected[f.id]).current)}
                              </p>
                              {nudge("bulk", selected[f.id])}
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div id="receipt" hidden={step !== 3}>
        {rows.map((f) => (
          <div className="entry" key={f.id}>
            <span>
              {f.label}
              {f.count > 1 ? " x " + f.count : ""}
              {f.calculation && <span className="math">{f.calculation}</span>}
              {!f.price && " - Included in " + plan}
            </span>
            <b>
              {inr(f.amount)}
              {f.monthly ? "/mo" : ""}
            </b>
          </div>
        ))}
        <p>{exclusions}</p>
        <details>
          <summary>Use the quote form</summary>
          <QuoteForm key={g.id} initial={g.service} summary={summary} />
        </details>
      </div>
      <div className="catalog-bar dark" ref={bar}>
        <div aria-live="polite">
          <span>
            <b>{inr(once)}</b> once
          </span>{" "}
          <span>
            <b>{inr(monthly)}</b>/month
          </span>
        </div>
        {step === 3 && nudge("review")}
        {step !== 3 && (
          <button onClick={() => go(3)}>What&apos;s included</button>
        )}
        {step > 0 && (
          <button className="outlineBtn" onClick={() => go(step - 1)}>
            Back
          </button>
        )}
        {step < 3 && (
          <button className="btn" onClick={() => go(step + 1)}>
            Next ↗
          </button>
        )}
        <a
          id="catalog-send"
          hidden={step !== 3}
          href={wa(summary)}
          className="btn"
          onClick={() => track("catalog_enquiry_started", { category: g.id })}
        >
          Send on WhatsApp
        </a>
      </div>
      <dialog
        ref={dialog}
        className="guide"
        aria-label="Catalog guide"
        onCancel={(e) => {
          e.preventDefault();
          finish(true);
        }}
      >
        <div aria-live="polite">
          <b>
            ☞ {tour + 1}/4 · {titles[tour]}
          </b>
          <p>{hints[tour]}</p>
        </div>
        <button className="outlineBtn" onClick={() => finish(true)}>
          Skip
        </button>{" "}
        <button
          className="btn"
          onClick={() => (tour === 3 ? finish(false) : guide(tour + 1))}
        >
          {tour === 3 ? "Done" : "Next"}
        </button>
      </dialog>
    </section>
  );
}
