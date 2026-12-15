"use client";
import { useState } from "react";
import {
  services,
  starters,
  offer,
  offerActive,
  inr,
  exclusions,
} from "@/content/services";
import { wa } from "@/lib/whatsapp";
import { track } from "@/lib/track";
export function Bundle() {
  const [other, pick] = useState("Security check");
  if (!offerActive()) return null;
  const base = starters.Website[0],
    extra = starters[other][0];
  const total = base + extra,
    saved = (Math.min(base, extra) * offer.discount) / 100;
  return (
    <aside className="bundle">
      <small>Starter bundle</small>
      <h3>{offer.title}</h3>
      <p>{offer.terms.replace("{percent}", String(offer.discount))}</p>
      <label>
        Pair a one-page website with
        <select
          value={other}
          onChange={(e) => {
            pick(e.target.value);
            track("bundle_select", { service: e.target.value });
          }}
        >
          {services
            .filter(([, , key]) => key !== "Website")
            .map(([name, , key]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
        </select>
      </label>
      <div aria-live="polite">
        <div className="lineItem">
          <span>Website</span>
          {inr(base)}
        </div>
        <div className="lineItem">
          <span>{other}</span>
          {inr(extra)}
        </div>
        <div className="lineItem">
          <span>Booked separately</span>
          <s>{inr(total)}</s>
        </div>
        <div className="lineItem">
          <span>Together from</span>
          <strong>{inr(total - saved)}</strong>
        </div>
        <b>Save {inr(saved)} on development</b>
      </div>
      <p className="fees">{exclusions}</p>
      <a className="btn" href={wa("a starter website + " + other + " bundle")}>
        Ask about this bundle ↗
      </a>
    </aside>
  );
}
