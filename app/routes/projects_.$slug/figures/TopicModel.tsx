import { Arrow, Diagram, Label, Node } from "~/components/Diagram";

import type { FigureProps } from ".";

// Left column: the pipeline, top to bottom. Right: the evaluation harness
// that measures it. The dashed frame is the service it runs in.
export function TopicModel(props: FigureProps) {
  const x = 16;
  const w = 188;
  const cx = x + w / 2;
  return (
    <Diagram {...props} width={340} height={500}>
      <rect x={2} y={2} width={336} height={398} rx={8} strokeDasharray="4 6" />
      <Label x={16} y={26} lines={["FastAPI and queue workers on AWS"]} />

      <Node x={x} y={44} w={w} lines={["Search query"]} />
      <Arrow x1={cx} y1={84} x2={cx} y2={104} />
      <Node x={x} y={106} w={w} lines={["Top results"]} />
      <Arrow x1={cx} y1={146} x2={cx} y2={166} />
      <Node x={x} y={168} w={w} lines={["spaCy and embeddings", "find topics and terms"]} />
      <Arrow x1={cx} y1={228} x2={cx} y2={248} />
      <Node x={x} y={250} w={w} lines={["LLM judge", "checks each topic"]} />
      <Arrow x1={cx} y1={310} x2={cx} y2={330} />
      <Node x={x} y={332} w={w} lines={["Topic map"]} />

      <Node x={228} y={168} w={98} h={142} lines={["Evaluation", "harness", "measures", "every change"]} />
      <path d="M204 198H228M204 280H228" strokeDasharray="4 6" />

      <Arrow x1={cx} y1={372} x2={cx} y2={450} />
      <Label x={cx + 12} y={430} lines={["generated API types"]} />
      <Node x={x} y={452} w={w} lines={["React front end"]} />
    </Diagram>
  );
}
