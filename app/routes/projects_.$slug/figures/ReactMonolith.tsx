import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Generic on purpose: roles, not names, and no real architecture. One app
// before and after; what changed is the features inside it, split by
// purpose and layered so every dependency points the same way.
export function ReactMonolith(props: FigureProps) {
  const features = [16, 96, 176, 256];
  const layers = [
    { y: 300, label: "UI" },
    { y: 364, label: "State" },
    { y: 428, label: "Data" },
  ];
  return (
    <Diagram {...props} width={340} height={540}>
      <Label x={16} y={16} lines={["Before"]} />
      <Node x={70} y={28} w={200} lines={["Create React App", "one large application"]} />
      <Arrow x1={110} y1={88} x2={110} y2={130} />
      <Label x={122} y={106} lines={["many small, container-level", "features broken out"]} />

      <Label x={16} y={154} lines={["After: still one app, in an Nx monorepo"]} />
      <rect x={2} y={166} width={336} height={318} rx={8} strokeDasharray="4 6" />
      <Node x={16} y={182} w={308} lines={["The app"]} />
      {features.map((x) => (
        <g key={x}>
          <Arrow x1={x + 34} y1={222} x2={x + 34} y2={238} />
          <Node x={x} y={240} w={68} lines={["Feature"]} />
        </g>
      ))}
      <Arrow x1={170} y1={280} x2={170} y2={298} />
      {layers.map(({ y, label }, i) => (
        <g key={label}>
          <Node x={16} y={y} w={308} lines={[label]} />
          {i < layers.length - 1 ? (
            <Arrow x1={170} y1={y + 40} x2={170} y2={y + 62} />
          ) : null}
        </g>
      ))}
      <Label x={16} y={508} lines={["Split by purpose, and layered so", "dependencies point one way, inward"]} />
    </Diagram>
  );
}
