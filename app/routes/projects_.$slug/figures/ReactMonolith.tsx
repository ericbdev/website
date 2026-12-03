import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Generic on purpose: roles, not names, and no real architecture. One app
// before and after. Inside it, each domain is a sub-app with its own
// feature, state and data packages, over a UI layer they share. Every
// dependency points down.
export function ReactMonolith(props: FigureProps) {
  return (
    <Diagram {...props} width={340} height={660}>
      <Label x={16} y={16} lines={["Before"]} />
      <Node x={70} y={28} w={200} lines={["Create React App", "one large application"]} />
      <Arrow x1={110} y1={88} x2={110} y2={130} />
      <Label x={122} y={106} lines={["many small, container-level", "features broken out"]} />

      <Label x={16} y={154} lines={["After: still one app, in an Nx monorepo"]} />
      <rect x={2} y={166} width={336} height={398} rx={8} strokeDasharray="4 6" />
      <Node x={16} y={182} w={308} lines={["The app"]} />
      <Arrow x1={116} y1={222} x2={116} y2={242} />
      <Arrow x1={276} y1={222} x2={276} y2={242} />

      {/* A domain: two features over one state package and two data packages. */}
      <rect x={16} y={244} width={200} height={222} rx={8} strokeDasharray="4 6" />
      <Label x={28} y={266} lines={["Domain (sub-app)"]} />
      <Node x={28} y={280} w={84} lines={["Feature"]} />
      <Node x={120} y={280} w={84} lines={["Feature"]} />
      <Arrow x1={70} y1={320} x2={100} y2={340} />
      <Arrow x1={162} y1={320} x2={132} y2={340} />
      <Node x={28} y={342} w={176} lines={["State"]} />
      <Arrow x1={100} y1={382} x2={70} y2={402} />
      <Arrow x1={132} y1={382} x2={162} y2={402} />
      <Node x={28} y={404} w={84} lines={["Data"]} />
      <Node x={120} y={404} w={84} lines={["Data"]} />

      {/* Another domain, with a single feature. */}
      <rect x={228} y={244} width={96} height={222} rx={8} strokeDasharray="4 6" />
      <Label x={240} y={266} lines={["Domain"]} />
      <Node x={238} y={280} w={76} lines={["Feature"]} />

      <Arrow x1={116} y1={466} x2={116} y2={486} />
      <Arrow x1={276} y1={466} x2={276} y2={486} />
      <Node x={16} y={488} w={308} lines={["Shared UI"]} />
      <Label x={16} y={550} lines={["Dependencies only point down"]} />

      <Arrow x1={170} y1={564} x2={170} y2={596} />
      <Node
        x={16}
        y={598}
        w={308}
        lines={["Deploys rebuild only changed packages;", "the rest come from cache"]}
      />
    </Diagram>
  );
}
