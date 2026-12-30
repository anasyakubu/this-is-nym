import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

/** A pill with its arrow in a separate circle. */
export default function PairButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="pair">
      <span>{children}</span>
      <i aria-hidden="true"><FiArrowUpRight /></i>
    </Link>
  );
}
