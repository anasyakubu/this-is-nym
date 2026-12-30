import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { to: "/#products", label: "Products" },
  { to: "/#services", label: "Services" },
  { to: "/#clients", label: "Clients" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="nav-logo" aria-label="NYM Technologies, home">
          <Logo />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-menu" className="nav-menu" data-open={open} aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <NavLink to="/about">About</NavLink>
          <Link to="/contact" className="btn btn-small">
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
