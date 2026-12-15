import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/");
import Hero from "@/components/sections/Hero";
import {
  Services,
  Work,
  Team,
  Quotes,
  Faq,
  Final,
  Rows,
} from "@/components/sections/Sections";
import { steps } from "@/content/copy";

export default function Home() {
  return (
    <>
      <Schema path="/" />
      <Hero />
      <Work />
      <Services />
      <Rows title="How we work" rows={steps} />
      <Team />
      <Quotes />
      <Faq />
      <Final home />
    </>
  );
}
