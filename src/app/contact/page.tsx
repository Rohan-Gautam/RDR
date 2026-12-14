import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/contact");
import { choices, services } from "@/content/services";
import QuoteForm from "@/components/forms/QuoteForm";
import { Actions } from "@/components/layout/Chrome";
import { Proof, Quotes } from "@/components/sections/Sections";
import { site } from "@/content/site";
import { wa } from "@/lib/whatsapp";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; tier?: string }>;
}) {
  const query = await searchParams;
  const service =
    query.service && choices.includes(query.service)
      ? query.service
      : undefined;
  const tier =
    service &&
    services.some((row) => row[2] === service) &&
    site.showPricing &&
    ["Starter", "Expanded"].includes(query.tier || "")
      ? query.tier
      : undefined;
  return (
    <>
      <Schema path="/contact" />
      <section className="dark grid12 contactPage">
        <div className="col-span-5">
          <small>
            <i /> Free project quote
          </small>
          <h1>What can we build for you?</h1>
          <p>
            Choose how we should reply. We’ll discuss pages, timing and cost
            before you decide.
          </p>
          <p>
            {site.primary}
            <br />
            Client Success & Strategy
          </p>
          <Actions />
          <a
            className="btn mt-5 mb-10"
            href={wa(tier ? tier + " " + service : service)}
          >
            Chat on WhatsApp ↗
          </a>
        </div>
        <div className="col-span-7">
          <QuoteForm initial={service} tier={tier} />
        </div>
      </section>
      <Proof />
      <Quotes />
    </>
  );
}
