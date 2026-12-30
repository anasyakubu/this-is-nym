import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

type Props = { to: string; children: ReactNode; tone?: "ink" | "light" | "blue" };

/** Pill with a round arrow badge. */
export default function Button({ to, children, tone = "ink" }: Props) {
  return (
    <Link to={to} className={`pill pill-${tone}`}>
      {children}
      <span className="pill-badge" aria-hidden="true">
        <FiArrowRight />
      </span>
    </Link>
  );
}
