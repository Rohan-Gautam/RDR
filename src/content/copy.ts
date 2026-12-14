export const nav = {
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
      ? `A one-page site starts at ${inr(starters.Website[0])}. Business websites start at ${inr(rates.Website[0])} for up to five pages. Online stores start at ${inr(rates["Online store"][0])}. We confirm the scope and price before work begins.`
      : "It depends on pages and features. Tell us what you need and we’ll quote a fixed price.",
  ],
  [
    "How long does it take?",
    "A catalog and a store with payments need different timelines. Share your launch date so we can plan around it.",
  ],
  [
    "Who owns the website after launch?",
    "We discuss code ownership and account access with you before work starts.",
  ],
  [
    "Can you help with hosting, domain and email?",
    "Yes. Tell us which accounts you already have.",
  ],
  [
    "Can you update an existing site?",
    "Yes. Send the link and tell us where customers get stuck.",
  ],
  [
    "What if I don’t know what I need?",
    "Choose Not sure and describe one problem you want to solve.",
  ],
  [
    "Do you offer maintenance?",
    "Yes. Ask us to include ongoing changes and support in your quote.",
  ],
  ["Do you work outside Meerut and Delhi NCR?", site.area + "."],
];
