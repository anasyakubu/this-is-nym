import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useMedia } from "../lib/hooks";
import Logo from "./Logo";

const links = [
  { to: "/#products", label: "Products" },
  { to: "/#services", label: "Services" },
  { to: "/#work", label: "Why NYM" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const small = useMedia("(max-width: 859px)");
  // The About page opens with a dark banner, and the menu sits on top of it
  const over = location.pathname === "/about";
  const compact = small || over;

  useEffect(() => setOpen(false), [location, compact]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" data-over={over} data-compact={compact}>
      <div className="nav-row">
        <Link to="/" className="nav-logo" aria-label="NYM Technologies, home"><Logo /></Link>
        {compact && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <i /><i />
          </button>
        )}
        <nav id="site-menu" className="nav-menu" data-open={open} aria-label="Main">
          {links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          <NavLink to="/about">About us</NavLink>
          <Link to="/contact" className="btn">Get started <FiArrowRight aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  );
}
