// Edit INR amounts here. Starter/expanded rows feed legacy pages and exact catalog presets.
// Keep IDs stable. Set dependencies by ID, update lastUpdated and run node --experimental-strip-types --test tests/pricing.mjs.
// Per-feature amounts are proposed estimates. Comparable advertised scopes vary.
export const lastUpdated = "2026-12-15";
export const contacts = [
  {
    name: "Rahul Teotia",
    title: "Co-founder",
    role: "Security, Client Success and Strategy",
    phone: "+91 82799 08522",
  },
  {
    name: "Ayush Raj",
    title: "Management Head",
    role: "Security, Client Success and Strategy",
    phone: "+91 92113 69474",
  },
].map((c) => ({
  ...c,
  digits: c.phone.replace(/\D/g, ""),
  tel: "tel:" + c.phone.replace(/ /g, ""),
}));
export const picker = {
  title: "Choose a contact",
  close: "Close contact options",
  chat: "WhatsApp",
  call: "Call",
  quote: "Use quote form",
  cancel: "Cancel",
  people: [contacts[1], contacts[0]],
};
export const message =
  "Hi RDR, I'm interested in {service}. My business is ___.";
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
export const choices = [...services.map((s) => s[2]), "CRM", "ERP", "Not sure"];

export const starters: Record<string, [number, string]> = {
  Website: [
    2500,
    "One mobile-friendly page with your text, photos, phone and WhatsApp. Forms and extra pages cost more.",
  ],
  "Online store": [
    6000,
    "Up to 10 products with WhatsApp orders. Checkout, stock and tracking cost extra.",
  ],
  "Software/dashboard": [
    8500,
    "One read-only dashboard from your CSV. Login, editing and live data cost extra.",
  ],
  "Security check": [
    1500,
    "HTTPS and header report for one site. Fixes and retesting cost extra.",
  ],
  "AI automation": [
    4500,
    "Draft replies for one enquiry type. You approve each draft. Integrations cost extra.",
  ],
};
export const exclusions =
  "Domain, hosting, paid tools, payment gateway fees and applicable GST are extra.";
// Bands end at the inclusive number of EXTRA units. Page 1 is already paid for.
export const bands: Record<
  string,
  { unit: string; offset: number; tiers: [number, number][] }
> = {
  pages: {
    unit: "Pages",
    offset: 1,
    tiers: [
      [2, 1250],
      [5, 1000],
      [12, 850],
    ],
  },
  products: {
    unit: "Batches of 10",
    offset: 0,
    tiers: [
      [2, 2000],
      [5, 1500],
      [10, 1200],
    ],
  },
  views: {
    unit: "Extra views",
    offset: 0,
    tiers: [
      [2, 2000],
      [5, 1600],
      [10, 1250],
    ],
  },
  users: {
    unit: "Extra users",
    offset: 0,
    tiers: [
      [5, 500],
      [10, 400],
      [25, 300],
    ],
  },
};
export function volume(id: string, count: number) {
  const band = bands[id];
  let start = 0,
    amount = 0,
    current = 0;
  const parts: string[] = [],
    labels: string[] = [];
  for (const [end, rate] of band.tiers) {
    const units = Math.min(count, end) - start;
    labels.push(
      start +
        1 +
        band.offset +
        "–" +
        (end + band.offset) +
        " at " +
        inr(rate) +
        " each",
    );
    if (units > 0) {
      amount += units * rate;
      current = rate;
      parts.push(units + " × " + inr(rate));
    }
    start = end;
  }
  return {
    amount,
    current,
    calculation: parts.join(" + "),
    schedule: band.unit + " " + labels.join(", "),
  };
}
export const nudges = {
  intro: {
    enabled: true,
    text: "Ask for a personalised quote",
  },
  several: {
    enabled: true,
    text: "Selecting several features? Ask for a personalised bundle quote.",
  },
  review: { enabled: true, text: "Ask for a personalised quote" },
  home: {
    enabled: true,
    text: "Need a different mix of features? Ask for a personalised quote.",
  },
  bulk: {
    enabled: true,
    text: "Need more than {count}? Ask us for a better bulk price.",
  },
};
export const requestText = "I'd like a personalised quote for this";
export function nudgeText(key: keyof typeof nudges, count = 0) {
  const n = nudges[key];
  if (
    !n.enabled ||
    (key === "several" && count < 2) ||
    (key === "bulk" && count < 2)
  )
    return "";
  return n.text.replace("{count}", String(count));
}
export const inr = (amount: number) =>
  "\u20b9" + amount.toLocaleString("en-IN");
