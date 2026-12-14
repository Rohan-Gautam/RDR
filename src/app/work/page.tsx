import Poster from "@/components/three/HeroPoster";
import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/work");
import { Work, Final } from "@/components/sections/Sections";
export default function Index() {
  return (
    <>
      <Schema path="/work" />
      <section className="dark grid12 workIntro">
        <div className="col-span-7">
          <small>
            <i /> Portfolio
          </small>
          <h1>From browsing to buying.</h1>
          <p>
            Explore a product catalog built for enquiries and an online store
            with a working checkout.
          </p>
          <a className="btn" href="#work">
            Explore projects ↓
          </a>
        </div>
        <Poster />
      </section>
      <Work />
      <Final />
    </>
  );
}
