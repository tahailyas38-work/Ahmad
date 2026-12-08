import type { ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

/** Fades and lifts its children (staggered via --i) when scrolled into view. */
export function Reveal({ children, className, as: Tag = "div" }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>(0.12);
  const classes = ["reveal", shown ? "is-in" : "", className].filter(Boolean).join(" ");
  return (
    <Tag ref={ref} className={classes}>
      {children}
    </Tag>
  );
}

export function SectionHead({
  id,
  kicker,
  heading,
  line,
  tone,
}: {
  id: string;
  kicker: string;
  heading: string;
  line?: string;
  tone?: "light";
}) {
  return (
    <Reveal className={["section-head", tone === "light" ? "on-dark" : ""].join(" ")}>
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{heading}</h2>
      {line ? <p className="section-line">{line}</p> : null}
    </Reveal>
  );
}
