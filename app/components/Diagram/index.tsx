import type { ReactNode } from "react";

// Primitives for the monoline diagrams in DESIGN.md *Diagrams*: one stroke
// weight, rounded joins, outlined nodes and open chevrons, drawn in
// `accent-dark` through currentColor. Labels are real <text>, so they stay
// selectable and indexable.

const LINE = 20; // label line height, in viewBox units
const FONT = 13;

type DiagramProps = {
  /** Unique on the page; prefixes the <title> and <desc> ids. */
  id: string;
  width: number;
  height: number;
  title: string;
  /** One sentence on what the figure shows, for screen readers. */
  desc: string;
  children: ReactNode;
};

/**
 * Drawn about 340 units wide, so at a 390px phone its labels render close to
 * 1:1 (13px); capped at `max-w-md` so they don't balloon on a desktop.
 */
export function Diagram({ id, width, height, title, desc, children }: DiagramProps) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      className="mx-auto block max-w-md text-accent-dark"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>
      {children}
    </svg>
  );
}

type TextProps = {
  x: number;
  /** Baseline of the first line. */
  y: number;
  lines: string[];
  anchor?: "start" | "middle" | "end";
};

export function Label({ x, y, lines, anchor = "start" }: TextProps) {
  return (
    <text
      x={x}
      y={y}
      fill="currentColor"
      stroke="none"
      fontSize={FONT}
      fontWeight={300}
      textAnchor={anchor}
    >
      {lines.map((line, i) => (
        <tspan key={`${i}-${line}`} x={x} dy={i === 0 ? 0 : LINE}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

type NodeProps = {
  x: number;
  y: number;
  w: number;
  lines: string[];
  /** Defaults to fit the lines. */
  h?: number;
  /** For groupings and optional paths, not for things. */
  dashed?: boolean;
};

/** An outlined, rounded box with its label centred inside. */
export function Node({ x, y, w, lines, h, dashed }: NodeProps) {
  const height = h ?? lines.length * LINE + 20;
  const firstBaseline =
    y + height / 2 - ((lines.length - 1) * LINE) / 2 + FONT * 0.35;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={height}
        rx={8}
        strokeDasharray={dashed ? "4 6" : undefined}
      />
      <Label x={x + w / 2} y={firstBaseline} lines={lines} anchor="middle" />
    </g>
  );
}

/** Height of a Node with this many lines. */
export const nodeHeight = (lines: number) => lines * LINE + 20;

/** A straight arrow with an open chevron at (x2, y2). */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  dashed,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${x2 - 7 * Math.cos(angle + turn)} ${y2 - 7 * Math.sin(angle + turn)}`;
  return (
    <g>
      <path
        d={`M${x1} ${y1}L${x2} ${y2}`}
        strokeDasharray={dashed ? "4 6" : undefined}
      />
      <path d={`M${wing(0.6)}L${x2} ${y2}L${wing(-0.6)}`} />
    </g>
  );
}
