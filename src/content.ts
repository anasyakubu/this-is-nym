import bradford from "./assets/clients/bradford.webp";
import highflyers from "./assets/clients/highflyers.webp";
import khadiKaku from "./assets/clients/khadi-kaku.webp";
import littleSaliheen from "./assets/clients/little-saliheen.webp";
import nail from "./assets/clients/nail.webp";
import okUnited from "./assets/clients/ok-united.webp";
import reset from "./assets/clients/reset.webp";
import smileCare from "./assets/clients/smile-care.webp";
import kiddoalert from "./assets/products/kiddoalert.webp";
import mall84 from "./assets/products/mall84.webp";
import mygradecard from "./assets/products/mygradecard.webp";
import proptter from "./assets/products/proptter.webp";

export const company = {
  name: "NYM Technologies Limited",
  email: "hello@thisisnym.com",
  phone: "+234 706 569 6954",
  phoneHref: "tel:+2347065696954",
  address: ["No 24, Musa Baba Plaza", "Zoo Road, Kano 700233", "Nigeria"],
  appStore: "https://apps.apple.com/us/developer/nym-technologies-limited/id1630873779",
};

export const products = [
  {
    name: "MyGradeCard",
    logo: mygradecard,
    text: "Results, fees, records and lessons for a whole school.",
    href: "https://mygradecard.online/home/",
  },
  {
    name: "Attnd",
    logo: mygradecard,
    text: "The MyGradeCard attendance kiosk. Scan an ID to check in or out.",
    href: "https://play.google.com/store/apps/details?id=com.mygradecard.attndkiosk",
  },
  {
    name: "Bradford Connect",
    logo: bradford,
    text: "Bradford College Kano's own app for results and announcements.",
    href: "https://apps.apple.com/us/app/bradford-connect/id6749201813",
  },
  {
    name: "Proptter",
    logo: proptter,
    text: "One ID to sign in with. It already works on Attnd.",
  },
  {
    name: "KiddoAlert",
    logo: kiddoalert,
    text: "Tells parents when their child gets to school and when they leave.",
  },
  { name: "Mall84", logo: mall84, text: "An online mall with many shops in one place." },
];

export const services = [
  {
    id: "software",
    name: "Custom software",
    text: "Records, payments, attendance and stock, built around how your team already works.",
  },
  {
    id: "web",
    name: "Websites and web apps",
    text: "Fast on a phone with a weak connection, and usable from any browser.",
  },
  {
    id: "ai",
    name: "Artificial intelligence",
    text: "Tools that read documents, answer routine questions and find patterns in your data.",
  },
  {
    id: "robotics",
    name: "Robotics",
    text: "Machines for repetitive or precise work, and the software that drives them.",
  },
  {
    id: "consultancy",
    name: "Consultancy",
    text: "Advice before you spend: what to build, what to buy and what to leave alone.",
  },
];

type Client = {
  name: string;
  kind?: string;
  logo: string;
  /** Their live school portal, built on MyGradeCard. */
  portal?: string;
  /** The logo has its own background and should cover the plate. */
  fill?: boolean;
};

export const clients: Client[] = [
  { name: "Bradford College", kind: "College, Kano", logo: bradford, portal: "https://bradfordcollege.mygradecard.com/" },
  { name: "Smile Care", kind: "Dental clinic", logo: smileCare },
  { name: "Highflyers Academy", kind: "School, Kano", logo: highflyers, portal: "https://highflyers.mygradecard.com/" },
  { name: "Khadi Kaku", kind: "Fashion house", logo: khadiKaku, fill: true },
  { name: "Nail Technologies", kind: "Technology", logo: nail },
  { name: "Little Saliheen", kind: "Elementary school", logo: littleSaliheen },
  { name: "Reset Business Hub", logo: reset },
  { name: "OK United", logo: okUnited },
];
