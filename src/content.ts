import bradfordLogo from "./assets/clients/bradford.webp";
import highflyers from "./assets/clients/highflyers.webp";
import khadiKaku from "./assets/clients/khadi-kaku.webp";
import littleSaliheen from "./assets/clients/little-saliheen.webp";
import nail from "./assets/clients/nail.webp";
import okUnited from "./assets/clients/ok-united.webp";
import reset from "./assets/clients/reset.webp";
import smileCare from "./assets/clients/smile-care.webp";
import kiddoalert from "./assets/products/kiddoalert.webp";
import mall84 from "./assets/products/mall84.webp";
import proptter from "./assets/products/proptter.webp";
import attndScreen from "./assets/screens/attnd.webp";
import bradfordScreen from "./assets/screens/bradford.webp";
import mygradecardScreen from "./assets/screens/mygradecard.webp";

export const company = {
  name: "NYM Technologies Limited",
  email: "hello@thisisnym.com",
  phone: "+234 706 569 6954",
  phoneHref: "tel:+2347065696954",
  address: ["No 24, Musa Baba Plaza", "Zoo Road, Kano 700233", "Nigeria"],
  appStore: "https://apps.apple.com/us/developer/nym-technologies-limited/id1630873779",
};

export const links = {
  mygradecard: "https://mygradecard.online/home/",
  mygradecardIos: "https://apps.apple.com/us/app/mygradecard/id6741587111",
  attndIos: "https://apps.apple.com/us/app/mygradecard-kiosk-attnd/id6742126398",
  attndAndroid: "https://play.google.com/store/apps/details?id=com.mygradecard.attndkiosk",
  bradfordIos: "https://apps.apple.com/us/app/bradford-connect/id6749201813",
};

/** The three devices in the hero, in the order they stand. */
export const devices = [
  {
    id: "mygradecard",
    name: "MyGradeCard",
    text: "Lessons, quizzes and results for schools",
    kind: "phone" as const,
    screen: mygradecardScreen,
  },
  {
    id: "attnd",
    name: "Attnd",
    text: "The attendance kiosk at the school gate",
    kind: "tablet" as const,
    screen: attndScreen,
  },
  {
    id: "bradford",
    name: "Bradford Connect",
    text: "Bradford College Kano, in one app",
    kind: "phone" as const,
    screen: bradfordScreen,
  },
];

export const otherProducts = [
  {
    name: "Proptter",
    logo: proptter,
    text: "One ID to sign in with. It already opens MyGradeCard and Attnd.",
  },
  {
    name: "KiddoAlert",
    logo: kiddoalert,
    text: "Tells parents when their child gets to school and when they leave.",
  },
  { name: "Mall84", logo: mall84, text: "An online mall, with many shops in one place." },
];

export const services = [
  {
    id: "software",
    name: "Custom software",
    text: "Records, payments, attendance, stock. If your team does it on paper or in ten spreadsheets, we can build the system for it.",
  },
  {
    id: "web",
    name: "Websites and web apps",
    text: "Sites that load on a cheap phone and a weak signal, because that's what most of your visitors have.",
  },
  {
    id: "ai",
    name: "Artificial intelligence",
    text: "Software that reads documents, answers the questions you get every day and finds patterns in your records.",
  },
  {
    id: "robotics",
    name: "Robotics",
    text: "Machines for repetitive or precise work, and the code that drives them.",
  },
  {
    id: "consultancy",
    name: "Consultancy",
    text: "Advice before you spend: what to build, what to buy and what to leave alone.",
  },
];

type Client = { name: string; kind?: string; logo: string; portal?: string };

export const clients: Client[] = [
  {
    name: "Bradford College",
    kind: "College, Kano",
    logo: bradfordLogo,
    portal: "https://bradfordcollege.mygradecard.com/",
  },
  {
    name: "Highflyers Academy",
    kind: "School, Kano",
    logo: highflyers,
    portal: "https://highflyers.mygradecard.com/",
  },
  { name: "Little Saliheen", kind: "Elementary school", logo: littleSaliheen },
  { name: "Smile Care", kind: "Dental clinic", logo: smileCare },
  { name: "Khadi Kaku", kind: "Fashion house", logo: khadiKaku },
  { name: "Nail Technologies", kind: "Technology", logo: nail },
  { name: "Reset Business Hub", logo: reset },
  { name: "OK United", logo: okUnited },
];
