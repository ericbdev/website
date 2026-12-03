import { Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// The hero slot (bottom left) and the header slot (top right), with the
// path the wordmark takes between them as the page scrolls.
export function EricbdevCom(props: FigureProps) {
  return (
    <Diagram {...props} width={340} height={440}>
      <path d="M2 84H338" strokeDasharray="4 6" />
      <Label x={16} y={74} lines={["Sticky header"]} />
      <Node x={206} y={12} w={120} lines={["Header slot", "short logo"]} />

      <path d="M104 290C104 190 266 180 266 74" />
      <path d="M260 81L266 74L272 81" />
      <Label x={16} y={128} lines={["Native scroll", "drives it: translate", "and scale only.", "Nothing intercepts", "input."]} />

      <Node x={16} y={292} w={176} lines={["Hero slot", "full wordmark"]} />

      <Node
        x={16}
        y={376}
        w={308}
        dashed
        lines={["Reduced motion or no JavaScript:", "both logos stay where they are"]}
      />
    </Diagram>
  );
}
