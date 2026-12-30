type Props = { className?: string; title?: string };

/** The NYM logo, traced point for point from the original PNG. */
export default function Logo({ className, title }: Props) {
  return (
    <svg
      className={className}
      viewBox="19 21 701 287"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g fill="#0088D1">
        <path d="M19.5 22L95.5 21L211 175V24L308 188L307 307L223.500 306L99 151.500V308L20.500 307Z" />
        <path d="M487 25L562 132L630.500 21H720V308H635L636 143L562 256L487 141L485 308H389V183.500Z" />
      </g>
      <path className="logo-tile" fill="#03A9F5" d="M286.500 21H416.500L350.700 122Z" />
    </svg>
  );
}
