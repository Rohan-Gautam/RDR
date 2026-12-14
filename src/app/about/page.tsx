import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/about");
import { Team, Rows, Final } from "@/components/sections/Sections";
import { steps, why } from "@/content/copy";
import { site } from "@/content/site";
export default function Page() {
  return (
    <>
      <Schema path="/about" />
      <section className="dark intro">
        <small>About / {site.name}</small>
        <h1>The people behind your project.</h1>
        <p>
          {site.area}. Your first conversation is with {site.primary}, who
          coordinates the project with our frontend and backend developers.
        </p>
        <a href="/contact" className="btn">
          Discuss your project ↗
        </a>
      </section>
      <Team about />
      <Rows title="How we work" rows={steps} dark />
      <Rows title="What matters to us" rows={why} />
      <Final />
    </>
  );
}
