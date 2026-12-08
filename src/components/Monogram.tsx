type Props = {
  size?: number;
  className?: string;
  title?: string;
};

/** Two rising A strokes joined by a brass crossbar that reads as a trend line. */
export function Monogram({ size = 36, className, title }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="40" height="40" rx="8" fill="var(--mono-bg, #0b1724)" />
      <path
        d="M6.5 30 L13.5 10 L20.5 30 M17.5 30 L24.5 10 L33.5 30"
        fill="none"
        stroke="var(--mono-fg, #f7f5f0)"
        strokeWidth="2.6"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path
        d="M9.5 23.5 L17 21.5 L23 22.5 L31 18.5"
        fill="none"
        stroke="var(--mono-accent, #d9b56e)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
