import AboutStrip from "../sections/AboutStrip";
import Closing from "../sections/Closing";
import Features from "../sections/Features";
import Hero from "../sections/Hero";
import Overview from "../sections/Overview";
import Services from "../sections/Services";
import Showcase from "../sections/Showcase";
import Why from "../sections/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <Overview />
      <AboutStrip />
      <Features />
      <Services />
      <Why />
      <Closing />
    </>
  );
}
