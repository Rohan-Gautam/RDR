"use client";
import { useState, useEffect } from "react";
import {
  services,
  catalog,
  estimate,
  requestText,
  starters,
  rates,
  inr,
  exclusions,
} from "@/content/services";
import { wa } from "@/lib/whatsapp";
import { track } from "@/lib/track";
function syncLinks(choice: string) {
  document
    .querySelectorAll<HTMLAnchorElement>(
      '.hero a[href^="https://wa.me/"],.bar a[href^="https://wa.me/"]',
    )
    .forEach((a) => (a.href = wa(choice)));
}
export default function Estimate() {
  const [service, choose] = useState(services[0][2]);
  const [full, expand] = useState(false);
  const [price, scope] = (full ? rates : starters)[service];
  const tier = full ? "Expanded" : "Starter";
  const [selected, setSelected] = useState(false);
  const href = "/contact?" + new URLSearchParams({ service, tier });
  const group = catalog.find((c) => c.service === service);
  const choice = group
    ? estimate(group, {}, full ? "Standard" : "Basic").summary
    : tier + " " + service;
  useEffect(() => {
    syncLinks(choice);
    document
      .querySelector("a[data-personalised]")
      ?.setAttribute("href", wa(choice + "\n" + requestText));
    if (selected)
      document
        .querySelectorAll<HTMLAnchorElement>("header .btn,.bar a:last-child")
        .forEach((a) => (a.href = href + "#quote"));
  }, [choice, selected, href]);
  return (
    <div id="estimate" className="estimate col-span-5">
      <div className="ticket dark">
        <div className="ticketTop">
          <small>Project estimate</small>
          <span aria-hidden>✳</span>
        </div>
        <label>
          What do you need?
          <select
            value={service}
            onChange={(e) => {
              setSelected(true);
              choose(e.target.value);

              expand(false);
              track("estimate_service", { service: e.target.value });
            }}
          >
            {services.map(([name, , key]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="tiers">
          {["Starter", "Expanded"].map((t, i) => (
            <button
              key={t}
              aria-pressed={tier === t}
              onClick={() => {
                setSelected(true);
                expand(!!i);

                track("estimate_scope", { service, tier: t });
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <div className="price">
            <small>From</small> {inr(price)}
          </div>
          <p>{scope}</p>
        </div>
        <div className="costs">{exclusions}</div>
        <div className="links">
          <a className="btn" href={href + "#quote"}>
            Get my free quote ↗
          </a>
          <a href={wa(choice)}>WhatsApp ↗</a>
        </div>
      </div>
    </div>
  );
}
