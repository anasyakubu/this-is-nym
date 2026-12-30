import code from "../assets/photos/code.webp";
import developers from "../assets/photos/developers.webp";
import meeting from "../assets/photos/meeting.webp";
import CallToAction from "../sections/CallToAction";

const beliefs = [
  {
    name: "Learn the work first",
    text: "We spend time with the people who will use the system before we design it. They know things a brief leaves out.",
  },
  {
    name: "Keep it simple",
    text: "The right tool beats the newest one. We add complexity only when the job needs it.",
  },
  {
    name: "Leave it maintainable",
    text: "Someone will open this code years from now. We write it so they can understand it.",
  },
];

export default function About() {
  return (
    <>
      <section className="about-head wrap centre">
        <h1>A software company from Kano</h1>
        <p>
          NYM Technologies Limited builds custom software, websites, AI tools and robotics for
          organisations across Nigeria, along with products of its own.
        </p>
      </section>
      <div className="about-photos wrap">
        <img src={developers} alt="Two developers working through code together" />
        <img src={code} alt="Someone writing code on a laptop" />
        <img src={meeting} alt="A team meeting around a long table" />
      </div>
      <section className="wrap split about-story">
        <h2>We build for clients, and for ourselves</h2>
        <div>
          <p>
            Schools, clinics, a fashion house and other businesses have come to us with a problem and
            left with software that solves it.
          </p>
          <p>
            In between, we made MyGradeCard, KiddoAlert, Proptter and Mall84. Running your own
            products teaches you what clients live with after launch day.
          </p>
        </div>
      </section>
      <section className="wrap beliefs">
        <h2>How we like to work</h2>
        <div>
          {beliefs.map((b) => (
            <article key={b.name}>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
