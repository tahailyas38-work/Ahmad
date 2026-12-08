import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  id?: string;
};

/** Fades and lifts its children (staggered via --i) when scrolled into view. */
export function Reveal({ children, className, as: Tag = "div", id }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>(0.12);
  const classes = ["reveal", shown ? "is-in" : "", className].filter(Boolean).join(" ");
  return (
    <Tag ref={ref} className={classes} id={id}>
      {children}
    </Tag>
  );
}

export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
