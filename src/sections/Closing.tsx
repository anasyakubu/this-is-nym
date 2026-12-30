import { Link } from "react-router-dom";
import { company } from "../content";

export default function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <h2>Tell us what you need built.</h2>
        <a className="closing-phone" href={company.phoneHref}>{company.phone}</a>
        <p>
          Call, come to the office, or <Link to="/contact">write to us</Link>. The first
          conversation is about your problem. You don't need a specification.
        </p>
        <address>
          {company.address.map((l) => <span key={l}>{l}</span>)}
        </address>
      </div>
    </section>
  );
}
