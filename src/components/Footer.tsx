import { Link } from "react-router-dom";
import { company } from "../content";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo />
        <p>
          {company.name}
          <br />© {new Date().getFullYear()}
        </p>
        <ul>
          <li><Link to="/#work">Work</Link></li>
          <li><Link to="/#services">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <ul>
          <li><a href={company.phoneHref}>{company.phone}</a></li>
          <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          <li><a href={company.appStore} target="_blank" rel="noreferrer">Our apps</a></li>
        </ul>
      </div>
    </footer>
  );
}
