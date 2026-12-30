import { FiBell, FiCheck, FiHeart, FiLogIn, FiLogOut, FiMapPin, FiShoppingBag } from "react-icons/fi";
import house from "../assets/photos/house.webp";
import shop from "../assets/photos/shop.webp";
import type { Product } from "../content";

const subjects = [
  { name: "Mathematics", score: 86 },
  { name: "English", score: 78 },
  { name: "Basic Science", score: 91 },
  { name: "Hausa", score: 74 },
];

function Grades() {
  return (
    <>
      <header className="scr-head">
        <div>
          <small>First term</small>
          <b>Report card</b>
        </div>
        <span className="scr-avatar">MB</span>
      </header>
      <div className="scr-card scr-total">
        <small>Musa Bello, Primary 4</small>
        <strong>82.3</strong>
        <small>Average score</small>
      </div>
      <div className="scr-card">
        {subjects.map((s, i) => (
          <div className="scr-bar" key={s.name}>
            <span>{s.name}</span>
            <b>{s.score}</b>
            <i style={{ width: `${s.score}%`, animationDelay: `${200 + i * 90}ms` }} />
          </div>
        ))}
      </div>
      <span className="scr-btn">Publish result</span>
    </>
  );
}

function Alerts() {
  const items = [
    { icon: <FiLogIn />, title: "Amina arrived", note: "Main gate, 7:42" },
    { icon: <FiBell />, title: "School closes early", note: "Pick-up is at 12:30 today" },
    { icon: <FiLogOut />, title: "Amina left school", note: "Collected by Dad, 12:34" },
  ];
  return (
    <>
      <header className="scr-head">
        <div>
          <small>Today</small>
          <b>Amina</b>
        </div>
        <span className="scr-avatar">AS</span>
      </header>
      <div className="scr-card scr-status">
        <span className="tick"><FiCheck /></span>
        <b>Picked up</b>
      </div>
      {items.map((i, n) => (
        <div className="scr-card scr-alert" key={i.title} style={{ animationDelay: `${150 + n * 160}ms` }}>
          <span>{i.icon}</span>
          <p>
            <b>{i.title}</b>
            <small>{i.note}</small>
          </p>
        </div>
      ))}
      <div className="scr-card">
        <small>This week</small>
        <div className="scr-week">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, n) => (
            <span key={d} data-in={n < 4}>
              <i>{n < 4 && <FiCheck />}</i>
              {d}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Listing() {
  return (
    <>
      <div className="scr-photo">
        <img src={house} alt="" />
        <span><FiHeart /></span>
      </div>
      <div className="scr-title">
        <b>Four-bedroom duplex</b>
        <small><FiMapPin /> Nassarawa GRA, Kano</small>
      </div>
      <div className="scr-facts">
        <span><b>4</b> beds</span>
        <span><b>5</b> baths</span>
        <span><b>2</b> cars</span>
      </div>
      <div className="scr-card scr-price">
        <small>Rent, per year</small>
        <strong>₦6,500,000</strong>
      </div>
      <span className="scr-btn">Contact agent</span>
    </>
  );
}

function Mall() {
  const items = [
    { name: "Linen shirt", price: "₦18,500", x: "22%", y: "48%" },
    { name: "Room scent", price: "₦7,000", x: "78%", y: "36%" },
    { name: "Leather boots", price: "₦32,000", x: "40%", y: "46%" },
    { name: "Knit jumper", price: "₦9,500", x: "60%", y: "82%" },
  ];
  return (
    <>
      <header className="scr-head">
        <div>
          <small>Mall84</small>
          <b>New in today</b>
        </div>
        <span className="scr-avatar"><FiShoppingBag /></span>
      </header>
      <div className="scr-shelf">
        {items.map((i) => (
          <div key={i.name}>
            <span style={{ backgroundImage: `url(${shop})`, backgroundPosition: `${i.x} ${i.y}` }} />
            <b>{i.name}</b>
            <small>{i.price}</small>
          </div>
        ))}
      </div>
      <span className="scr-btn">View basket, 2 items</span>
    </>
  );
}

const screens = { mygradecard: Grades, kiddoalert: Alerts, proptter: Listing, mall84: Mall };

export default function PhoneScreen({ id }: { id: Product["id"] }) {
  const Screen = screens[id];
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <i />
          <span>5G</span>
        </div>
        <div className="scr" key={id}>
          <Screen />
        </div>
      </div>
    </div>
  );
}
