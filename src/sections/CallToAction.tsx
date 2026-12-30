import { Link } from "react-router-dom";
import { company } from "../content";

export default function CallToAction() {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <h2>Tell us what slows your team down.</h2>
        <div>
          <p>
            Describe the problem in your own words. You don't need a specification, that part is
            our job.
          </p>
          <div className="actions">
            <Link to="/contact" className="btn">Start a project</Link>
            <a className="link" href={company.phoneHref}>Call {company.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
