import { Link } from "react-router-dom";
import { company } from "../content";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Logo />
        <p>{company.name}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
      <ul>
        <li><Link to="/#products">Products</Link></li>
        <li><Link to="/#services">Services</Link></li>
        <li><Link to="/#work">Why NYM</Link></li>
        <li><Link to="/about">About us</Link></li>
      </ul>
      <ul>
        <li><a href={company.phoneHref}>{company.phone}</a></li>
        <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
        <li><a href={company.appStore} target="_blank" rel="noreferrer">Our apps</a></li>
      </ul>
      <address>{company.address.map((l) => <span key={l}>{l}</span>)}</address>
    </footer>
  );
}
