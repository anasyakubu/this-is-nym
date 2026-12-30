import { FiNavigation2, FiShield } from "react-icons/fi";
import EmailStart from "../components/EmailStart";
import Logo from "../components/Logo";
import { clients } from "../content";

export default function Hero() {
  return (
    <section className="hero wrap">
      <p className="proof">
        <span aria-hidden="true">
          {[0, 3, 5].map((i) => <img key={i} src={clients[i].logo} alt="" />)}
        </span>
        {clients.length} organisations have worked with us
      </p>
      <h1>
        The software{" "}
        <span className="hero-icon" aria-hidden="true"><Logo /></span> your team
        <span className="fade"> needs, built in Kano</span>
      </h1>
      <p className="hero-lede">
        NYM Technologies builds apps, websites and AI tools for schools, clinics and businesses
        across Nigeria.
      </p>
      <EmailStart id="hero-email" />
      <p className="hero-safe"><FiShield aria-hidden="true" /> We only use your email to reply to you.</p>
      <span className="cursor cursor-a" aria-hidden="true"><FiNavigation2 /><b>School admin</b></span>
      <span className="cursor cursor-b" aria-hidden="true"><FiNavigation2 /><b>Shop owner</b></span>
    </section>
  );
}
