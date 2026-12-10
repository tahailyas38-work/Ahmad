/** The nested-A mark, traced from Ahmad's logo. */
export const MARK_VIEWBOX = "20 40 1612 1440";
export const MARK_PATHS = [
  "M826 66 L1090 535 Q1068 665 957 828 L826 605 L440 1288 C360 1370 200 1430 40 1465 Z",
  "M826 728 L912 880 C918 985 760 1125 548 1222 Z",
  "M418 1442 L625 1372 L582 1465 L418 1465 Z",
  "M945 1222 L1068 1153 L1232 1465 L1080 1465 Z",
  "M1118 1125 Q1220 1030 1325 950 L1612 1465 L1310 1465 Z",
];

type Props = { size: number; color?: string; className?: string };

export function Mark({ size, color = "#C9A46A", className }: Props) {
  return (
    <svg className={className} width={size} height={size} viewBox={MARK_VIEWBOX} aria-hidden="true">
      {MARK_PATHS.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </svg>
  );
}
