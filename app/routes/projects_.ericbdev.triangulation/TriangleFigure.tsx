import { Arrow, Diagram, Label } from "~/components/Diagram";

// The triangle behind the exercise: a start point, an end point, the two
// legs between them and the path along the hypotenuse, with t marking how
// far along it the element is.
const A = { x: 52, y: 200 };
const B = { x: 292, y: 56 };
const T = 0.4;
const P = { x: A.x + (B.x - A.x) * T, y: A.y + (B.y - A.y) * T };

export function TriangleFigure({ id }: { id: string }) {
  return (
    <Diagram
      id={id}
      width={340}
      height={260}
      title="One triangle for every destination"
      desc="A start point and an end point form a right triangle. The horizontal leg is the change in x, the vertical leg the change in y, and the element travels along the hypotenuse. At t of 0.4 it is 40% of the way along both legs at once."
    >
      <path d={`M${A.x} ${A.y}H${B.x}V${B.y + 4}`} strokeDasharray="4 6" />
      <Arrow x1={A.x + 4} y1={A.y - 2.4} x2={B.x - 4} y2={B.y + 2.4} />

      <circle cx={A.x} cy={A.y} r={4} />
      <circle cx={B.x} cy={B.y} r={4} />
      <circle cx={P.x} cy={P.y} r={6} />

      <Label x={A.x - 8} y={A.y + 26} lines={["start (x₀, y₀)"]} />
      <Label x={B.x + 8} y={B.y - 18} lines={["end (x₁, y₁)"]} anchor="end" />
      <Label x={(A.x + B.x) / 2} y={A.y + 26} lines={["Δx = x₀ − x₁"]} anchor="middle" />
      <Label x={B.x + 10} y={(A.y + B.y) / 2 + 4} lines={["Δy"]} />
      <Label x={P.x - 12} y={P.y - 14} lines={["t = 0.4"]} anchor="end" />
    </Diagram>
  );
}
