import { Arrow, Diagram, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// One source fanning out to everything that shows the brand.
export function BrewMap(props: FigureProps) {
  const targets = ["Light theme", "Dark theme", "Map styling", "Third-party sign-in screens"];
  const bus = 36;
  return (
    <Diagram {...props} width={340} height={330}>
      <Node
        x={16}
        y={8}
        w={308}
        lines={["One token file", "colour (OKLCH), type and surfaces"]}
      />
      <path d={`M${bus} 68V${96 + 56 * 3 + 20}`} />
      {targets.map((label, i) => {
        const y = 96 + 56 * i;
        return (
          <g key={label}>
            <Arrow x1={bus} y1={y + 20} x2={62} y2={y + 20} />
            <Node x={64} y={y} w={260} lines={[label]} />
          </g>
        );
      })}
    </Diagram>
  );
}
