import CallToAction from "../sections/CallToAction";
import Clients from "../sections/Clients";
import Hero from "../sections/Hero";
import Process from "../sections/Process";
import Products from "../sections/Products";
import Services from "../sections/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Services />
      <Process />
      <Clients />
      <CallToAction />
    </>
  );
}
