import { useRef } from "react";
import { Link } from "react-router-dom";
import { company, products } from "../content";
import { useSeen } from "../lib/hooks";
import Logo from "./Logo";

export default function Footer() {
  const mark = useRef<HTMLDivElement>(null);
  const seen = useSeen(mark, 0.5);
  return (
    <footer className="footer">
      <div className="wrap footer-cols">
        <div className="footer-about">
          <p className="footer-name">{company.name}</p>
          <p>Custom software from {company.city}.</p>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.id}>
                <Link to="/#products">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#clients">Clients</Link></li>
            <li><Link to="/contact">Start a project</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><a href={company.phoneHref}>{company.phone}</a></li>
          </ul>
        </div>
      </div>
      <div ref={mark} className="footer-mark" data-seen={seen}>
        <Logo />
      </div>
      <p className="wrap footer-legal">
        © {new Date().getFullYear()} {company.name}
      </p>
    </footer>
  );
}
