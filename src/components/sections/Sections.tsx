import { Bundle } from "./Bundle";
import { Device } from "../motion/DeviceScroller";
import Image from "next/image";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { projects } from "@/content/projects";
import {
  choices,
  services,
  rates,
  inr,
  nudgeText,
  requestText,
  starters,
  exclusions,
} from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { faq } from "@/content/copy";
import { Reveal } from "../motion/Reveal";
import { wa } from "@/lib/whatsapp";
export function Proof() {
  return (
    <section className="proof">
      <small>
        <i /> Selected work
      </small>
      {projects.map((p) => (
        <a href={"/work/" + p.slug} key={p.slug}>
          <Image
            unoptimized
            width={360}
            height={225}
            src={"/work/" + p.slug + "/thumb.webp"}
            alt=""
          />
          <span>
            {p.name} ↗ <small>{p.credit}</small>
          </span>
        </a>
      ))}
    </section>
  );
}
export function Rows({
  title,
  rows,
  dark = false,
}: {
  title: string;
  rows: string[][];
  dark?: boolean;
}) {
  return (
    <section
      className={
        "grid12 rows " +
        (title === "How we work" ? "process " : "") +
        (dark ? "dark" : "")
      }
    >
      <div className="col-span-5">
        <h2>{title}</h2>
        {rows === services && site.showPricing && <Bundle />}
      </div>
      <div className="col-span-7">
        {rows.map(([n, d, s, more], i) => (
          <Reveal key={n}>
            <article>
              <small>0{i + 1} /</small>
              <div>
                <h3>{n}</h3>
                <p>{d}</p>
                {s && (
                  <>
                    {site.showPricing && rates[s] ? (
                      <div className="rate">
                        {[starters[s], rates[s]].map(
                          ([price, scope], index) => (
                            <div key={price}>
                              {(s === "Website" || s === "Online store") && (
                                <figure className="sample">
                                  <Image
                                    unoptimized
                                    width={960}
                                    height={600}
                                    src={
                                      s === "Website"
                                        ? index
                                          ? "/work/maven/detail.webp"
                                          : "/work/maven/cover.webp"
                                        : index
                                          ? "/work/geoco/cover.webp"
                                          : "/work/geoco/detail.webp"
                                    }
                                    alt=""
                                  />
                                  <figcaption>
                                    Example ·{" "}
                                    {s === "Website"
                                      ? index
                                        ? "Product directory"
                                        : "Landing page"
                                      : index
                                        ? "Storefront"
                                        : "Product feature"}
                                  </figcaption>
                                </figure>
                              )}
                              <strong>
                                {index ? "Expanded" : "Starter"} · from{" "}
                                {inr(price)}
                              </strong>
                              <div>{scope}</div>
                              <a
                                className="chat"
                                href={
                                  "/contact?" +
                                  new URLSearchParams({
                                    service: s,
                                    tier: index ? "Expanded" : "Starter",
                                  }) +
                                  "#quote"
                                }
                              >
                                Quote {index ? "expanded" : "starter"} ↗
                              </a>
                            </div>
                          ),
                        )}
                        <details className="fees">
                          <summary>Extra costs & terms</summary>
                          {exclusions} Confirm revisions and support in your
                          quote.
                        </details>
                      </div>
                    ) : (
                      <div>{more}</div>
                    )}
                    <a className="chat" href={wa(s)}>
                      Discuss {n.toLowerCase()} on WhatsApp ↗
                    </a>
                  </>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function Services() {
  return (
    <>
      <Rows title="Services" rows={services} dark />
      <div className="ticker" aria-hidden>
        <div>
          {[0, 1].map((n) => (
            <span key={n}>
              {services.map((s) => s[0]).join("　 /　 ")}　 /　{" "}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
export function Work() {
  return (
    <section id="work">
      <small>
        <i /> 01 / Selected work
      </small>
      <h2>See what we’ve built.</h2>
      {projects.map((p) => (
        <article className="showcase" key={p.slug}>
          <div className="grid12">
            <div className="col-span-4">
              <small>{p.type}</small>
              <h3>{p.name}</h3>
              <p>{p.problem}</p>
              <p>{p.result}</p>
              <div className="credit">{p.role}</div>
              <a className="btn" href={"/work/" + p.slug}>
                Read case study ↗
              </a>
              <div>
                <a className="chat" href={wa(p.service)}>
                  Discuss a similar project ↗
                </a>
              </div>
              {p.live && (
                <a
                  className="chat"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={p.url}
                >
                  Visit live site ↗
                </a>
              )}
            </div>
            <a
              className="col-span-8 block"
              aria-label={"View " + p.name + " case study"}
              href={"/work/" + p.slug}
            >
              <Device project={p} />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
export function Team({ about = false }) {
  return (
    <section className="founders">
      <small>
        <i /> Your project team
      </small>
      <h2>Meet the team.</h2>
      <div className="people">
        {team.map((m) => (
          <div key={m.name}>
            {m.photo ? (
              <Image
                unoptimized
                className="portrait"
                src={m.photo}
                width={640}
                height={640}
                alt=""
              />
            ) : (
              <div className="initial" aria-hidden>
                {m.name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
                <em>.</em>
              </div>
            )}
            <small>{m.title}</small>
            <h3>{m.name}</h3>
            {m.role && <strong>{m.role}</strong>}
            {m.shortBio && <p>{m.shortBio}</p>}
            <div className="links">
              <a className="outlineBtn" href={m.showPhone ? wa() : "/contact"}>
                {m.showPhone ? "WhatsApp" : "Contact"} ↗
              </a>
              {about && (
                <a
                  aria-label={m.name + " on LinkedIn"}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={m.linkedin}
                >
                  <b className="bg-black text-white px-2 py-1">in</b>
                </a>
              )}
              {m.showPhone && (
                <a href={"tel:" + m.phone.replace(/ /g, "")}>{m.phone}</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Quotes({ slug }: { slug?: string }) {
  const list = testimonials.filter(
    (t) => t.approved && (!slug || slug === t.slug),
  );
  return list.length ? (
    <section>
      <h2>Client words</h2>
      {list.map((q) => (
        <blockquote key={q.by}>
          {q.quote} — {q.by}
        </blockquote>
      ))}
    </section>
  ) : null;
}
export function Faq() {
  return (
    <section>
      <h2>Common questions</h2>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export function Final({ home = false }: { home?: boolean } = {}) {
  return (
    <section className="dark final">
      <small>
        <i /> Free project quote
      </small>
      <h2>What do you need?</h2>
      <p>
        Pick a starting point, or tell {site.primary} what you’re trying to do.
      </p>
      <div className="links">
        {site.freeAudit && (
          <a className="btn" href="/contact?service=Security%20check">
            Free 15-minute website and security quick-check ↗
          </a>
        )}
        {choices.map((c) => (
          <a
            className="outlineBtn"
            key={c}
            href={"/contact?service=" + encodeURIComponent(c) + "#quote"}
          >
            {c} ↗
          </a>
        ))}
      </div>
      {home && nudgeText("home") && (
        <p>
          <a className="chat" data-personalised href={wa(requestText)}>
            {nudgeText("home")}
          </a>
        </p>
      )}
      <a className="btn mt-8" href={wa()}>
        Chat on WhatsApp ↗
      </a>
    </section>
  );
}
