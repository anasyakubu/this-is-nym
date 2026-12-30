import corridor from "../assets/photos/corridor.webp";
import EmailStart from "../components/EmailStart";
import { company } from "../content";

export default function Closing() {
  return (
    <section className="dark closing">
      <img src={corridor} alt="" loading="lazy" />
      <div>
        <h2>Tell us what you need built</h2>
        <EmailStart id="closing-email" />
        <p>Or call <a href={company.phoneHref}>{company.phone}</a></p>
      </div>
    </section>
  );
}
