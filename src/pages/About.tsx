import { company } from "../content";
import Closing from "../sections/Closing";

export default function About() {
  return (
    <>
      <section className="about wrap">
        <h1>About NYM</h1>
        <div className="about-text">
          <p>
            NYM Technologies Limited is a software company on Zoo Road in Kano. We write software for
            schools, clinics and businesses, and we run products of our own.
          </p>
          <p>
            A lot of our work is for schools. MyGradeCard handles results, fees and records. Attnd
            takes attendance at the gate. Bradford College Kano has its own app, which we built.
          </p>
          <p>
            Running our own products teaches us what our clients live with after launch: the network
            that drops, the parent with an old phone, the teacher with forty results to enter before
            Friday. We build for that from the start.
          </p>
          <p>
            We also build websites, AI tools and robotics, and we advise on what's worth building at
            all. Sometimes the answer is to buy something that already exists.
          </p>
        </div>
        <dl className="about-facts">
          <div>
            <dt>Office</dt>
            <dd>{company.address.map((l) => <span key={l}>{l}</span>)}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a className="link" href={company.phoneHref}>{company.phone}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a className="link" href={`mailto:${company.email}`}>{company.email}</a></dd>
          </div>
          <div>
            <dt>Our apps</dt>
            <dd>
              <a className="link" href={company.appStore} target="_blank" rel="noreferrer">
                NYM on the App Store
              </a>
            </dd>
          </div>
        </dl>
      </section>
      <Closing />
    </>
  );
}
