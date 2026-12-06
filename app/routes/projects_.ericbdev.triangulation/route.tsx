// The original ericbdev.com home page, kept as a standalone exercise: the
// logo is triangulated between the centre of the viewport and the header
// logo slot as a percentage of a 400vh scroll. It takes over wheel and touch
// scrolling on purpose; the home page no longer does. Below the scroller is
// the story behind it and a sandbox for the same formula.
import React, { useRef, useEffect, lazy, Suspense, useCallback } from "react";
import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import cx from "classnames";
import { ArrowLeft, GitHub, Twitter, Linkedin } from "react-feather";

import { TRIANGULATION_PATH } from "~/config/constants";
import { textLink } from "~/config/ui";
import { seo, siteFrom } from "~/utils/seo";

import withMounted from "./withMounted";

import AnimatedLogo from "./AnimatedLogo.client";
import { LinkList } from "./LinkList";
import { JumpTo } from "./JumpTo";
import { Sandbox } from "./Sandbox";
import { TriangleFigure } from "./TriangleFigure";

const Scroller = lazy(() => import("./Scroller"));
const AnimatedLogoMounted = withMounted(AnimatedLogo);

const iconLinkClassnames = cx([
  "text-accent-base",
  "hover:text-accent-dark",
  "transition-colors",
  "duration-300",
]);

export const meta: MetaFunction = ({ matches }) => {
  const site = siteFrom(matches);
  if (!site) return [];
  return seo({
    site,
    title: "Logo triangulation",
    description:
      "One formula that moves anything from where it is to wherever it should go: the story of ericbdev.com's original scroller, and a sandbox where you pick the collapse point.",
    path: TRIANGULATION_PATH,
  });
};

