export const services = [
  [
    "Business websites",
    "Give customers a place to check your services and contact you.",
    "Website",
    "Service pages, enquiry forms and search basics",
  ],
  [
    "Online stores",
    "Take orders on WhatsApp or add online payment and order tracking.",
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
    "One mobile-friendly page with your text, photos, phone and WhatsApp. Forms and extra pages cost more.",
  ],
  "Online store": [
    9999,
    "Up to 10 products with WhatsApp orders. Checkout, stock and tracking cost extra.",
  ],
  "Software/dashboard": [
    14999,
    "One read-only dashboard from your CSV. Login, editing and live data cost extra.",
  ],
  "Security check": [
    2499,
    "HTTPS and header report for one site. Fixes and retesting cost extra.",
  ],
  "AI automation": [
    7499,
    "Draft replies for one enquiry type. You approve each draft. Integrations cost extra.",
  ],
};
export const exclusions =
  "Domain, hosting, paid tools, transaction fees and applicable taxes are extra.";
export const rates: Record<string, [number, string]> = {
  Website: [
    15000,
    "Up to five pages, a contact form and WhatsApp. Extra pages cost more.",
  ],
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
    "Alternative scope: one FAQ assistant using your supplied answers on one website. Email workflows quoted separately.",
  ],
};
export const inr = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const offer = {
  discount: 10,
  title: "Pair two services",
  terms:
    "Book two services together for 10% off the lower development fee. This example uses starter prices.",
};
