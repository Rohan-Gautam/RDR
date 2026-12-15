import { site } from "@/content/site";
import { sub, faq } from "@/content/copy";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { team } from "@/content/team";
export const routes: Record<string, string[]> = {
  "/": ["Websites and business software", sub],
  "/catalog": ["Service catalog","Build a project estimate in rupees."],
  "/services": [
    "Services",
    "Website development, e-commerce, custom software, security and automation across India.",
  ],
  "/about": [
    "About",
    "Meet the team behind your website, software and security.",
  ],
  "/work": [
    "Selected work",
    "Explore a live online store and a B2B product catalog.",
  ],
  "/contact": [
    "Get a free quote",
    "Talk to our team or request a quote for your project.",
  ],
  "/privacy": ["Privacy", "How we handle your enquiry and contact details."],
  ...Object.fromEntries(
    projects.map((p) => [
      "/work/" + p.slug,
      [p.name, p.role + ". " + p.result],
    ]),
  ),
};
export function meta(path: string) {
  const [name, description] = routes[path] || routes["/"],
    title = name + " | " + site.name,
    url = new URL(path, site.url).href,
    images = [new URL("/opengraph-image", site.url).href];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
export function Schema({ path }: { path: string }) {
  const org = {
    name: site.name,
    url: site.url,
    telephone: site.phone,
    areaServed: [site.area, "Meerut", "Ghaziabad", "Delhi NCR", "India"],
    sameAs: team.map((t) => t.linkedin),
    ...(site.email ? { email: site.email } : {}),
    ...(site.address.show ? { address: site.address.display } : {}),
  };
  const paths = [
    "/",
    ...(path.startsWith("/work/") ? ["/work"] : []),
    ...(path === "/" ? [] : [path]),
  ];
  const data: unknown[] = [
    ...["Organization", "ProfessionalService"].map((t) => ({
      "@type": t,
      ...org,
    })),
    {
      "@type": "BreadcrumbList",
      itemListElement: paths.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: routes[p][0],
        item: new URL(p, site.url).href,
      })),
    },
  ];
  if (path === "/" || path === "/services")
    data.push(
      ...services.map(([name, description]) => ({
        "@type": "Service",
        name,
        description,
        provider: { "@type": "Organization", ...org },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    );
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": data,
        }).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
