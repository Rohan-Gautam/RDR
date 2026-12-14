export const services = [
  [
    "Business websites",
    "A site that explains what you do in five seconds and makes it easy to contact you. Fast on phones, easy to find on Google.",
    "Website",
    "Service pages, enquiry forms and search basics",
  ],
  [
    "Online stores",
    "From product catalog to checkout, with payments, orders, stock and an admin panel you can actually use.",
    "Online store",
    "Razorpay checkout, order tracking and inventory",
  ],
  [
    "Software and dashboards",
    "Replace spreadsheets and endless WhatsApp forwarding with a single place to manage work.",
    "Software/dashboard",
    "Custom applications, admin panels and CRMs",
  ],
  [
    "Security check-up",
    "Check your site before launch or after a scare. We review the basics and help fix gaps.",
    "Security check",
    "HTTPS, security headers, access and password hygiene",
  ],
  [
    "AI automation",
    "Answer repeat questions and spend less time forwarding the same information.",
    "AI automation",
    "Chatbots and routine workflow automation",
  ],
];
export const choices = [...services.map((s) => s[2]), "Not sure"];

export const starters: Record<string, [number, string]> = {
  Website: [
    4999,
    "One mobile-friendly page with your services, phone and WhatsApp. You supply text and images.",
  ],
  "Online store": [
    9999,
    "A catalog of up to 10 products with WhatsApp orders. No online payment gateway.",
  ],
  "Software/dashboard": [
    14999,
    "One read-only dashboard from a CSV file you provide. No accounts or live connections.",
  ],
  "Security check": [
    2499,
    "A review of HTTPS and security headers for one site, with written findings. Fixes cost extra.",
  ],
  "AI automation": [
    7499,
    "One email reply drafting workflow for a single enquiry type. You review each draft.",
  ],
};
export const exclusions =
  "Development fees only. Domain, hosting, paid tools, transaction fees and applicable taxes are extra. We quote custom features separately.";
export const rates: Record<string, [number, string]> = {
  Website: [15000, "Up to five pages with a contact form and WhatsApp link."],
  "Online store": [
    45000,
    "Up to 20 products, one payment gateway and order tracking.",
  ],
  "Software/dashboard": [
    65000,
    "One internal dashboard with sign-in, one data source and a report.",
  ],
  "Security check": [
    5000,
    "One website review covering HTTPS, headers and access settings. Fixes quoted separately.",
  ],
  "AI automation": [
    20000,
    "One FAQ assistant using your supplied answers on one website.",
  ],
};
export const inr = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const offer = {
  discount: 10,
  title: "Pair two services",
  terms:
    "Book two services together for 10% off the lower development fee. This example uses starter prices.",
};
