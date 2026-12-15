import { contacts, starters, inr } from "@/content/services";
import { headlines, sub } from "@/content/copy";
import { projects } from "@/content/projects";
import Image from "next/image";
import { site } from "@/content/site";
import { wa } from "@/lib/whatsapp";
import { SplitHeadline } from "../motion/Reveal";
import Estimate from "./Estimate";
import Poster from "../three/HeroPoster";
export default function Hero() {
  return (
    <section className="hero grid12" id="start">
      <div className="col-span-7">
        <small>
          <i /> Independent software studio · India
        </small>
        <SplitHeadline lines={headlines[site.variant]} />
        <p>{sub}</p>
        {site.showPricing && (
          <a className="mobilePrice" href="#estimate">
            One-page websites from {inr(starters.Website[0])} ↓
            <span>Development only · See scope and extras</span>
          </a>
        )}
        <div className="links">
          <a className="btn" href={wa()}>
            Chat on WhatsApp ↗
          </a>
          <a className="chat" href="#work">
            See our work ↓
          </a>
        </div>
        <div className="personal">
          {contacts.map((c) => (
            <div key={c.name}>
              <a href={c.tel}>
                {c.name} · {c.phone}
              </a>
            </div>
          ))}
        </div>
        <div className="projectPeek">
          {projects.map((p) => (
            <a key={p.slug} href={"/work/" + p.slug}>
              <Image
                unoptimized
                width={360}
                height={225}
                src={"/work/" + p.slug + "/thumb.webp"}
                alt=""
              />
              <span>{p.name} ↗</span>
            </a>
          ))}
        </div>
      </div>
      {site.showPricing ? <Estimate /> : <Poster />}
    </section>
  );
}
