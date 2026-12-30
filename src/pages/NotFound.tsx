import PairButton from "../components/Button";

export default function NotFound() {
  return (
    <section className="wrap centre missing">
      <h1>There's no page here</h1>
      <p>The link may be old, or the address may have a typo.</p>
      <PairButton to="/">Go to the home page</PairButton>
    </section>
  );
}
