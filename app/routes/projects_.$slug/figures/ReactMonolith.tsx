import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Generic on purpose: roles, not names, and no real architecture. One app
// before and after. What changed is inside it: many small container-level
// features, and libraries layered by purpose, data at the top and UI at the
// bottom, with every dependency pointing down.
export function ReactMonolith(props: FigureProps) {
  const features = [16, 96, 176, 256];
  return (
    <Diagram {...props} width={340} height={620}>
      <Label x={16} y={16} lines={["Before"]} />
      <Node x={70} y={28} w={200} lines={["Create React App", "one large application"]} />
      <Arrow x1={110} y1={88} x2={110} y2={130} />
      <Label x={122} y={106} lines={["many small, container-level", "features broken out"]} />

      <Label x={16} y={154} lines={["After: still one app, in an Nx monorepo"]} />
      <rect x={2} y={166} width={336} height={358} rx={8} strokeDasharray="4 6" />
      <Node x={16} y={182} w={308} lines={["The app"]} />
      <Arrow x1={170} y1={222} x2={170} y2={242} />
      <Node x={16} y={244} w={308} lines={["Data"]} />
      {features.map((x) => (
        <g key={x}>
          <Arrow x1={x + 34} y1={284} x2={x + 34} y2={304} />
          <Node x={x} y={306} w={68} lines={["Feature"]} />
          <Arrow x1={x + 34} y1={346} x2={x + 34} y2={366} />
        </g>
      ))}
      <Node x={16} y={368} w={308} lines={["State"]} />
      <Arrow x1={170} y1={408} x2={170} y2={428} />
      <Node x={16} y={430} w={308} lines={["UI"]} />
      <Label x={16} y={494} lines={["Each layer depends only on those below"]} />

      <Arrow x1={170} y1={524} x2={170} y2={556} />
      <Node
        x={16}
        y={558}
        w={308}
        lines={["Deploys rebuild only changed packages;", "the rest come from cache"]}
      />
    </Diagram>
  );
}
