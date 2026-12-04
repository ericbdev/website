import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// The template, the service it generates (dashed frame) with what comes
// built in, and the first deploy. Generic on purpose: no internals.
export function ServiceTemplate(props: FigureProps) {
  const x = 16;
  const w = 308;
  const cx = x + w / 2;
  const builtIn = [
    "Observability: logs, traces, metrics",
    "Tests and CI gates",
    "Secure infrastructure in Terraform",
  ];
  return (
    <Diagram {...props} width={340} height={384}>
      <Node x={x} y={8} w={w} lines={["Service template (Cookiecutter)"]} />
      <Arrow x1={cx} y1={48} x2={cx} y2={76} />

      <rect x={2} y={78} width={336} height={206} rx={8} strokeDasharray="4 6" />
      <Label x={16} y={102} lines={["New Python service on AWS Lambda"]} />
      {builtIn.map((label, i) => (
        <Node key={label} x={x} y={116 + 56 * i} w={w} lines={[label]} />
      ))}

      <Arrow x1={cx} y1={284} x2={cx} y2={312} />
      <Node x={x} y={314} w={w} lines={["First deploy", "secure, observable and tested"]} />
    </Diagram>
  );
}
