import { Schema, meta } from "@/lib/seo";
export const metadata = meta("/privacy");
export default function Page() {
  return (
    <section>
      <Schema path="/privacy" />
      <h1>Privacy</h1>
      <p>
        We use your name, preferred contact details, project preferences and any
        email or notes you provide to respond to your enquiry.
      </p>
      <p>
        Requests may be stored in hosting logs or delivered by email using
        Resend. Please leave passwords and sensitive information out of the
        form.
      </p>
      <p>
        We may measure page visits, contact clicks and form steps. We do not
        include your contact details in these events. External sites such as
        WhatsApp and LinkedIn apply their own privacy policies.
      </p>
      <a className="btn" href="/contact">
        Request a correction or deletion ↗
      </a>
    </section>
  );
}
