import bradfordScreen from "../assets/screens/bradford.webp";
import lesson from "../assets/screens/lesson.webp";
import web from "../assets/screens/mygradecard-web.webp";
import { links, otherProducts } from "../content";
import OfflineDemo from "./OfflineDemo";

const Out = ({ href, children }: { href: string; children: string }) => (
  <a className="link" href={href} target="_blank" rel="noreferrer">{children}</a>
);

export default function Work() {
  return (
    <div id="work">
      <section className="case wrap">
        <div className="case-text">
          <h2>MyGradeCard</h2>
          <p>
            A school's results, fees, records and lessons in one system. Teachers compile results,
            parents see them and pay from home, and students open lessons and quizzes on a phone.
          </p>
          <p className="case-links">
            <Out href={links.mygradecard}>Visit MyGradeCard</Out>
            <Out href={links.mygradecardIos}>App Store</Out>
          </p>
        </div>
        <div className="case-shots">
          <img src={web} width={1440} height={1080} loading="lazy" alt="The MyGradeCard sign-in page in a browser" />
          <img src={lesson} width={948} height={2074} loading="lazy" alt="A lesson in the MyGradeCard app, with an audio player and a button to save it for offline use" />
        </div>
      </section>

      <section className="attnd">
        <div className="wrap">
          <div className="attnd-text">
            <h2>The network drops. The gate keeps moving.</h2>
            <div>
              <p>
                Attnd is our attendance kiosk. Students and staff scan their ID on the way in and
                out. If the connection goes, it saves each scan and sends them when it's back.
              </p>
              <p>Try it: turn the network off, scan a few cards, then turn it on again.</p>
              <p className="case-links">
                <Out href={links.attndIos}>App Store</Out>
                <Out href={links.attndAndroid}>Google Play</Out>
              </p>
            </div>
          </div>
          <OfflineDemo />
          <p className="attnd-note">A demonstration of how Attnd works. The names are made up.</p>
        </div>
      </section>

      <section className="bradford">
        <div className="wrap">
          <div>
            <h2>Bradford Connect</h2>
            <p>
              Bradford College Kano has its own app, under its own name, and we built it. Students, parents and
              staff check results, read announcements, apply and reach the school portal from it.
            </p>
            <p className="case-links">
              <Out href={links.bradfordIos}>App Store</Out>
            </p>
          </div>
          <img src={bradfordScreen} width={902} height={1954} loading="lazy" alt="The Bradford Connect home screen, with buttons for results, applications, news, gallery and the school portal" />
        </div>
      </section>

      <section className="others wrap" aria-label="More of our products">
        {otherProducts.map((p) => (
          <article key={p.name}>
            <img src={p.logo} alt="" loading="lazy" />
            <div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
