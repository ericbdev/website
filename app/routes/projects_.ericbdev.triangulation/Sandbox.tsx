// The same triangulation as the scroller, opened up: the visitor picks the
// collapse point (a preset like the theme's settings, or anywhere on the
// stage), how small the popover collapses, and how far along it is. Every
// value goes through one function, so no destination needs its own case.
import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import cx from "classnames";

import { focusRing, outlineButton } from "~/config/ui";

type Point = { x: number; y: number };

/** The scroller's formula: from a towards b, t of the way there. */
export const triangulate = (a: number, b: number, t: number) => a - (a - b) * t;

// Positions are fractions of the stage, so the maths is the same at any size.
const START: Point = { x: 0.5, y: 0.5 };
const PRESETS: { label: string; point: Point }[] = [
  { label: "Top left", point: { x: 0.1, y: 0.12 } },
  { label: "Top right", point: { x: 0.9, y: 0.12 } },
  { label: "Bottom left", point: { x: 0.1, y: 0.88 } },
  { label: "Bottom right", point: { x: 0.9, y: 0.88 } },
  { label: "Offset", point: { x: 0.72, y: 0.3 } },
];
const DURATION = 1200;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const round = (n: number) => Math.round(n);
/** Signed, with a true minus sign. */
const signed = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(Math.round(n))}`;
const fixed = (n: number) => n.toFixed(2);
const same = (a: Point, b: Point) =>
  Math.abs(a.x - b.x) < 0.001 && Math.abs(a.y - b.y) < 0.001;

const pill = cx([
  "min-h-[36px]",
  "rounded-full",
  "border-[1.5px]",
  "px-4",
  "text-sm",
  "transition-colors",
  "duration-300",
  focusRing,
]);

function useStageSize(ref: React.RefObject<HTMLDivElement>) {
  // A sensible size for the server render; replaced on mount.
  const [size, setSize] = useState({ w: 640, h: 400 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () =>
      setSize({ w: el.clientWidth || 640, h: el.clientHeight || 400 });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}

export function Sandbox() {
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const { w, h } = useStageSize(stage);

  const [end, setEnd] = useState<Point>(PRESETS[1].point);
  const [t, setT] = useState(0);
  const [endScale, setEndScale] = useState(0.25);
  const frame = useRef<number | null>(null);

  const stop = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };
  useEffect(() => stop, []);

  // Runs t to 1 (collapse) or back to 0 (expand). With reduced motion it
  // jumps there; the sliders still let you scrub by hand.
  const play = useCallback(() => {
    stop();
    const from = t;
    const to = t < 1 ? 1 : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(to);
      return;
    }
    const duration = DURATION * Math.abs(to - from);
    const began = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - began) / duration);
      setT(triangulate(from, to, progress));
      frame.current = progress < 1 ? requestAnimationFrame(step) : null;
    };
    frame.current = requestAnimationFrame(step);
  }, [t]);

  const pickPoint = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setEnd({
      x: clamp((event.clientX - rect.left) / rect.width),
      y: clamp((event.clientY - rect.top) / rect.height),
    });
  };

  const onStageKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const nudge = event.shiftKey ? 0.1 : 0.02;
    const moves: Record<string, Point> = {
      ArrowLeft: { x: -nudge, y: 0 },
      ArrowRight: { x: nudge, y: 0 },
      ArrowUp: { x: 0, y: -nudge },
      ArrowDown: { x: 0, y: nudge },
    };
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      setEnd((p) => ({ x: clamp(p.x + move.x), y: clamp(p.y + move.y) }));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      play();
    }
  };

  // Everything below is in stage pixels.
  const x0 = START.x * w;
  const y0 = START.y * h;
  const x1 = end.x * w;
  const y1 = end.y * h;
  const x = triangulate(x0, x1, t);
  const y = triangulate(y0, y1, t);
  const scale = triangulate(1, endScale, t);
  const pw = Math.min(220, w * 0.34);
  const ph = pw * 0.62;

  const readout = `${id}-readout`;
  const hint = `${id}-hint`;

  return (
    <div>
      <div role="group" aria-label="Collapse point" className="flex flex-wrap gap-2">
        {PRESETS.map(({ label, point }) => {
          const active = same(point, end);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => setEnd(point)}
              className={cx(
                pill,
                active
                  ? "border-accent-base text-accent-dark"
                  : "border-gray-300 text-gray-600 hover:border-accent-base"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label="Stage. Click anywhere to set the collapse point."
        aria-describedby={`${hint} ${readout}`}
        onClick={pickPoint}
        onKeyDown={onStageKey}
        className={cx([
          "relative",
          "mt-4",
          "aspect-[4/3]",
          "sm:aspect-[16/10]",
          "w-full",
          "cursor-crosshair",
          "touch-manipulation",
          "select-none",
          "overflow-hidden",
          "rounded-lg",
          "border-[1.5px]",
          "border-gray-300",
          focusRing,
        ])}
      >
        <svg
          aria-hidden
          viewBox={`0 0 ${w} ${h}`}
          className="absolute inset-0 h-full w-full text-accent-dark"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {/* The triangle: legs dashed, the path solid. */}
          <path d={`M${x0} ${y0}H${x1}V${y1}`} strokeDasharray="4 6" />
          <path d={`M${x0} ${y0}L${x1} ${y1}`} />
          <circle cx={x0} cy={y0} r={4} />
          <path d={`M${x1 - 7} ${y1}h14M${x1} ${y1 - 7}v14`} />

          <g fill="currentColor" stroke="none" fontSize={13} fontWeight={300}>
            <text
              x={(x0 + x1) / 2}
              y={y0 + (y1 > y0 ? -10 : 20)}
              textAnchor="middle"
            >
              Δx {signed(x0 - x1)}
            </text>
            <text
              x={x1 + (x1 > x0 ? -10 : 10)}
              y={(y0 + y1) / 2 + 4}
              textAnchor={x1 > x0 ? "end" : "start"}
            >
              Δy {signed(y0 - y1)}
            </text>
          </g>

          {/* The popover, centred on its triangulated point. */}
          <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <rect
              x={-pw / 2}
              y={-ph / 2}
              width={pw}
              height={ph}
              rx={8}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={[0.3, 0.5, 0.7]
                .map(
                  (row, i) =>
                    `M${-pw * 0.4} ${-ph / 2 + ph * row}h${pw * [0.45, 0.6, 0.3][i]}`
                )
                .join("")}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>
      <p id={hint} className="mt-2 text-sm text-gray-500">
        Click or tap the stage to put the collapse point anywhere. From the
        keyboard, focus it and use the arrow keys (Shift for bigger steps),
        and Enter to play.
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>
            Progress, t = <span className="tabular-nums">{fixed(t)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={t}
            onChange={(e) => {
              stop();
              setT(Number(e.target.value));
            }}
            className={cx(["accent-accent-base", focusRing])}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>
            Collapsed size ={" "}
            <span className="tabular-nums">{round(endScale * 100)}%</span>
          </span>
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={endScale}
            onChange={(e) => setEndScale(Number(e.target.value))}
            className={cx(["accent-accent-base", focusRing])}
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" onClick={play} className={outlineButton}>
          {t < 1 ? "Collapse" : "Expand"}
        </button>
      </div>

      <pre
        id={readout}
        className="mt-6 overflow-x-auto rounded-lg border-[1.5px] border-gray-300 p-4 text-xs leading-relaxed text-gray-700 sm:text-sm"
      >
        <code>
          {`x = ${round(x0)} − (${round(x0)} − ${round(x1)}) × ${fixed(t)} = ${round(x)}
y = ${round(y0)} − (${round(y0)} − ${round(y1)}) × ${fixed(t)} = ${round(y)}
s = 1 − (1 − ${fixed(endScale)}) × ${fixed(t)} = ${fixed(scale)}`}
        </code>
      </pre>
    </div>
  );
}
