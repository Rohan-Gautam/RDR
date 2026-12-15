import { contacts, message } from "./pricing";
export const site = {
  name: "RDR Technical Solutions",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rohangautam.app",
  primary: contacts[0].name,
  area: "Serving Meerut, Delhi NCR and businesses across India",
  phone: contacts[0].phone,
  tel: contacts[0].tel,
  whatsapp: contacts[0].digits,
  message,
  email: "rdrtechnicalsolutions@gmail.com" as string | null,
  address: { display: "007, Plot 18, A Block, Gokul Vihar, Rohta Road, Meerut, 250002", show: true },
  socials: [] as { name: string; url: string }[],
  showPricing: true,
  freeAudit: false,
  variant: 0,
};
