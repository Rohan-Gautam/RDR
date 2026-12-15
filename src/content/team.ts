import "server-only";
import { contacts } from "./pricing";
type Member = {
  name: string;
  title: string;
  role: string;
  shortBio: string;
  photo: string | null;
  linkedin: string;
  phone: string;
  showPhone: boolean;
};
export const team: Member[] = [
  {
    name: "Rohan Gautam",
    title: "Founder",
    role: "Backend and Systems",
    shortBio:
      "I build the systems behind your website, from sign-in to payments.",
    photo: "/team/rohan.png",
    linkedin: "https://www.linkedin.com/in/rohan-gautam-b33695250",
    phone: "+91 74175 82004",
    showPhone: false,
  },
  {
    name: "Dipanshu Teotia",
    title: "Co-founder",
    role: "Frontend and Interfaces",
    shortBio: "I design and build the screens your customers use.",
    photo: "/team/dipanshu.png",
    linkedin: "https://www.linkedin.com/in/dipanshu-teotia",
    phone: "+91 73031 09455",
    showPhone: false,
  },
  {
    ...contacts[0],
    shortBio: "I handle your first call, plan the project and review security.",
    photo: "/team/rahul.png",
    linkedin: "https://www.linkedin.com/in/rahul-teotia-223a15251",

    showPhone: true,
  },
  {
    ...contacts[1],
    shortBio: "I help clients plan their projects with security in mind.",
    photo: null,
    linkedin: "https://www.linkedin.com/in/ayush-raj-21sce1011010/",

    showPhone: true,
  },
];
