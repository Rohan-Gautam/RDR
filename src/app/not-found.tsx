import { site } from "@/content/site";
export default function Missing() {
  return (
    <section>
      <small>404 / {site.name}</small>
      <h1>We can’t find that page.</h1>
      <p>Tell us what you’re looking for.</p>
      <a className="btn" href="/contact">
        Contact us ↗
      </a>
    </section>
  );
}
