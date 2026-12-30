import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const titles: Record<string, string> = {
  "/": "NYM Technologies Limited: custom software from Kano, Nigeria",
  "/about": "About NYM Technologies Limited",
  "/contact": "Start a project with NYM Technologies Limited",
};

/** Sets the title and moves to the top, or to the #section in the link. */
function PageEffects() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    document.title = titles[pathname] ?? "Page not found, NYM Technologies Limited";
  }, [pathname]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <PageEffects />
      <Analytics />
    </BrowserRouter>
  );
}
