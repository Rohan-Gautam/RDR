export const nav = {
  "/catalog": "Catalog",
  "/services": "Services",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
};
import { site } from "./site";
import { rates, inr, starters } from "./services";
export const headlines = [
  ["Websites that", "bring in", "enquiries."],
  [
    "Your business, online.",
    "Fast, clear, and built",
    "to bring in enquiries.",
  ],
  ["We build the website", "your competitors", "wish they had."],
];
export const sub =
  "We build websites, online stores and custom software for small businesses in Meerut, Delhi NCR and across India.";
export const problems = [
  ["No website?", "Give customers a place to find your work and call you."],
  ["Slow on phones?", "Make product pages lighter and checkout shorter."],
  [
    "Orders scattered across chats?",
    "Bring stock, orders and customer details into one dashboard.",
  ],
];
export const steps = [
  ["Talk", "Tell us about your business and what gets in the way."],
  ["Plan", "Review the scope, price and timeline together."],
  ["Build", "Try a preview and tell us what needs changing."],
  [
    "Launch",
    "Connect your domain and hosting, cover search basics and walk through the site.",
  ],
  ["Support", "Agree on the fixes and updates you need after launch."],
];
export const why = [
  ["One team", "Frontend, backend and security work together."],
  ["Live proof", "Explore a working checkout and a real product catalog."],
  ["Plain communication", "Discuss the scope, price and timeline in writing."],
  [
    "Clear handover",
    "Agree up front who manages the code, domain and hosting accounts.",
  ],
];
export const faq = [
  [
    "How much does a website cost?",
    site.showPricing
      ? `One page starts at ${inr(starters.Website[0])}. Up to five pages with a form start at ${inr(rates.Website[0])}.`
      : "Ask for a quote based on your pages and features.",
  ],
  [
    "What costs extra?",
    "Domain, hosting, subscriptions, transaction fees and applicable taxes are separate. We quote custom work and maintenance separately.",
  ],
  [
    "Who supplies the content?",
    "You provide text, photos and branding. Ask for writing or sourcing in the quote if needed.",
  ],
  [
    "How do payments and revisions work?",
    "Agree payment milestones and included revisions in writing before booking. Extra rounds cost more.",
  ],
  [
    "Who owns the site and handles launch?",
    "Confirm code ownership, account access, hosting and launch responsibilities before signing.",
  ],
  [
    "Can you improve an existing site?",
    "Yes. Send its link and tell us where customers get stuck.",
  ],
  [
    "What happens after I enquire?",
    `${site.primary} discusses scope, timing and cost with you before you decide.`,
  ],
  [
    "What about support?",
    "Confirm the support period and included fixes in your quote. Ongoing updates cost extra.",
  ],
];
