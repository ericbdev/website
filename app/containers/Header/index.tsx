import cx from "classnames";
import type { MouseEvent } from "react";
import { Link, NavLink, useLocation } from "@remix-run/react";

import { SELECTORS_HEADER } from "~/config/domSelectors";
import { LogoShort } from "~/components/Logo/LogoShort";

const wrapperClassNames = cx([
  "sticky",
  "top-0",
  "right-0",
  "bottom-0",
  "left-0",
  "w-full",
  "bg-white",
  "z-masthead",
]);

const innerClassNames = cx(["layout--outer", "flex", "flex-row"]);

const listClassNames = cx([
  "flex",
  "flex-row",
  "items-end",
  "justify-end ",
  "ml-auto",
  "gap-2",
]);

// The active page gets a teal underline: a line, like the wordmark, not a
// filled pill. NavLink sets aria-current="page" on it as well.
const navLinkClassNames = ({ isActive }: { isActive: boolean }) =>
  cx([
    "rounded-sm",
    "underline-offset-4",
    "decoration-[1.5px]",
    "transition-colors",
    "duration-300",
    "hover:text-accent-dark",
    "focus-visible:outline",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",
    "focus-visible:outline-accent-base",
    isActive && ["underline", "decoration-accent-base"],
  ]);

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  // The triangulation exercise flies its own logo into this slot.
  const isLab = pathname === "/projects/ericbdev/triangulation";

  // On the home page the logo link scrolls back to the top, which replays
  // the logo flight in reverse.
  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    event.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={wrapperClassNames}>
      <nav className={cx(innerClassNames)}>
        <Link
          to="/"
          aria-label="Eric Bright, home"
          onClick={onLogoClick}
          className={cx([
            "rounded-sm",
            "focus-visible:outline",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-2",
            "focus-visible:outline-accent-base",
          ])}
        >
          <LogoShort
            aria-hidden
            dataAttrs={{ [SELECTORS_HEADER.NAV_LOGO]: "" }}
            className={cx([
              "block",
              "h-logo-eb",
              "w-logo-eb--short",
              isHome && "logo--await-flight",
              isLab && "invisible",
            ])}
          />
        </Link>
        <ul className={listClassNames}>
          <li>
            <NavLink to="/" className={navLinkClassNames}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={navLinkClassNames}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={navLinkClassNames}>
              Projects
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
