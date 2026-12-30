import Clients from "../sections/Clients";
import Closing from "../sections/Closing";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Work from "../sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Clients />
      <Services />
      <Closing />
    </>
  );
}
