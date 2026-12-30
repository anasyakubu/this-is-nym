import CallToAction from "../sections/CallToAction";
import Clients from "../sections/Clients";
import Hero from "../sections/Hero";
import Products from "../sections/Products";
import Questions from "../sections/Questions";
import Services from "../sections/Services";
import Statement from "../sections/Statement";
import Work from "../sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Statement />
      <Products />
      <Services />
      <Work />
      <Questions />
      <CallToAction />
    </>
  );
}
