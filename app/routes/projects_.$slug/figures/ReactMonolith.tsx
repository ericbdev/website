import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Generic on purpose: roles, not names, and no real architecture. One app
// before and after. Inside it, each domain is a sub-app with its own
// packages: features point out to the domain's state and data, and each
// domain has its own UI. Domain-agnostic components sit below them all.
export function ReactMonolith(props: FigureProps) {
  // The first domain's package row: state, two data packages, its UI.
  const row = [
    { x: 28, label: "State" },
    { x: 104, label: "Data" },
    { x: 180, label: "Data" },
    { x: 256, label: "UI" },
  ];
  return (
    <Diagram {...props} width={340} height={712}>
      <Label x={16} y={16} lines={["Before"]} />
      <Node x={70} y={28} w={200} lines={["Create React App", "one large application"]} />
      <Arrow x1={110} y1={88} x2={110} y2={130} />
      <Label x={122} y={106} lines={["many small, container-level", "features broken out"]} />

      <Label x={16} y={154} lines={["After: still one app, in an Nx monorepo"]} />
      <rect x={2} y={166} width={336} height={442} rx={8} strokeDasharray="4 6" />
      <Node x={16} y={182} w={308} lines={["The app"]} />

      {/* A domain: two features point out to its state and data. */}
      <rect x={16} y={236} width={308} height={160} rx={8} strokeDasharray="4 6" />
      <Label x={28} y={258} lines={["Domain (sub-app)"]} />
      <Node x={40} y={270} w={116} lines={["Feature"]} />
      <Node x={184} y={270} w={116} lines={["Feature"]} />
      <path d="M98 310V326M242 310V326M60 326H242" />
      {row.slice(0, 3).map(({ x }) => (
        <Arrow key={x} x1={x + 32} y1={326} x2={x + 32} y2={340} />
      ))}
      {row.map(({ x, label }, i) => (
        <Node key={`${x}-${i}`} x={x} y={342} w={64} lines={[label]} />
      ))}

      {/* Another domain: a single feature, with its own UI. */}
      <rect x={16} y={410} width={308} height={88} rx={8} strokeDasharray="4 6" />
      <Label x={28} y={432} lines={["Domain"]} />
      <Node x={28} y={444} w={120} lines={["Feature"]} />
      <Node x={204} y={444} w={108} lines={["UI"]} />

      <Arrow x1={170} y1={498} x2={170} y2={526} />
      <Node
        x={16}
        y={528}
        w={308}
        lines={["Domain-agnostic components", "shared by every domain"]}
      />
      <Arrow x1={170} y1={608} x2={170} y2={640} />
      <Label x={182} y={628} lines={["dependencies point down"]} />
      <Node
        x={16}
        y={642}
        w={308}
        lines={["Deploys rebuild only changed packages;", "the rest come from cache"]}
      />
    </Diagram>
  );
}
