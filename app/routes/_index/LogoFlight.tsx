import React, { useEffect, useRef } from "react";
import cx from "classnames";

import { LogoFull } from "~/components/Logo/LogoFull";
import { SELECTORS_HEADER, SELECTORS_HOME } from "~/config/domSelectors";

// Below this much scrollable room there is no flight: the logos stay put.
const MIN_FLIGHT_PX = 24;
// Matches the `.eb-logo path` transition, so the letter morph finishes
// before the header logo takes over.
const MORPH_MS = 300;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Flies the full wordmark from its slot in the hero to the logo slot in the
 * sticky header as the visitor scrolls natively, shrinking and morphing to
 * the short logo on the way. Scroll is never intercepted: progress is read
 * from scrollY.
 *
 * The flight lasts exactly as long as it takes the hero slot to scroll up to
 * the header slot, so the logo rides up with the page and eases into place
 * (y = end + gap * (1 - p)^2) without overshooting.
 *
 * The hero slot and the header logo are both server rendered, so without JS,
 * or with reduced motion, the page shows them as-is.
 */
export function LogoFlight() {
  const flyer = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const logo = flyer.current;
    const start = document.querySelector<HTMLElement>(
      `[${SELECTORS_HOME.LOGO_START}]`
    );
    const end = document.querySelector<SVGElement>(
      `[${SELECTORS_HEADER.NAV_LOGO}]`
    );
    if (!logo || !start || !end) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Start: document coordinates of the hero slot (it scrolls with the page).
    // End: viewport coordinates of the header slot (the header is sticky).
    let from = { x: 0, y: 0 };
    let to = { x: 0, y: 0 };
    let fromScale = 1;
    let distance = 0;
    let frame = 0;
    let shortSince = 0;
    let handoffTimer: ReturnType<typeof setTimeout> | undefined;
    let active = false;

    const measure = () => {
      const s = start.getBoundingClientRect();
      const e = end.getBoundingClientRect();
      from = { x: s.left + window.scrollX, y: s.top + window.scrollY };
      to = { x: e.left, y: e.top };
      // The flyer is drawn at header-logo height; the hero slot is larger.
      fromScale = e.height ? s.height / e.height : 1;
      const room =
        document.documentElement.scrollHeight - window.innerHeight;
      distance = Math.min(from.y - to.y, room);
    };

    const showStatic = () => {
      logo.style.visibility = "hidden";
      start.style.visibility = "";
      end.style.opacity = "1";
    };

    const render = () => {
      frame = 0;
      if (handoffTimer) clearTimeout(handoffTimer);

      if (distance < MIN_FLIGHT_PX) {
        showStatic();
        return;
      }

      const p = clamp01(window.scrollY / distance);
      const x = lerp(from.x - window.scrollX, to.x, p);
      // Clamp in case the page is too short to finish the flight naturally.
      const y = Math.max(to.y, lerp(from.y - window.scrollY, to.y, p));
      const scale = lerp(fromScale, 1, p);
      logo.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;

      const isShort = p > 0.5;
      if (isShort && !logo.classList.contains("logo--short")) {
        shortSince = performance.now();
      }
      logo.classList.toggle("logo--short", isShort);

      // Hand off to the header logo once the flyer has landed and finished
      // morphing; until then the flyer is the only visible logo.
      const morphLeft = MORPH_MS - (performance.now() - shortSince);
      const landed = p >= 1 && morphLeft <= 0;
      if (p >= 1 && !landed) {
        handoffTimer = setTimeout(schedule, morphLeft);
      }

      start.style.visibility = "hidden";
      logo.style.visibility = landed ? "hidden" : "visible";
      end.style.opacity = landed ? "1" : "0";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    const enable = () => {
      if (active) return;
      active = true;
      measure();
      render();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      observer.observe(document.body);
    };

    const disable = () => {
      if (!active) return;
      active = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      if (handoffTimer) clearTimeout(handoffTimer);
      frame = 0;
      showStatic();
    };

    // Late layout shifts (fonts, images) move the hero slot.
    const observer = new ResizeObserver(onResize);

    const onMotionChange = () => (motion.matches ? disable() : enable());
    onMotionChange();
    motion.addEventListener("change", onMotionChange);

    return () => {
      motion.removeEventListener("change", onMotionChange);
      disable();
      start.style.visibility = "";
      end.style.opacity = "";
    };
  }, []);

  return (
    <LogoFull
      ref={flyer}
      aria-hidden
      style={{ visibility: "hidden" }}
      className={cx([
        "eb-logo",
        "eb-logo--flyer",
        "fixed",
        "top-0",
        "left-0",
        "w-logo-eb--full",
        "h-logo-eb",
        "pointer-events-none",
        "origin-top-left",
      ])}
    />
  );
}
