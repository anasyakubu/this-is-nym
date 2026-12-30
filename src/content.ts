// Every fact and line of copy that may need changing lives in this file.
import mygradecard from "./assets/products/mygradecard.webp";
import kiddoalert from "./assets/products/kiddoalert.webp";
import proptter from "./assets/products/proptter.webp";
import mall84 from "./assets/products/mall84.webp";
import bradford from "./assets/clients/bradford.webp";
import highflyers from "./assets/clients/highflyers.webp";
import littleSaliheen from "./assets/clients/little-saliheen.webp";
import khadiKaku from "./assets/clients/khadi-kaku.webp";
import smileCare from "./assets/clients/smile-care.webp";
import okUnited from "./assets/clients/ok-united.webp";
import nail from "./assets/clients/nail.webp";
import reset from "./assets/clients/reset.webp";
import type { SceneName } from "./lib/scenes";

export const company = {
  name: "NYM Technologies Limited",
  city: "Kano, Nigeria",
  email: "hello@thisisnym.com",
  phone: "+234 706 569 6954",
  phoneHref: "tel:+2347065696954",
};

export type Product = {
  id: string;
  name: string;
  scene: SceneName;
  logo: string;
  short: string;
  text: string;
  tone: "indigo" | "vat" | "ice" | "gold";
};

export const products: Product[] = [
  {
    id: "mygradecard",
    name: "MyGradeCard",
    scene: "cap",
    logo: mygradecard,
    short: "School management",
    text: "A school management system. Staff keep student records and results in one place, so there is less paperwork at the end of term.",
    tone: "indigo",
  },
  {
    id: "kiddoalert",
    name: "KiddoAlert",
    scene: "shield",
    logo: kiddoalert,
    short: "Arrival alerts for parents",
    text: "Tells parents when their child arrives at school and when they leave, so nobody has to call the office to ask.",
    tone: "vat",
  },
  {
    id: "proptter",
    name: "Proptter",
    scene: "house",
    logo: proptter,
    short: "Property",
    text: "Our property platform, made for the people who list homes and the people looking for one.",
    tone: "ice",
  },
  {
    id: "mall84",
    name: "Mall84",
    scene: "bag",
    logo: mall84,
    short: "Online shopping",
    text: "Our online mall, where shops sell and customers buy in one place.",
    tone: "gold",
  },
];

export type Service = {
  id: string;
  name: string;
  scene: SceneName;
  text: string;
};

export const services: Service[] = [
  {
    id: "software",
    name: "Custom software",
    scene: "code",
    text: "Systems made for how your organisation already works: school records, attendance, inventory, bookings, payments. You stop bending your process to fit someone else's app.",
  },
  {
    id: "web",
    name: "Websites and web apps",
    scene: "browser",
    text: "Fast sites that load on a phone with a weak connection, and web apps your team can use from any browser.",
  },
  {
    id: "ai",
    name: "Artificial intelligence",
    scene: "spark",
    text: "Tools that read documents, answer routine questions and spot patterns in the data you already keep. If a simpler tool would do the job, we'll say so.",
  },
  {
    id: "robotics",
    name: "Robotics",
    scene: "robot",
    text: "Hardware and the software that drives it, for work that is repetitive, precise or better done by a machine.",
  },
  {
    id: "consultancy",
    name: "Consultancy",
    scene: "talk",
    text: "A second opinion before you spend. We review the system you have, plan the one you need and help you choose between building and buying.",
  },
];

export const steps = [
  {
    name: "Listen",
    text: "We learn how the work is done today, who does it and where it gets stuck.",
  },
  {
    name: "Plan",
    text: "You get a written scope: what we'll build, in what order and what it costs.",
  },
  {
    name: "Build",
    text: "We build in short stages and show you each one, so changes happen early.",
  },
  {
    name: "Stay",
    text: "After launch we train your team, fix what comes up and keep improving it.",
  },
];

type Client = {
  name: string;
  kind?: string;
  logo: string;
  /** The logo has its own background and should cover the plate. */
  fill?: boolean;
};

export const clients: Client[] = [
  { name: "Bradford College", kind: "College, Kano", logo: bradford },
  { name: "Smile Care", kind: "Dental clinic", logo: smileCare },
  { name: "Highflyers Academy", kind: "School, Kano", logo: highflyers },
  { name: "Khadi Kaku", kind: "Fashion house", logo: khadiKaku, fill: true },
  { name: "Nail Technologies", kind: "Technology", logo: nail },
  { name: "Little Saliheen", kind: "Elementary school", logo: littleSaliheen },
  { name: "Reset Business Hub", logo: reset },
  { name: "OK United", logo: okUnited },
];
