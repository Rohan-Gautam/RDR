import Image from "next/image";
import { wa } from "@/lib/whatsapp";
import { Schema, meta } from "@/lib/seo";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return meta("/work/" + (await params).slug);
}
import { projects } from "@/content/projects";
import { Device } from "@/components/motion/DeviceScroller";
import { Rows, Quotes } from "@/components/sections/Sections";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export default async function Case({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <Schema path={"/work/" + slug} />
      <section className="dark intro">
        <small>{p.credit}</small>
        <h1>{p.name}</h1>
        <p>{p.problem}</p>
        <div className="credit">Our role · {p.role}</div>
        {p.live && (
          <a
            className="btn"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live site ↗
          </a>
        )}
      </section>
      <section className="grid12 gallery">
        <div className="col-span-9">
          <Device project={p} />
          <figure>
            <Image
              unoptimized
              width={1440}
              height={slug === "maven" ? 900 : 810}
              src={"/work/" + slug + "/detail.webp"}
              alt={p.detail}
            />
            <figcaption>{p.detail}</figcaption>
          </figure>
          <a className="btn mt-6" href={wa(p.service)}>
            Discuss a similar project ↗
          </a>
        </div>
        <div className="col-span-3">
          <Device mobile project={p} />
        </div>
      </section>
      <Rows
        title="What we did"
        rows={[
          ["Contribution", p.solution],
          ["Customer experience", p.result],
          [
            slug === "geoco" ? "Technology" : "Catalog features",
            p.tech.join(" · "),
          ],
        ]}
      />
      <Quotes slug={slug} />
      <section className="dark">
        <h2>Want something like this?</h2>
        <a
          className="btn"
          href={"/contact?service=" + encodeURIComponent(p.service) + "#quote"}
        >
          Tell us about your business ↗
        </a>
      </section>
    </>
  );
}
