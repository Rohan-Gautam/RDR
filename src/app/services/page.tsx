import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/services");
import { Services, Proof, Final, Faq } from "@/components/sections/Sections";
export default function Page() {
  return (
    <>
      <Schema path="/services" />
      <section className="intro">
        <small>
          <i /> Services & pricing
        </small>
        <h1>Start small. Add what you need.</h1>
        <p>
          Compare the essentials with a larger build. If your budget falls
          between the two, tell us which features matter most.
        </p>
        <a href="/contact" className="btn">
          Ask for a custom quote ↗
        </a>
      </section>
      <Services />
      <Proof />
      <Faq />
      <Final />
    </>
  );
}
