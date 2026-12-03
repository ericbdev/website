import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Generic on purpose: roles, not names, and no real architecture.
export function ReactMonolith(props: FigureProps) {
  const apps = [16, 122, 228];
  return (
    <Diagram {...props} width={340} height={470}>
      <Label x={16} y={16} lines={["Before"]} />
      <Node x={70} y={28} w={200} lines={["Create React App", "one application"]} />
      <Arrow x1={170} y1={88} x2={170} y2={136} />
      <Label x={182} y={116} lines={["feature by feature"]} />

      <Label x={16} y={160} lines={["After: Nx monorepo"]} />
      <rect x={2} y={172} width={336} height={196} rx={8} strokeDasharray="4 6" />
      {apps.map((x) => (
        <g key={x}>
          <Node x={x} y={190} w={96} lines={["App"]} />
          <Arrow x1={x + 48} y1={230} x2={x + 48} y2={272} />
        </g>
      ))}
      <Node
        x={16}
        y={274}
        w={308}
        lines={["Shared base packages", "SSR and React Server Components"]}
      />

      <Arrow x1={170} y1={368} x2={170} y2={404} />
      <Node
        x={16}
        y={406}
        w={308}
        lines={["CI builds, tests and deploys", "only the apps a change affects"]}
      />
    </Diagram>
  );
}
