import { site } from "@/content/site";
export function wa(service = "a project") {
  return (
    "https://wa.me/" +
    site.whatsapp +
    "?text=" +
    encodeURIComponent(site.message.replace("{service}", service))
  );
}
