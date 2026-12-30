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
import classroom from "./assets/photos/classroom.webp";
import clinic from "./assets/photos/clinic.webp";
import shop from "./assets/photos/shop.webp";
import house from "./assets/photos/house.webp";
import warehouse from "./assets/photos/warehouse.webp";
import servers from "./assets/photos/servers.webp";
import meeting from "./assets/photos/meeting.webp";
import code from "./assets/photos/code.webp";

export const company = {
  name: "NYM Technologies Limited",
  city: "Kano, Nigeria",
  email: "hello@thisisnym.com",
  phone: "+234 706 569 6954",
  phoneHref: "tel:+2347065696954",
};

export type Product = {
  id: "mygradecard" | "kiddoalert" | "proptter" | "mall84";
  name: string;
  logo: string;
  title: string;
  text: string;
  /** Short notes shown either side of the phone. */
  notes: [string, string];
};

export const products: Product[] = [
  {
    id: "mygradecard",
    name: "MyGradeCard",
    logo: mygradecard,
    title: "Run the school from one place",
    text: "Student records, results and report cards in one system, so the end of term means less paperwork.",
    notes: ["Teachers enter scores once.", "Report cards add themselves up."],
  },
  {
    id: "kiddoalert",
    name: "KiddoAlert",
    logo: kiddoalert,
    title: "Know they got there",
    text: "Tells parents when their child arrives at school and when they leave.",
    notes: ["Parents hear the moment it happens.", "No calls to the school office."],
  },
  {
    id: "proptter",
    name: "Proptter",
    logo: proptter,
    title: "Property, listed properly",
    text: "A property platform for the people who list homes and the people looking for one.",
    notes: ["Listings with the details up front.", "Contact the agent from the page."],
  },
  {
    id: "mall84",
    name: "Mall84",
    logo: mall84,
    title: "Many shops, one checkout",
    text: "Our online mall, where shops sell and customers buy in one place.",
    notes: ["Shops manage their own shelves.", "One basket across the mall."],
  },
];

export const services = [
  {
    id: "software",
    name: "Custom software",
    text: "Attendance, inventory, bookings, payments, records. Systems made for how your team already works.",
  },
  {
    id: "web",
    name: "Websites and web apps",
    text: "Fast on a phone with a weak connection, and usable from any browser.",
  },
  {
    id: "ai",
    name: "Artificial intelligence",
    text: "Tools that read documents, answer routine questions and find patterns in data you already keep.",
  },
  {
    id: "robotics",
    name: "Robotics",
    text: "Machines and the software that drives them, for work that is repetitive or precise.",
  },
  {
    id: "consultancy",
    name: "Consultancy",
    text: "A second opinion before you spend: what to build, what to buy and what to leave alone.",
  },
];

export const sectors = [
  { name: "Schools", photo: classroom, alt: "A teacher at a blackboard with students at their desks" },
  { name: "Clinics", photo: clinic, alt: "A dentist showing a patient an X-ray on a screen" },
  { name: "Shops", photo: shop, alt: "Shirts and jackets on display in a clothing shop" },
  { name: "Property", photo: house, alt: "A two-storey house with a pool under a blue sky" },
  { name: "Stock and storage", photo: warehouse, alt: "Shelves of boxes in a large warehouse" },
  { name: "IT teams", photo: servers, alt: "An engineer with a laptop beside a row of servers" },
  { name: "Offices", photo: meeting, alt: "A team meeting around a long table" },
  { name: "Software teams", photo: code, alt: "Someone writing code on a laptop" },
];

export const steps = [
  { name: "Listen", text: "We learn how the work is done today and where it gets stuck." },
  { name: "Plan", text: "You get a written scope: what we'll build, in what order, at what cost." },
  { name: "Build", text: "Short stages, each one shown to you, so changes happen early." },
  { name: "Stay", text: "We train your team, fix what comes up and keep improving it." },
];

export const questions = [
  {
    q: "What do you need from me to start?",
    a: "A description of the problem in your own words. If you have spreadsheets, forms or an older system, bring those too. They tell us more than a specification.",
  },
  {
    q: "How much will it cost?",
    a: "It depends on what you need, so we price each project after the first conversation. You see the scope and the cost in writing before any work begins.",
  },
  {
    q: "Can you work with the system we already have?",
    a: "Often, yes. We review it first and tell you whether it makes more sense to extend it, connect to it or replace it.",
  },
  {
    q: "Can my school or business use one of your products instead?",
    a: "If MyGradeCard, KiddoAlert, Proptter or Mall84 already does the job, we'll tell you. It's usually quicker than building from scratch.",
  },
  {
    q: "What happens after launch?",
    a: "We train the people who will use it, fix problems as they come up and plan the next improvements with you.",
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
