import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { FiBookOpen, FiCreditCard, FiHome, FiMonitor } from "react-icons/fi";
import attnd from "../assets/screens/attnd.webp";
import bradford from "../assets/screens/bradford.webp";
import lesson from "../assets/screens/lesson.webp";
import home from "../assets/screens/mygradecard.webp";
import web from "../assets/screens/mygradecard-web.webp";

const Window = ({ src, alt, title }: { src: string; alt: string; title: string }) => (
  <figure className="window">
    <figcaption><i /><i /><i /><span>{title}</span></figcaption>
    <img src={src} alt={alt} />
  </figure>
);
const Phone = ({ src, alt }: { src: string; alt: string }) => (
  <div className="phone"><img src={src} alt={alt} /></div>
);

const tabs: { id: string; label: string; icon: ReactNode; text: string; view: ReactNode }[] = [
  {
    id: "web",
    label: "MyGradeCard",
    icon: <FiMonitor />,
    text: "Results, fees and records for the whole school, in a browser.",
    view: <Window src={web} title="accounts.mygradecard.online" alt="The MyGradeCard sign-in page" />,
  },
  {
    id: "app",
    label: "Lessons",
    icon: <FiBookOpen />,
    text: "Students open lessons and quizzes on a phone, and save them for when there's no internet.",
    view: (
      <>
        <Phone src={home} alt="The MyGradeCard app home screen" />
        <Phone src={lesson} alt="An audio lesson in the MyGradeCard app" />
      </>
    ),
  },
  {
    id: "attnd",
    label: "Attnd",
    icon: <FiCreditCard />,
    text: "Students and staff scan an ID at the gate to check in or out.",
    view: <div className="tablet"><img src={attnd} alt="The Attnd kiosk, ready to scan an ID" /></div>,
  },
  {
    id: "bradford",
    label: "Bradford Connect",
    icon: <FiHome />,
    text: "Bradford College Kano's own app for results, news and applications.",
    view: <Phone src={bradford} alt="The Bradford Connect home screen" />,
  },
];

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const tab = tabs[index];

  const onKey = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = (index + by + tabs.length) % tabs.length;
    setIndex(to);
    list.current?.querySelectorAll("button")[to].focus();
  };

  return (
    <section id="products" className="showcase wrap" aria-label="Our products">
      <div ref={list} className="tabs" role="tablist" aria-label="Products" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === index}
            aria-controls="showcase-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
          >
            {t.icon}{t.label}
          </button>
        ))}
      </div>
      <div
        id="showcase-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab.id}`}
        className="wallpaper"
        style={{ backgroundPosition: `${index * 33}% ${30 + index * 14}%` }}
      >
        <div className="view" data-view={tab.id} key={tab.id}>{tab.view}</div>
      </div>
      <p className="showcase-text">{tab.text}</p>
    </section>
  );
}