// Five pages use four marginal page charges plus this package form fee.
const standardForm = 2500;
const gatewayPrice = 9000;
const trackingPrice = 8000;
export const rates: Record<string, [number, string]> = {
  Website: [
    starters.Website[0] + volume("pages", 4).amount + standardForm,
    "Up to five pages, a contact form and WhatsApp. Extra pages cost more.",
  ],
  "Online store": [
    starters["Online store"][0] +
      volume("products", 1).amount +
      gatewayPrice +
      trackingPrice,
    "Up to 20 products, one payment gateway and order tracking.",
  ],
  "Software/dashboard": [
    32000,
    "One internal dashboard with sign-in, one data source and a report.",
  ],
  "Security check": [
    3500,
    "One website review covering HTTPS, headers and access settings. Fixes quoted separately.",
  ],
  "AI automation": [
    12000,
    "Alternative scope: one FAQ assistant using your supplied answers on one website. Email workflows quoted separately.",
  ],
};
export const offer = {
  enabled: true,
  endsAt: "",
  discount: 10,
  title: "Pair two services",
  terms:
    "Book two services together for {percent}% off the lower development fee. This example uses starter prices.",
};

export function offerActive(now = Date.now()) {
  return (
    offer.enabled &&
    offer.discount > 0 &&
    offer.discount <= 100 &&
    (!offer.endsAt || Date.parse(offer.endsAt) > now)
  );
}
export type Plan = "Basic" | "Standard" | "Full";
// Standard and Full columns override the regular fee. Unlisted work takes equal effort across plans.
const specials: Record<string, [number, number]> = {
  motion: [500, 0], // Reuse the package section layouts.
  form: [standardForm, 0], // Sender setup is shared with the store on Full.
  setup: [750, 0], // One deployment with the rest of the build.
  seo: [1000, 0], // Reuse the page structure for metadata.
  profile: [750, 500], // Reuse the contact and map details.
  edit: [4000, 3500], // Share the admin shell.
  stock: [5000, 4500], // Product data model already exists.
  login: [4000, 3500], // Reuse order data.
  shop: [9000, 8500], // Reuse checkout and stock components.
  roles: [4500, 4000], // Team setup shares the user list.
  reports: [2750, 2500], // Shared queries.
  follow: [4250, 4000], // Reuse lead templates.
  sync: [5750, 5500], // Shared lead mapping.
  buy: [4250, 4000], // Shared item catalogue.
  sell: [4250, 4000], // Shared invoice data.
  books: [6250, 6000], // Reuse purchase and sales records.
  gst: [3250, 3000], // Reuse billing layout.
  reply: [8000, 7500], // FAQ content already supplied.
  extract: [5750, 5500], // Reuse workflow mapping.
  flow: [4750, 4500], // Shared automation setup.
  fix: [2750, 2500], // Review already identifies settings.
  care: [950, 900], // Familiar code reduces monthly maintenance time.
};
// Chat and call are already part of the starter promise. Orders, payments and tracking
// retain their integration fees. Volume items use the same marginal bands across plans.
function item(
  id: string,
  label: string,
  price: number,
  detail: string,
  needs: string[] = [],
  max = 1,
  monthly = false,
) {
  const [Standard, Full] = specials[id] ?? [price, price];
  const prices = { Basic: price, Standard, Full };
  return {
    id,
    label,
    price,
    prices,
    detail,
    needs,
    max: bands[id]?.tiers.at(-1)?.[0] ?? max,
    monthly,
  };
}
type Item = ReturnType<typeof item>;
export type Basket = Record<string, number>;
function group(
  id: string,
  name: string,
  service: string,
  audience: string,
  base: Item,
  extras: Item[],
  standard: Basket,
  full: Basket,
) {
  return {
    id,
    name,
    service,
    audience,
    base,
    extras,
    presets: { Basic: {}, Standard: standard, Full: full },
  };
}
function base(service: string, label: string) {
  const [price, scope] = starters[service];
  return item("base", label, price, scope);
}
function upgrade(service: string, label: string) {
  return item(
    "upgrade",
    label,
    rates[service][0] - starters[service][0],
    rates[service][1],
  );
}
const web = "Website",
  store = "Online store",
  dash = "Software/dashboard",
  ai = "AI automation",
  security = "Security check";
