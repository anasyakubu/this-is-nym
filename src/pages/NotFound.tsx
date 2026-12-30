import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="wrap missing">
      <h1>There's no page here</h1>
      <p>The link may be old, or the address may have a typo.</p>
      <Link className="button" to="/">Go to the home page</Link>
    </section>
  );
}