export default function Component() {
  const main = useRef(null);
  const scrollState = useRef<"hero" | "scrolling" | "content">("hero");
  const scrollTarget = useRef<"top" | "bottom" | null>(null);
  const touchStartY = useRef<number | null>(null);

  const getHeroHeight = useCallback(() => window.innerHeight * 4, []);

  // The flight ends where the story starts: exactly one hero height down,
  // where the scroll percentage reaches 1 and the logo is in its slot.
  const scrollToBottom = useCallback(() => {
    window.scrollTo({ top: getHeroHeight(), behavior: "smooth" });
  }, [getHeroHeight]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = "smooth";
    html.style.overscrollBehavior = "none";
    return () => {
      html.style.scrollBehavior = "";
      html.style.overscrollBehavior = "";
    };
  }, []);

  useEffect(() => {
    scrollState.current = window.scrollY < 10 ? "hero" : "content";
  }, []);

  useEffect(() => {
    let scrollEndTimer: ReturnType<typeof setTimeout> | null = null;

    const resolveScrollEnd = () => {
      const contentTop = getHeroHeight();

      if (scrollTarget.current === "top" && window.scrollY < 10) {
        scrollState.current = "hero";
        scrollTarget.current = null;
      } else if (
        scrollTarget.current === "bottom" &&
        window.scrollY >= contentTop - 10
      ) {
        scrollState.current = "content";
        scrollTarget.current = null;
      } else if (scrollTarget.current) {
        if (scrollTarget.current === "top") scrollToTop();
        else scrollToBottom();
        scheduleScrollEnd();
      }
    };

    const scheduleScrollEnd = () => {
      if (scrollEndTimer) clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(resolveScrollEnd, 150);
    };

    const handleWheel = (e: WheelEvent) => {
      if (scrollState.current === "scrolling") {
        e.preventDefault();
        return;
      }

      if (scrollState.current === "hero" && e.deltaY > 0) {
        e.preventDefault();
        scrollState.current = "scrolling";
        scrollTarget.current = "bottom";
        scrollToBottom();
        scheduleScrollEnd();
      } else if (scrollState.current === "content" && e.deltaY < 0) {
        const heroHeight = getHeroHeight();
        if (window.scrollY <= heroHeight + 100) {
          e.preventDefault();
          scrollState.current = "scrolling";
          scrollTarget.current = "top";
          scrollToTop();
          scheduleScrollEnd();
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (scrollState.current === "scrolling") {
        e.preventDefault();
        return;
      }
      if (touchStartY.current === null) return;
      const deltaY = touchStartY.current - e.touches[0].clientY;

      if (scrollState.current === "hero" && deltaY > 10) {
        e.preventDefault();
        scrollState.current = "scrolling";
        scrollTarget.current = "bottom";
        scrollToBottom();
        scheduleScrollEnd();
      } else if (scrollState.current === "content" && deltaY < -10) {
        const heroHeight = getHeroHeight();
        if (window.scrollY <= heroHeight + 100) {
          e.preventDefault();
          scrollState.current = "scrolling";
          scrollTarget.current = "top";
          scrollToTop();
          scheduleScrollEnd();
        }
      }
    };

    const handleScroll = () => {
      if (scrollState.current === "scrolling") {
        scheduleScrollEnd();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      if (scrollEndTimer) clearTimeout(scrollEndTimer);
    };
  }, [scrollToBottom, scrollToTop, getHeroHeight]);

  return (
    <div
      className={cx([
        "relative",
        "h-full",
        "overflow-[inherit]",
        "-mt-[76px]",
      ])}
    >
      <div className={cx(["h-[400vh]"])}>
        <Suspense>
          <Scroller>
            {({ pct }) => (
              <>
                <AnimatedLogoMounted pct={pct} />

                <LinkList scrollPct={pct}>
                  <a
                    href="https://github.com/ericbdev/"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noreferrer"
                    className={iconLinkClassnames}
                  >
                    <GitHub aria-hidden color="currentColor" size={28} />
                  </a>
                  <a
                    href="https://twitter.com/ericbdev"
                    aria-label="Twitter / X"
                    target="_blank"
                    rel="noreferrer"
                    className={iconLinkClassnames}
                  >
                    <Twitter aria-hidden color="currentColor" size={28} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/eric-bright/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                    className={iconLinkClassnames}
                  >
                    <Linkedin aria-hidden color="currentColor" size={28} />
                  </a>
                </LinkList>

                <JumpTo onClick={() => scrollToBottom()} scrollPct={pct}>
                  Jump to content
                </JumpTo>
              </>
            )}
          </Scroller>
        </Suspense>
      </div>
      <div
        className={cx(["relative", "w-full", "min-h-screen"])}
        ref={main}
      >
        <Story />
      </div>
    </div>
  );
}

const sectionTitle = "text-2xl font-light font-display text-accent-dark";
const body = "mt-4 max-w-[65ch] leading-relaxed text-gray-600";

function Story() {
  return (
    <article className="mx-auto w-full max-w-screen-md px-4 pb-16 pt-28">
      <Link
        to="/projects"
        className={`inline-flex items-center gap-1 py-1 text-sm ${textLink}`}
      >
        <ArrowLeft aria-hidden size={16} strokeWidth={1.5} />
        Projects
      </Link>

      <header className="mt-10">
        <p className="text-sm text-gray-500">ericbdev.com · Exercise</p>
        <h1 className="mt-2 leading-tight text-4xl sm:text-5xl md:text-6xl font-light font-display">
          Logo triangulation
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg md:text-xl leading-relaxed text-gray-700">
          One formula that moves anything from where it is to wherever it
          needs to go. I wrote it by hand years ago, and the logo you just
          scrolled is still running on it.
        </p>
      </header>

      <section aria-labelledby="tri-start" className="mt-14">
        <h2 id="tri-start" className={sectionTitle}>
          Where it started
        </h2>
        <p className={body}>
          The idea came from a Pixel Union theme. Depending on a setting, a
          popover collapsed to the top right, the top left, an offset, or
          somewhere else again. Each option could have had its own case, but
          the options were inputs, and inputs change.
        </p>
        <p className={body}>
          I realized that every one of them was just a point. If the code
          only knew where the popover started and where it had to end up, one
          generic triangulation covered every setting, including the ones
          nobody had added yet. It was also the simplest thing that would
          work.
        </p>
      </section>

      <section aria-labelledby="tri-math" className="mt-14">
        <h2 id="tri-math" className={sectionTitle}>
          The math
        </h2>
        <p className={body}>
          Two points make a right triangle. The horizontal leg is how far
          the element has to travel in x, the vertical leg how far in y, and
          the path it takes is the hypotenuse. A single number, t, runs from
          0 at the start to 1 at the end, and moves it along both legs at
          once:
        </p>
        <pre className="mt-6 overflow-x-auto rounded-lg border-[1.5px] border-gray-300 p-4 text-sm leading-relaxed text-gray-700">
          <code>{`const getTrxDelta = (a1: number, a2: number, pct: number) =>
  a1 - (a1 - a2) * pct;

x = getTrxDelta(start.x, end.x, t);
y = getTrxDelta(start.y, end.y, t);`}</code>
        </pre>
        <p className={body}>
          That line is taken as it is from the original code. There&apos;s
          no top-right case and no offset case: a new setting is a new end
          point, and the same line does the rest.
        </p>
        <figure className="mt-10">
          <TriangleFigure id="triangulation-figure" />
          <figcaption className="mt-4 text-center text-sm text-gray-500">
            One triangle for every destination
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="tri-scroll" className="mt-14">
        <h2 id="tri-scroll" className={sectionTitle}>
          Timing it to scroll
        </h2>
        <p className={body}>
          A few years later, it was the animation that caught my interest.
          If t can be any number from 0 to 1, it can be how far you&apos;ve
          scrolled. On this site&apos;s old home page, the logo starts at the
          centre of the viewport, the end point is its slot in the header,
          and four screens of scrolling carry it from one to the other. The
          end point is measured from the page, so it lands in the right place
          at any window size.
        </p>
        <p className={body}>
          That&apos;s the page you scrolled through to get here, kept as it
          was. It takes over the wheel on purpose. The{" "}
          <Link to="/projects/ericbdev-com" className={textLink}>
            current home page
          </Link>{" "}
          links the same flight to native scroll instead.
        </p>
      </section>

      <section aria-labelledby="tri-why" className="mt-14">
        <h2 id="tri-why" className={sectionTitle}>
          Why it stuck with me
        </h2>
        <p className={body}>
          I love math and I love visuals, and this is where they meet: a
          line of arithmetic you can watch. Finding the general case first,
          and letting the math handle the details, is still how I like to
          solve problems.
        </p>
      </section>

      <section aria-labelledby="tri-sandbox" className="mt-14">
        <h2 id="tri-sandbox" className={sectionTitle}>
          Pick the collapse point
        </h2>
        <p className={body}>
          The theme gave its users a handful of settings. With AI to build
          alongside, it was a small step to take the idea further and hand
          you the whole stage: choose a preset, or put the collapse point
          anywhere you like. The popover starts in the centre, and the same
          line of math takes it there, shrinking as it goes.
        </p>
        <div className="mt-8">
          <Sandbox />
        </div>
      </section>

      <p className="mt-16 border-t border-gray-100 pt-10">
        <Link to="/projects" className={textLink}>
          Back to projects
        </Link>
      </p>
    </article>
  );
}