const page = item(
  "pages",
  "Extra page",
  bands.pages.tiers[0][1],
  "One more page using your text and photos.",
  [],
  12,
);
// Store base = website + first product batch + orders. Standard = base + second batch + gateway + tracking.
const orderPrice = 1500;
const batch = item(
  "products",
  "10 more products",
  bands.products.tiers[0][1],
  "We upload up to ten supplied photos, names and prices per batch.",
  [],
  10,
);
const maintenance = item(
  "care",
  "Monthly maintenance",
  1000,
  "One hour of edits or updates each month. Further work quoted separately.",
  [],
  1,
  true,
);
const commerce = (existing: boolean) => [
  item(
    "pay",
    "Online payments",
    gatewayPrice,
    "Connect one approved payment gateway.",
    existing ? [] : ["orders"],
  ),
  item(
    "track",
    "Order tracking",
    trackingPrice,
    "Customers can check the status you set.",
    existing ? [] : ["orders"],
  ),
  item(
    "login",
    "Customer accounts",
    4500,
    "Customers sign in to see past orders.",
    existing ? [] : ["orders"],
  ),
  item(
    "shop",
    "Full shopping cart",
    9500,
    "Cart, checkout, standard invoices and stock counts for one shop.",
    ["pay", "track", "login"],
  ),
];
export const catalog = [
  // NEXWEB advertises ₹1,800 for one page, Graphikk ₹5,000 per extra page. Keep our supplied-content scope.
  group(
    "web",
    "Business website",
    web,
    "For a clinic, shop or local service.",
    base(web, "One page"),
    [
      item(
        "chat",
        "WhatsApp button",
        0,
        "Included. Customers can message you directly.",
      ),
      item(
        "call",
        "Call button and map",
        0,
        "Included. Add your phone and one Google Maps link.",
      ),
      item(
        "motion",
        "Smooth scrolling",
        750,
        "Gentle transitions between page sections.",
      ),
      page,
      item(
        "form",
        "Email enquiry form",
        3000,
        "One form sends enquiries to your inbox after sender setup.",
      ),
      { ...batch, label: "Product list · 10 per batch" },
      item(
        "edit",
        "Edit text and images",
        4500,
        "One owner can update page content.",
      ),
      item(
        "stock",
        "Manage products",
        5500,
        "Add, edit or remove products yourself.",
        ["products"],
      ),
      item(
        "orders",
        "Take orders",
        orderPrice,
        "Receive product requests by WhatsApp or a simple form.",
        ["products"],
      ),
      ...commerce(false),
      item(
        "setup",
        "Domain and hosting setup",
        1000,
        "Connect one domain to your hosting account.",
      ),
      item(
        "seo",
        "Search basics",
        1500,
        "Set page titles and descriptions for up to five pages.",
      ),
      item(
        "profile",
        "Google Business Profile",
        1000,
        "Help setting up one location. Google handles verification.",
      ),
      maintenance,
    ],
    { pages: 4, form: 1 },
    { pages: 4, shop: 1, stock: 1 },
  ),
  // Existing ₹6,000–25,000 for 10–20 products. No comparable itemised market range verified.
  group(
    "store",
    "Online store",
    store,
    "For shops ready to take orders.",
    base(store, "10 products and WhatsApp orders"),
    [batch, ...commerce(true), maintenance],
    { products: 1, pay: 1, track: 1 },
    { products: 1, shop: 1 },
  ),
  group(
    "dashboard",
    "Reporting dashboard",
    dash,
    "For teams using spreadsheets.",
    base(dash, "CSV dashboard"),
    [
      upgrade(dash, "Add sign-in, a data source and report"),
      item(
        "views",
        "Extra dashboard view",
        bands.views.tiers[0][1],
        "Another chart or table from the same data.",
      ),
      maintenance,
    ],
    { upgrade: 1 },
    { upgrade: 1, care: 1 },
  ),
  // WorkflowDecoded lists ₹400–2,500/user/month hosted CRM. Our estimate covers one custom list.
  group(
    "crm",
    "Customer follow-ups (CRM)",
    "CRM",
    "For teams tracking enquiries.",
    item(
      "base",
      "Lead list and reminders",
      12000,
      "One user can save contacts and see follow-ups due today.",
    ),
    [
      item(
        "users",
        "Additional users beyond five",
        bands.users.tiers[0][1],
        "Add staff beyond the five accounts in team access.",
        ["roles"],
      ),
      item(
        "roles",
        "Team access",
        5000,
        "Up to five people with owner and staff access.",
      ),
      item(
        "reports",
        "Sales report",
        3000,
        "One report of new and closed enquiries.",
      ),
      item(
        "follow",
        "Send reminders",
        4500,
        "One approved WhatsApp or email follow-up template.",
      ),
      item(
        "sync",
        "Connect another tool",
        6000,
        "Sync leads one way with one supported app.",
      ),
    ],
    { roles: 1, reports: 1 },
    { roles: 1, reports: 1, follow: 1, sync: 1 },
  ),
  // Epixs quotes ₹25–80 lakh for full custom ERP. Estimate below covers only one shop.
  group(
    "erp",
    "Stock and billing (ERP)",
    "ERP",
    "For one shop or workshop.",
    item(
      "base",
      "Inventory and billing",
      18000,
      "One user, one location, basic bills and stock counts.",
    ),
    [
      item(
        "buy",
        "Purchases",
        4500,
        "Record supplier bills and stock received.",
      ),
      item("sell", "Sales", 4500, "Record sales orders and dispatches."),
      item("books", "Accounts", 6500, "Track customer and supplier balances.", [
        "buy",
        "sell",
      ]),
      item(
        "gst",
        "GST invoices",
        3500,
        "One invoice format using tax rates you supply. Filing excluded.",
      ),
      item(
        "users",
        "Additional users beyond five",
        bands.users.tiers[0][1],
        "Add staff beyond the five accounts in team access.",
        ["roles"],
      ),
      item(
        "roles",
        "Team access",
        5000,
        "Up to five users with two permission levels.",
      ),
      item("reports", "Stock report", 3000, "One downloadable stock summary."),
    ],
    { buy: 1, sell: 1 },
    { books: 1, gst: 1, roles: 1, reports: 1 },
  ),
  // AR Automation quotes ₹15–35k starter WhatsApp setup. Limit to one workflow.
  group(
    "ai",
    "AI automation",
    ai,
    "For repetitive messages and paperwork.",
    base(ai, "Draft replies"),
    [
      item(
        "faq",
        "Website FAQ assistant",
        rates[ai][0] - starters[ai][0],
        "Answer questions on one website using supplied answers.",
      ),
      item(
        "reply",
        "WhatsApp auto-replies",
        8500,
        "One approved reply flow on one business number.",
      ),
      item(
        "extract",
        "Read documents",
        6000,
        "Extract up to five fields from one document layout.",
      ),
      item(
        "flow",
        "Automate a task",
        5000,
        "Move one type of record between two supported tools.",
      ),
    ],
    { faq: 1 },
    { faq: 1, reply: 1, extract: 1, flow: 1 },
  ),
  // Cyber Defence: free scanners to ₹25k+ manual audits. Limited configuration review only.
  group(
    "security",
    "Security check",
    security,
    "For owners checking a site before launch.",
    base(security, "HTTPS and header report"),
    [
      upgrade(security, "Review access settings"),
      item(
        "fix",
        "Basic hardening",
        3000,
        "Apply up to three agreed configuration fixes on one site.",
        ["upgrade"],
      ),
    ],
    { upgrade: 1 },
    { fix: 1 },
  ),
];
export type Group = (typeof catalog)[number];
export function estimate(g: Group, basket: Basket, plan: Plan = "Basic") {
  const minimum: Basket = g.presets[plan];
  const selected: Basket = {};
  function include(id: string, n: number) {
    const f = g.extras.find((x) => x.id === id);
    if (!f || !Number.isInteger(n) || n < 1) return;
    selected[id] = Math.max(selected[id] || 0, Math.min(f.max, n));
    f.needs.forEach((key) => include(key, 1));
  }
  for (const f of g.extras)
    include(f.id, Math.max(minimum[f.id] || 0, f.prices[plan] === 0 ? 1 : 0));
  const required = { ...selected };
  for (const f of g.extras) include(f.id, basket[f.id]);
  const rows = [g.base, ...g.extras.filter((f) => selected[f.id])].map((f) => {
    const count = selected[f.id] || 1;
    const unit = f.prices[plan];
    const detailPrice = bands[f.id] ? volume(f.id, count) : null;
    return {
      ...f,
      count,
      price: unit,
      amount: detailPrice?.amount ?? unit * count,
      calculation: detailPrice?.calculation,
    };
  });
  const sum = (monthly: boolean) =>
    rows.reduce((s, f) => s + (f.monthly === monthly ? f.amount : 0), 0);
  const once = sum(false),
    monthly = sum(true);
  const total = inr(once) + " once + " + inr(monthly) + "/month";
  const summary = [
    g.name + " - " + plan,
    ...rows.map(
      (f) =>
        f.label +
        " x" +
        f.count +
        " " +
        inr(f.amount) +
        (f.calculation ? " (" + f.calculation + ")" : "") +
        (f.monthly ? "/month" : ""),
    ),
    "Estimate " + total,
    exclusions,
  ].join("\n");
  return { required, rows, once, monthly, total, summary, selected };
}
export function removeFeature(g: Group, basket: Basket, id: string) {
  const next = { ...basket };
  function remove(key: string) {
    delete next[key];
    for (const f of g.extras)
      if (next[f.id] && f.needs.includes(key)) remove(f.id);
  }
  remove(id);
  return next;
}
export const terms = [
  ["How do I pay?", "Payment milestones are to be confirmed in your quote."],
  [
    "When can we launch?",
    "Delivery dates are to be confirmed after reviewing your content.",
  ],
  [
    "How many changes can I request?",
    "Revision limits and additional charges are to be confirmed.",
  ],
  [
    "Who pays for hosting?",
    "You pay your provider for the domain and hosting. Setup help is separate.",
  ],
  [
    "Is GST included?",
    "Applicable GST is extra. The amount is to be confirmed in your quote.",
  ],
  [
    "What about support?",
    "Post-launch support is to be confirmed. Monthly maintenance is optional where listed.",
  ],
];
