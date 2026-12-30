import TileField from "../components/TileField";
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
      <section className="about-head wrap">
        <h1>A software company from Kano, building for the rest of Nigeria.</h1>
        <p className="lede">
          NYM Technologies Limited builds custom software, websites, AI tools and robotics. Some of
          it belongs to our clients. Some of it, like MyGradeCard and KiddoAlert, is ours.
        </p>
      </section>
      <section className="about-kano">
        <div className="wrap about-kano-grid">
          <TileField className="about-art" scene="pyramids" ground="sparse" tile={24} />
          <div>
            <h2>This site is made of Kano</h2>
            <p>
              Kano has dyed cloth in indigo pits for more than five hundred years. In the last
              century its groundnuts were stacked in pyramids tall enough to become the city's
              postcard.
            </p>
            <p>
              The deep blue and the gold here come from those two trades. The triangle comes from
              our logo. Small pieces, stacked carefully, are how we build software as well.
            </p>
          </div>
        </div>
      </section>
      <section className="beliefs wrap">
        <h2>How we like to work</h2>
        <dl>
          {beliefs.map((b) => (
            <div key={b.name}>
              <dt>{b.name}</dt>
              <dd>{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <CallToAction />
    </>
  );
}
